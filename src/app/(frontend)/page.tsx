import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import PhilosophySection from '@/components/PhilosophySection'
import ProjectsSection from '@/components/ProjectsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import FAQSection from '@/components/FAQSection'
import CTASection from '@/components/CTASection'

import { getPayloadClient, getMediaUrl } from '@/lib/payload'
import { SITE_URL } from '@/lib/constants'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'home' } },
  })

  const page = docs[0]
  if (!page) return {}

  const seo = page.meta
  const baseUrl = SITE_URL
  const ogImage = seo?.image ? getMediaUrl(seo.image) : `${baseUrl}/ZID-logo.png`

  return {
    title: seo?.title || 'ZID — Zorana Interior Design | Dizajn interijera po vašoj mjeri',
    description: seo?.description || 'ZID — studio za uređenje i stiliziranje interijera gdje minimalizam susreće toplinu.',
    openGraph: {
      title: seo?.title || 'ZID — Zorana Interior Design',
      description: seo?.description || 'Pretvaramo vašu viziju u stvarnost.',
      url: baseUrl,
      type: 'website',
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.title || 'ZID — Zorana Interior Design',
      description: seo?.description || 'Pretvaramo vašu viziju u stvarnost.',
      images: [ogImage],
    },
  }
}

export default async function HomePage() {
  const payload = await getPayloadClient()
  const { docs: featuredDocs } = await payload.find({
    collection: 'projects',
    where: { featured: { equals: true } },
    sort: 'order',
    limit: 6,
  })

  const featuredProjects = featuredDocs.map((p) => ({
    title: p.title,
    slug: p.slug!,
    category: typeof p.category === 'object' && p.category ? p.category.title : String(p.category ?? ''),
    year: p.year ?? '',
    img: getMediaUrl(p.img) || '/placeholder.jpg',
  }))

  return (
    <>
      <HeroSection />
      <ServicesSection />
      <PhilosophySection />
      <ProjectsSection projects={featuredProjects} />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
    </>
  )
}
