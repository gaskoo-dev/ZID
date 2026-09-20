import type { Metadata } from 'next'
import { getPayloadClient, getMediaUrl } from '../../../lib/payload'
import GalerijaClient from './GalerijaClient'
import type { Photo } from './GalerijaClient'
import { SITE_URL } from '@/lib/constants'
import SubpageHeroSection from '@/components/SubpageHeroSection'
import SubpageCTASection from '@/components/SubpageCTASection'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const pages = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'galerija' } },
  })

  const page = pages.docs[0]

  return {
    title: page?.meta?.title || 'Galerija | ZID Interijeri',
    description: page?.meta?.description || 'Pogledajte naše odabrane projekte interijera.',
    openGraph: {
      title: page?.meta?.title || 'Galerija | ZID Interijeri',
      description: page?.meta?.description || 'Pogledajte naše odabrane projekte interijera.',
      images: [
        {
          url: page?.meta?.image ? getMediaUrl(page.meta.image) : `${SITE_URL}/ZID-logo.png`,
          width: 1200,
          height: 630,
        },
      ],
    },
  }
}

export default async function GalerijaPage() {
  const payload = await getPayloadClient()

  const { docs: pageDocs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'galerija' } },
    depth: 1,
    limit: 1,
  })

  // Fetch categories
  const { docs: categoriesDocs } = await payload.find({
    collection: 'categories',
    where: {
      type: {
        in: ['gallery', 'both'],
      },
    },
    limit: 100,
  })

  // Fetch gallery items
  const { docs: galleryDocs } = await payload.find({
    collection: 'gallery',
    limit: 50,
    sort: '-createdAt',
  })

  const photos: Photo[] = galleryDocs.map((item) => ({
    src: getMediaUrl(item.image),
    alt: item.alt,
    category: typeof item.category === 'object' && item.category ? item.category.title : String(item.category ?? ''),
  }))

  // Filter categories to only show those that have photos
  const usedCategoryTitles = new Set(photos.map(p => p.category))
  const filteredCategories = ['Sve', ...categoriesDocs
    .filter((cat) => usedCategoryTitles.has(cat.title))
    .map((cat) => cat.title)]

  const hero = pageDocs[0]?.layout?.find((block) => block.blockType === 'subpageHero')
  const cta = pageDocs[0]?.layout?.find((block) => block.blockType === 'subpageCta')

  return (
    <>
      {hero && <SubpageHeroSection content={hero} />}
      <GalerijaClient photos={photos} categories={filteredCategories} />
      <SubpageCTASection content={cta} />
    </>
  )
}
