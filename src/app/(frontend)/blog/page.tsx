import { getPayloadClient, getMediaUrl, calcReadTime, excerptFromLexical } from '@/lib/payload'
import BlogList from '@/components/BlogList'
import type { PostCard } from '@/components/BlogList'
import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'
import SubpageHeroSection from '@/components/SubpageHeroSection'
import SubpageCTASection from '@/components/SubpageCTASection'

export const revalidate = 60

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'blog' } },
  })

  const page = docs[0]
  if (!page) return { title: 'Blog | ZID Interijeri' }

  const seo = page?.meta
  const baseUrl = SITE_URL

  return {
    title: seo?.title || 'Blog | ZID Interijeri',
    description: seo?.description || 'Savjeti i inspiracija za uređenje interijera.',
    openGraph: {
      title: seo?.title || 'Blog | ZID Interijeri',
      description: seo?.description || 'Naš blog.',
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

export default async function BlogPage() {
  const payload = await getPayloadClient()

  const { docs: pageDocs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'blog' } },
    depth: 1,
    limit: 1,
  })

  // Fetch categories
  const { docs: categoriesDocs } = await payload.find({
    collection: 'categories',
    where: {
      type: {
        in: ['blog', 'both'],
      },
    },
    limit: 100,
  })

  // Fetch posts
  const { docs } = await payload.find({
    collection: 'posts',
    limit: 100,
    sort: '_order',
  })

  if (docs.length === 100) {
    console.warn('[blog] Post limit reached (100) — implement pagination to show all posts')
  }

  const posts: PostCard[] = docs.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: excerptFromLexical(p.content),
    category: typeof p.category === 'object' && p.category && 'title' in p.category ? String(p.category.title) : String(p.category ?? ''),
    date: p.date ? new Date(p.date).toLocaleDateString('hr-HR', { day: 'numeric', month: 'long', year: 'numeric' }) : '',
    readTime: calcReadTime(p.content),
    img: getMediaUrl(p.img),
  }))

  // Filter categories to only show those that have posts
  const usedCategoryTitles = new Set(posts.map(p => p.category))
  const filteredCategories = ['Sve', ...categoriesDocs
    .filter((cat) => usedCategoryTitles.has(cat.title))
    .map((cat) => cat.title)]

  const hero = pageDocs[0]?.layout?.find((block) => block.blockType === 'subpageHero')
  const cta = pageDocs[0]?.layout?.find((block) => block.blockType === 'subpageCta')

  return (
    <>
      {hero && <SubpageHeroSection content={hero} />}
      <BlogList posts={posts} categories={filteredCategories} />
      <SubpageCTASection content={cta} />
    </>
  )
}
