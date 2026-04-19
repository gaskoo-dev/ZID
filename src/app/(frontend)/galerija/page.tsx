import type { Metadata } from 'next'
import { getPayloadClient, getMediaUrl } from '../../../lib/payload'
import GalerijaClient from './GalerijaClient'
import type { Photo } from './GalerijaClient'

export const dynamic = 'force-dynamic'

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
      images: page?.meta?.image && typeof page.meta.image === 'object' && 'url' in page.meta.image && typeof (page.meta.image as { url: unknown }).url === 'string'
        ? [{ url: (page.meta.image as { url: string }).url, width: 1200, height: 630 }]
        : [{ url: '/ZID-logo.png', width: 1200, height: 630 }],
    },
  }
}

export default async function GalerijaPage() {
  const payload = await getPayloadClient()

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

  return <GalerijaClient photos={photos} categories={filteredCategories} />
}
