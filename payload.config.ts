import { buildConfig } from 'payload'
import type { SmtpSetting } from './payload-types'
import { postgresAdapter } from '@payloadcms/db-postgres'
import sharp from 'sharp'
import path from 'path'
import { fileURLToPath } from 'url'
import { Users } from './src/collections/Users'
import { Media } from './src/collections/Media'
import { Projects } from './src/collections/Projects'
import { Posts } from './src/collections/Posts'
import { Categories } from './src/collections/Categories'
import { Gallery } from './src/collections/Gallery'
import { Pages } from './src/collections/Pages'
import { Header } from './src/globals/Header'
import { Footer } from './src/globals/Footer'
import { FAQ } from './src/globals/FAQ'
import { SmtpSettings } from './src/globals/SmtpSettings'
import { updateTransport, getTransport, getFromName, getFromAddress } from './src/lib/emailTransport'
import { sendContactEmails } from './src/lib/sendContactEmails'
import { fullLexicalEditor } from './src/lib/fullLexicalEditor'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { formBuilderPlugin } from '@payloadcms/plugin-form-builder'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

if (!process.env.DATABASE_URI) throw new Error('DATABASE_URI environment variable is required')
if (!process.env.PAYLOAD_SECRET) throw new Error('PAYLOAD_SECRET environment variable is required')

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
  },
  onInit: async (payload) => {
    try {
      const settings = await payload.findGlobal({ slug: 'smtp-settings' })
      updateTransport(settings as SmtpSetting)
    } catch {
      // SMTP još nije konfiguriran
    }
  },
  email: (() => ({
    name: 'smtp-dynamic',
    defaultFromName: getFromName(),
    defaultFromAddress: getFromAddress(),
    sendEmail: async (message: any) => {
      const transport = getTransport()
      if (!transport) {
        console.warn('[Email] SMTP nije konfiguriran — email nije poslan.')
        return
      }
      return transport.sendMail({
        from: `"${getFromName()}" <${getFromAddress()}>`,
        ...message,
      })
    },
  })),
  collections: [Users, Media, Projects, Posts, Categories, Pages, Gallery],
  globals: [Header, Footer, FAQ, SmtpSettings],
  editor: fullLexicalEditor(),
  plugins: [
    formBuilderPlugin({
      fields: {
        text: true,
        textarea: true,
        select: true,
        email: true,
        state: true,
        country: true,
        checkbox: true,
        number: true,
        message: true,
        payment: false,
      },
      redirectRelationships: ['pages'],
      formSubmissionOverrides: {
        hooks: {
          afterChange: [
            async ({ doc, req }) => {
              const submissionData: { field: string; value: string }[] = doc.submissionData ?? []
              const data: Record<string, string> = Object.fromEntries(
                submissionData.map(({ field, value }: { field: string; value: string }) => [field, value ?? ''])
              )
              await sendContactEmails(req.payload, data)
            },
          ],
        },
      },
    }),
    seoPlugin({
      collections: ['posts', 'projects', 'pages'],
      uploadsCollection: 'media',
      tabbedUI: true,
      generateTitle: ({ doc }: any) => `ZID Interijeri | ${doc?.title || ''}`,
      generateDescription: ({ doc }: any) => {
        // Extract plain text from Lexical richText (description or content field)
        const root = doc?.description?.root ?? doc?.content?.root
        if (!root) return ''
        const texts: string[] = []
        const extract = (node: any) => {
          if (node?.text) texts.push(node.text)
          if (Array.isArray(node?.children)) node.children.forEach(extract)
        }
        extract(root)
        return texts.join(' ').slice(0, 160)
      },
    }),
  ],
  secret: process.env.PAYLOAD_SECRET,
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  }),
  sharp,
})
