import { getPayloadClient, getMediaUrl } from '@/lib/payload'
import AboutClient from '@/components/AboutClient'
import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'o-nama' } },
  })

  const page = docs[0]
  if (!page) return { title: 'O nama | ZID Interijeri' }

  const seo = page.meta
  const baseUrl = SITE_URL

  return {
    title: seo?.title || 'O nama | ZID Interijeri',
    description: seo?.description || 'Saznajte više o ZID studiju za dizajn interijera.',
    openGraph: {
      title: seo?.title || 'O nama | ZID Interijeri',
      description: seo?.description || 'Saznajte više o ZID studiju.',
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

export default async function AboutPage() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'o-nama' } },
    depth: 1,
    limit: 1,
  })
  const hero = docs[0]?.layout?.find((block) => block.blockType === 'subpageHero')
  const zorana = docs[0]?.layout?.find((block) => block.blockType === 'aboutZorana')
  const approach = docs[0]?.layout?.find((block) => block.blockType === 'aboutApproach')
  const cta = docs[0]?.layout?.find((block) => block.blockType === 'subpageCta')

  return (
    <AboutClient
      hero={hero}
      zorana={zorana}
      zoranaImageUrl={zorana ? getMediaUrl(zorana.image) : undefined}
      zoranaImageAlt={typeof zorana?.image === 'object' ? zorana.image.alt : undefined}
      approach={approach}
      approachIntroImageUrl={approach ? getMediaUrl(approach.introImage) : undefined}
      approachIntroImageAlt={typeof approach?.introImage === 'object' ? approach.introImage.alt : undefined}
      philosophyImageUrl={approach ? getMediaUrl(approach.philosophy.image) : undefined}
      philosophyImageAlt={typeof approach?.philosophy.image === 'object' ? approach.philosophy.image.alt : undefined}
      processImageUrl={approach ? getMediaUrl(approach.process.image) : undefined}
      processImageAlt={typeof approach?.process.image === 'object' ? approach.process.image.alt : undefined}
      cta={cta}
    />
  )
}
