import { getPayloadClient, getMediaUrl } from '@/lib/payload'
import ContactClient from '@/components/ContactClient'
import LexicalContent from '@/components/LexicalContent'
import type { Metadata } from 'next'
import type { Form, Header as HeaderType, Footer as FooterType } from '../../../../payload-types'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { SITE_URL } from '@/lib/constants'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'kontakt' } },
  })

  const page = docs[0]
  if (!page) return { title: 'Kontakt | ZID Interijeri' }

  const seo = page.meta
  const baseUrl = SITE_URL

  return {
    title: seo?.title || 'Kontakt | ZID Interijeri',
    description: seo?.description || 'Kontaktirajte ZID studio za dizajn interijera.',
    openGraph: {
      title: seo?.title || 'Kontakt | ZID Interijeri',
      description: seo?.description || 'Javite nam se.',
      images: [
        {
          url: seo?.image ? getMediaUrl(seo.image) : `${baseUrl}/ZID-logo.png`,
          width: 1200,
          height: 630,
        },
      ],
    },
  }
}

export default async function KontaktPage() {
  const payload = await getPayloadClient()

  const [{ docs }, headerData, footerData] = await Promise.all([
    payload.find({ collection: 'forms', limit: 1 }),
    payload.findGlobal({ slug: 'header' }),
    payload.findGlobal({ slug: 'footer' }),
  ])

  const form = (docs[0] as Form) ?? null
  const phoneNumber = (headerData as HeaderType).phoneNumber ?? '+385 21 000 000'
  const email = (footerData as FooterType).email ?? 'info@zidinterijeri.hr'

  const confirmationMessage = form?.confirmationMessage
    ? <LexicalContent content={form.confirmationMessage as SerializedEditorState} />
    : null

  return <ContactClient form={form} confirmationMessage={confirmationMessage} phoneNumber={phoneNumber} email={email} />
}
