import { getPayloadClient, getMediaUrl } from '@/lib/payload'
import AboutClient from '@/components/AboutClient'
import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

export const dynamic = 'force-dynamic'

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

export default function AboutPage() {
  return <AboutClient />
}
