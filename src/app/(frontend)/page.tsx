import type { Metadata } from 'next'
import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import PhilosophySection from '@/components/PhilosophySection'
import QuoteSection from '@/components/QuoteSection'
import ProjectsSection from '@/components/ProjectsSection'
import TestimonialsSection from '@/components/TestimonialsSection'
import FAQSection from '@/components/FAQSection'
import CTASection from '@/components/CTASection'

import { getPayloadClient, getMediaUrl } from '@/lib/payload'
import { SITE_URL } from '@/lib/constants'

export const revalidate = 3600

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'pages',
    where: { slug: { in: ['home', 'naslovna'] } },
    limit: 1,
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
  const [{ docs: featuredDocs }, { docs: homePages }] = await Promise.all([
    payload.find({
      collection: 'projects',
      where: { featured: { equals: true } },
      sort: '_order',
      limit: 12,
    }),
    payload.find({
      collection: 'pages',
      where: { slug: { in: ['home', 'naslovna'] } },
      depth: 1,
      limit: 1,
    }),
  ])

  const featuredProjects = featuredDocs.map((p) => ({
    title: p.title,
    slug: p.slug!,
    category: typeof p.category === 'object' && p.category ? p.category.title : String(p.category ?? ''),
    year: p.year ?? '',
    img: getMediaUrl(p.img) || '/placeholder.jpg',
  }))

  // Each homepage section is independently ordered and edited in Payload.
  const heroBlock = homePages[0]?.layout?.find((block) => block.blockType === 'heroUIHome')
  const servicesBlock = homePages[0]?.layout?.find((block) => block.blockType === 'servicesHome')
  const approachBlock = homePages[0]?.layout?.find((block) => block.blockType === 'approachHome')
  const quoteBlock = homePages[0]?.layout?.find((block) => block.blockType === 'quoteHome')
  const projectsBlock = homePages[0]?.layout?.find((block) => block.blockType === 'projectsHome')
  const testimonialsBlock = homePages[0]?.layout?.find((block) => block.blockType === 'testimonialsHome')
  const faqBlock = homePages[0]?.layout?.find((block) => block.blockType === 'faqHome')
  const ctaBlock = homePages[0]?.layout?.find((block) => block.blockType === 'ctaHome')
  const projectLimit = Math.min(12, Math.max(1, projectsBlock?.projectLimit ?? 3))
  const visibleProjects = featuredProjects.slice(0, projectLimit)
  const heroSlides = heroBlock?.slides?.flatMap((slide) => {
    const src = getMediaUrl(slide.image)
    if (!src) return []

    return [{
      src,
      alt: typeof slide.image === 'object' && slide.image?.alt
        ? slide.image.alt
        : 'Interijer projekta studija ZID',
    }]
  })

  const heroContent = heroBlock
    ? {
        eyebrow: heroBlock.eyebrow,
        heading: heroBlock.heading,
        accentHeading: heroBlock.accentHeading,
        description: heroBlock.description,
        primaryCTA: heroBlock.primaryCTA,
        secondaryCTA: heroBlock.secondaryCTA,
        slides: heroSlides,
        autoplay: heroBlock.autoplay,
        slideIntervalMs: Math.max(1000, (heroBlock.slideIntervalSeconds ?? 5) * 1000),
      }
    : undefined

  return (
    <>
      <HeroSection content={heroContent} />
      <ServicesSection content={servicesBlock} />
      <PhilosophySection
        content={approachBlock}
        imageUrl={approachBlock ? getMediaUrl(approachBlock.image) : undefined}
        imageAlt={
          typeof approachBlock?.image === 'object' && approachBlock.image?.alt
            ? approachBlock.image.alt
            : undefined
        }
      />
      <QuoteSection content={quoteBlock} />
      <ProjectsSection projects={visibleProjects} content={projectsBlock} />
      <TestimonialsSection content={testimonialsBlock} />
      <FAQSection content={faqBlock} />
      <CTASection
        content={ctaBlock}
        imageUrl={ctaBlock ? getMediaUrl(ctaBlock.backgroundImage) : undefined}
        imageAlt={
          typeof ctaBlock?.backgroundImage === 'object' && ctaBlock.backgroundImage?.alt
            ? ctaBlock.backgroundImage.alt
            : undefined
        }
      />
    </>
  )
}
