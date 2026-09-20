import type { Metadata } from 'next'
import { getMediaUrl, getPayloadClient } from '@/lib/payload'
import { SITE_URL } from '@/lib/constants'
import SubpageHeroSection from '@/components/SubpageHeroSection'
import ServicesPageContentSection from '@/components/ServicesPageContentSection'
import SubpageCTASection from '@/components/SubpageCTASection'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'usluge' } },
  })

  const page = docs[0]
  if (!page) return { title: 'Usluge | ZID Interijeri' }

  const seo = page.meta

  return {
    title: seo?.title || 'Usluge | ZID Interijeri',
    description:
      seo?.description ||
      'Usluge Studija za dizajn interijera ZID: idejni projekt, vizualni smjer prostora, styling, završni detalji, realizacija i koordinacija.',
    openGraph: {
      title: seo?.title || 'Usluge | ZID Interijeri',
      description:
        seo?.description ||
        'Prostor oblikovan s razlogom kroz jasnu organizaciju, vizualni smjer, materijale, rasvjetu i završne detalje.',
      url: `${SITE_URL}/usluge`,
      images: [
        {
          url: seo?.image ? getMediaUrl(seo.image) : `${SITE_URL}/ZID-logo.png`,
          width: 1200,
          height: 630,
        },
      ],
    },
  }
}

export default async function UslugePage() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'usluge' } },
    depth: 1,
    limit: 1,
  })

  const hero = docs[0]?.layout?.find((block) => block.blockType === 'subpageHero')
  const content = docs[0]?.layout?.find((block) => block.blockType === 'servicesPageContent')
  const cta = docs[0]?.layout?.find((block) => block.blockType === 'subpageCta')

  return (
    <>
      {hero && <SubpageHeroSection content={hero} />}
      {content && content.approach.image && content.process.image && (
        <ServicesPageContentSection
          content={content}
          introImageUrl={getMediaUrl(content.introImage)}
          introImageAlt={typeof content.introImage === 'object' ? content.introImage.alt : undefined}
          approachImageUrl={getMediaUrl(content.approach.image)}
          approachImageAlt={typeof content.approach.image === 'object' ? content.approach.image.alt : undefined}
          processImageUrl={getMediaUrl(content.process.image)}
          processImageAlt={typeof content.process.image === 'object' ? content.process.image.alt : undefined}
          processImages={content.process.steps.map((step, index) => {
            const fallbackImages = [content.process.image, content.introImage, content.approach.image]
            const image = step.image || fallbackImages[index % fallbackImages.length] || content.process.image

            return {
              src: getMediaUrl(image),
              alt: typeof image === 'object' ? image.alt : step.title,
            }
          })}
        />
      )}
      <SubpageCTASection content={cta} />
    </>
  )
}
