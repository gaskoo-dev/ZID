import type { Metadata } from 'next'
import UslugeClient from '@/components/UslugeClient'
import { getMediaUrl, getPayloadClient } from '@/lib/payload'
import { SITE_URL } from '@/lib/constants'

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

export default function UslugePage() {
  return <UslugeClient />
}
