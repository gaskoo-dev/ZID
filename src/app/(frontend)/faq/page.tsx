import FAQClient from '@/components/FAQClient'
import { getPayloadClient, getMediaUrl } from '@/lib/payload'
import type { Metadata } from 'next'
import type { Faq } from '../../../../payload-types'
import { SITE_URL } from '@/lib/constants'
import SubpageHeroSection from '@/components/SubpageHeroSection'
import SubpageCTASection from '@/components/SubpageCTASection'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'faq' } },
  })

  const page = docs[0]
  if (!page) return { title: 'FAQ | ZID Interijeri' }

  const seo = page.meta
  const baseUrl = SITE_URL

  return {
    title: seo?.title || 'Česta pitanja | ZID Interijeri',
    description: seo?.description || 'Odgovori na najčešća pitanja o suradnji, uslugama i procesu dizajna interijera ZID studija.',
    openGraph: {
      title: seo?.title || 'Česta pitanja | ZID Interijeri',
      description: seo?.description || 'Odgovori na najčešća pitanja o suradnji i uslugama.',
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

const fallbackGroups: NonNullable<Faq['faqGroups']> = [
  {
    category: 'Proces suradnje',
    items: [
      {
        question: 'Kako izgleda prvi korak u suradnji?',
        answer: 'Sve počinje besplatnim uvodnim razgovorom — osobno ili online. Razgovaramo o vašim potrebama, željama, prostoru i budžetu. Bez obaveza, bez žurbe.',
      },
      {
        question: 'Koliko traje tipičan projekt?',
        answer: 'Ovisno o opsegu, projekti traju od nekoliko tjedana (styling i odabir namještaja) do nekoliko mjeseci (potpuna rekonstrukcija). Na prvom susretu procjenjujemo vremenski okvir specifičan za vaš slučaj.',
      },
    ],
  },
  {
    category: 'Usluge i cijene',
    items: [
      {
        question: 'Koje usluge nudite?',
        answer: 'Nudimo kompletno uređenje interijera — od koncepta i tlocrta do odabira materijala, namještaja i dekoracija. Uz to, pružamo usluge home staginga, stiliziranja prostora i konzultacija za investitore.',
      },
      {
        question: 'Kako se formira cijena?',
        answer: 'Cijena ovisi o vrsti usluge, površini i složenosti projekta. Radimo po fiksnoj naknadi za projekt ili po satu konzultacija — sve transparentno i dogovoreno unaprijed.',
      },
    ],
  },
]

export default async function FAQPage() {
  const payload = await getPayloadClient()

  const { docs: pageDocs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'faq' } },
    depth: 1,
    limit: 1,
  })

  let faqGroups: NonNullable<Faq['faqGroups']> = []

  try {
    const faqData = await payload.findGlobal({ slug: 'faq' })
    faqGroups = faqData?.faqGroups ?? []
  } catch (err) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[FAQ] Global nije pronađen:', err)
    }
  }

  if (!faqGroups || faqGroups.length === 0) {
    faqGroups = fallbackGroups
  }

  const hero = pageDocs[0]?.layout?.find((block) => block.blockType === 'subpageHero')
  const cta = pageDocs[0]?.layout?.find((block) => block.blockType === 'subpageCta')

  return (
    <>
      {hero && <SubpageHeroSection content={hero} />}
      <FAQClient faqGroups={faqGroups} />
      <SubpageCTASection content={cta} />
    </>
  )
}
