import { getPayloadClient, getMediaUrl, excerptFromLexical } from '@/lib/payload'
import ProjectsList from '@/components/ProjectsList'
import type { ProjectCard } from '@/components/ProjectsList'
import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'
import SubpageHeroSection from '@/components/SubpageHeroSection'
import SubpageCTASection from '@/components/SubpageCTASection'
import LexicalContent from '@/components/LexicalContent'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'projekti' } },
  })

  const page = docs[0]
  if (!page) return { title: 'Projekti | ZID Interijeri' }

  const seo = page?.meta
  const baseUrl = SITE_URL

  return {
    title: seo?.title || 'Projekti | ZID Interijeri',
    description: seo?.description || 'Pregledajte naše projekte dizajna interijera.',
    openGraph: {
      title: seo?.title || 'Projekti | ZID Interijeri',
      description: seo?.description || 'Naš portfolio.',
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

export default async function ProjektiPage() {
  const payload = await getPayloadClient()

  const { docs: pageDocs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'projekti' } },
    depth: 1,
    limit: 1,
  })

  // Fetch categories
  const { docs: categoriesDocs } = await payload.find({
    collection: 'categories',
    where: {
      type: {
        in: ['project', 'both'],
      },
    },
    limit: 100,
  })

  // Fetch projects
  const { docs } = await payload.find({
    collection: 'projects',
    limit: 100,
    sort: '_order',
  })

  if (docs.length === 100) {
    console.warn('[projekti] Project limit reached (100) — implement pagination to show all projects')
  }

  const projectCards: ProjectCard[] = docs.map((p) => ({
    slug: p.slug,
    title: p.title,
    tagline: excerptFromLexical(p.description),
    category: typeof p.category === 'object' && p.category ? p.category.title : String(p.category ?? ''),
    year: p.year ?? '',
    area: p.area ?? '',
    img: getMediaUrl(p.img),
    tags: p.tags?.map((t) => t.tag) || [],
  }))

  // Filter categories to only show those that have projects
  const usedCategoryTitles = new Set(projectCards.map(p => p.category))
  const filteredCategories = ['Svi', ...categoriesDocs
    .filter((cat) => usedCategoryTitles.has(cat.title))
    .map((cat) => cat.title)]

  const hero = pageDocs[0]?.layout?.find((block) => block.blockType === 'subpageHero')
  const intro = pageDocs[0]?.layout?.find((block) => block.blockType === 'projectsHome')
  const cta = pageDocs[0]?.layout?.find((block) => block.blockType === 'subpageCta')

  return (
    <>
      {hero && <SubpageHeroSection content={hero} />}
      {intro && (
        <section className="section-sm" style={{ background: 'var(--bg)' }}>
          <div className="container-zid">
            <div className="section-badge mb-4">{intro.eyebrow}</div>
            <h2 className="heading-lg mb-5 max-w-3xl text-balance">{intro.heading}</h2>
            <div className="body-lg max-w-3xl">
              <LexicalContent content={intro.description} />
            </div>
          </div>
        </section>
      )}
      <ProjectsList projects={projectCards} categories={filteredCategories} />
      <SubpageCTASection content={cta} />
    </>
  )
}
