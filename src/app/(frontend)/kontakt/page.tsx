import { getPayloadClient, getMediaUrl } from '@/lib/payload'
import ContactClient from '@/components/ContactClient'
import LexicalContent from '@/components/LexicalContent'
import type { Metadata } from 'next'
import type { Form } from '../../../../payload-types'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { SITE_URL } from '@/lib/constants'
import SubpageHeroSection from '@/components/SubpageHeroSection'
import SubpageCTASection from '@/components/SubpageCTASection'

export const revalidate = 3600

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

  const [{ docs }, { docs: pageDocs }] = await Promise.all([
    payload.find({ collection: 'forms', limit: 1 }),
    payload.find({
      collection: 'pages',
      where: { slug: { equals: 'kontakt' } },
      depth: 1,
      limit: 1,
    }),
  ])

  const form = (docs[0] as Form) ?? null

  const confirmationMessage = form?.confirmationMessage
    ? <LexicalContent content={form.confirmationMessage as SerializedEditorState} />
    : null

  const hero = pageDocs[0]?.layout?.find((block) => block.blockType === 'subpageHero')
  const cta = pageDocs[0]?.layout?.find((block) => block.blockType === 'subpageCta')
  const contactInfo = pageDocs[0]?.layout?.find((block) => block.blockType === 'contactInfo')

  return (
    <>
      {hero && <SubpageHeroSection content={hero} />}
      <ContactClient form={form} confirmationMessage={confirmationMessage} contactInfo={contactInfo} />
      <SubpageCTASection content={cta} />
    </>
  )
}
