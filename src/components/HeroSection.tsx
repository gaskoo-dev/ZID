'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform, useReducedMotion } from 'motion/react'
import Link from 'next/link'
import Image from 'next/image'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { staggerHero, fadeUp } from '@/lib/animations'
import LexicalContent from '@/components/LexicalContent'

const SCROLL_INDICATOR_DELAY = 1.4
const SCROLL_BOUNCE_DURATION = 2
const SLIDE_INTERVAL_MS = 5000

export type HeroSlide = {
  src: string
  alt: string
}

export type HeroContent = {
  eyebrow?: string | null
  heading?: string | null
  accentHeading?: string | null
  description?: SerializedEditorState | string | null
  primaryCTA?: { label?: string | null; href?: string | null } | null
  secondaryCTA?: { label?: string | null; href?: string | null } | null
  slides?: HeroSlide[]
  autoplay?: boolean | null
  slideIntervalMs?: number | null
}

const DEFAULT_HERO_IMAGES: HeroSlide[] = [
  {
    src: '/media/SLIKA 1.jpg',
    alt: 'Spavaća soba sa zidom od prirodnog kamena i drvenim stropnim gredama',
  },
  {
    src: '/media/SLIKA 2.jpeg',
    alt: 'Interijer projekta studija ZID',
  },
  {
    src: '/media/SLIKA 3.jpeg',
    alt: 'Interijer projekta studija ZID',
  },
]

export default function HeroSection({ content }: { content?: HeroContent }) {
  const [currentImage, setCurrentImage] = useState(0)
  const heroImages = content?.slides?.length ? content.slides : DEFAULT_HERO_IMAGES
  const autoplay = content?.autoplay ?? true
  const slideIntervalMs = content?.slideIntervalMs ?? SLIDE_INTERVAL_MS
  const description = content?.description

  // Slow parallax — disabled for reduced motion users
  const prefersReduced = useReducedMotion()
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 600], prefersReduced ? [0, 0] : [0, 60])

  useEffect(() => {
    if (!autoplay || heroImages.length < 2) return

    const interval = window.setInterval(() => {
      setCurrentImage((current) => (current + 1) % heroImages.length)
    }, slideIntervalMs)

    return () => window.clearInterval(interval)
  }, [autoplay, heroImages.length, slideIntervalMs])

  return (
    <section className="relative min-h-screen min-h-[100dvh] flex flex-col overflow-hidden">

      {/* Parallax image container — slightly oversized top for downward shift buffer */}
      <motion.div
        className="absolute z-0 left-0 right-0"
        style={{ y: imageY, top: -64, bottom: 0 }}
      >
        <AnimatePresence initial={false} mode="sync">
          <motion.div
            key={heroImages[currentImage].src}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReduced ? 0 : 0.8, ease: 'easeInOut' }}
          >
            <Image
              src={heroImages[currentImage].src}
              alt={heroImages[currentImage].alt}
              fill
              priority={currentImage === 0}
              className="object-cover"
              sizes="100vw"
              fetchPriority={currentImage === 0 ? 'high' : undefined}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Overlays — not parallaxed, stay fixed in section */}
      <div className="absolute inset-0 z-0 hero-gradient" />
      <div
        className="absolute inset-0 z-0 opacity-20 mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: '200px',
        }}
      />

      {/* Main content — staggered fade-up */}
      <div className="relative z-10 flex flex-col flex-1 container-zid" style={{ paddingTop: 80 }}>
        <motion.div
          className="flex flex-col flex-1 justify-center py-24 md:py-32 max-w-4xl"
          variants={staggerHero}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div variants={fadeUp} className="mb-8">
            <span
              className="inline-flex items-center gap-2 font-sans tracking-widest uppercase"
              style={{
                fontSize: '0.6875rem',
                letterSpacing: '0.18em',
                color: '#CDB9AF',
                background: 'rgba(182, 157, 144, 0.15)',
                border: '1px solid rgba(182, 157, 144, 0.3)',
                padding: '0.375rem 0.875rem',
                borderRadius: '999px',
              }}
            >
              <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#CDB9AF', display: 'inline-block' }} />
              {content?.eyebrow || 'Studio za dizajn interijera'}
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="mb-6 w-full max-w-[42rem] font-display text-balance text-white"
            style={{ fontSize: 'clamp(2.3rem, 7vw, 3.5rem)', lineHeight: 1.20, fontWeight: 400, letterSpacing: '-0.02em' }}
            variants={fadeUp}
          >
            {content?.heading || 'Prostori oblikovani'}{' '}
            <em className="font-display" style={{ color: '#CDB9AF', fontStyle: 'italic' }}>
              {content?.accentHeading || 'za život'}
            </em>
          </motion.h1>

          {/* Subtext */}
          <motion.div
            className="mb-10 w-full max-w-[41rem] font-sans font-light leading-relaxed"
            style={{ fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', color: 'rgba(255,255,255,0.85)' }}
            variants={fadeUp}
          >
            {description && typeof description !== 'string' ? (
              <LexicalContent content={description} className="hero-richtext" />
            ) : (
              <p>
                {description ||
                  'Vjerujemo da dobar interijer nije samo lijep prostor, već prostor koji prirodno odgovara ljudima koji u njemu žive. U studiju ZID svaki projekt oblikujemo individualno, povezujući funkcionalnost, estetiku, prirodne materijale i pažljivo odabrane detalje u skladnu cjelinu.'}
              </p>
            )}
          </motion.div>

          {/* CTAs */}
          <motion.div className="flex flex-wrap gap-4" variants={fadeUp}>
            <Link
              href={content?.primaryCTA?.href || '/kontakt'}
              className="btn btn-primary btn-lg"
              style={{
                borderRadius: '0.625rem',
                fontWeight: 500,
                fontSize: '0.9375rem',
                letterSpacing: '0.01em',
              }}
            >
              {content?.primaryCTA?.label || 'Kontaktirajte nas'}
            </Link>
            <Link
              href={content?.secondaryCTA?.href || '/projekti'}
              className="btn btn-lg btn-ghost-dark"
              style={{ borderRadius: '0.625rem', fontWeight: 400, fontSize: '0.9375rem' }}
            >
              {content?.secondaryCTA?.label || 'Pogledajte projekte'}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Carousel counter and controls */}
      {heroImages.length > 1 && <motion.div
        className="absolute bottom-8 right-6 md:bottom-10 md:right-28 lg:right-36 z-20 flex items-center gap-5"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1 }}
      >
        <div className="flex flex-col items-end" style={{ lineHeight: 1 }} aria-live="polite">
          <span className="font-display" style={{ fontSize: '2rem', fontWeight: 400, letterSpacing: '-0.03em', color: 'rgba(255,255,255,0.9)' }}>
            0{currentImage + 1}
          </span>
          <span className="font-sans" style={{ fontSize: '0.625rem', letterSpacing: '0.14em', color: 'rgba(255,255,255,0.3)', marginTop: '0.2em' }}>
            / 0{heroImages.length}
          </span>
        </div>

        <div aria-hidden="true" style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.15)' }} />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setCurrentImage((current) => (current - 1 + heroImages.length) % heroImages.length)}
            aria-label="Prethodna slika"
            className="group flex items-center justify-center text-white/35 transition-colors duration-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ background: 'none', border: 'none', padding: 6, cursor: 'pointer' }}
          >
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-x-0.5">
              <path d="M17 5H1M1 5L5.5 1M1 5L5.5 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => setCurrentImage((current) => (current + 1) % heroImages.length)}
            aria-label="Sljedeća slika"
            className="group flex items-center justify-center text-white/35 transition-colors duration-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{ background: 'none', border: 'none', padding: 6, cursor: 'pointer' }}
          >
            <svg width="18" height="10" viewBox="0 0 18 10" fill="none" aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5">
              <path d="M1 5H17M17 5L12.5 1M17 5L12.5 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </motion.div>}

      {/* Scroll indicator */}
      <motion.a
        href="#sadrzaj"
        className="hidden md:block absolute bottom-8 left-1/2 z-20 group"
        style={{ x: '-50%' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: SCROLL_INDICATOR_DELAY }}
        aria-label="Pomaknite se prema sadržaju"
      >
        <motion.div
          className="flex flex-col items-center gap-3"
          animate={prefersReduced ? undefined : { y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: SCROLL_BOUNCE_DURATION, ease: 'easeInOut' }}
        >
          <span
            className="font-sans font-light group-hover:text-white/80 transition-colors flex flex-col items-center"
            style={{
              fontSize: '0.625rem',
              letterSpacing: '0.22em',
              color: 'rgba(255,255,255,0.4)',
              gap: '0.18em',
            }}
          >
            {'SCROLL'.split('').map((char, i) => (
              <span key={i}>{char}</span>
            ))}
          </span>

          <motion.div
            animate={prefersReduced ? undefined : { scaleY: [1, 0.6, 1] }}
            transition={{ repeat: Infinity, duration: SCROLL_BOUNCE_DURATION, ease: 'easeInOut' }}
            style={{ transformOrigin: 'top' }}
          >
            <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.25)' }} />
          </motion.div>
        </motion.div>
      </motion.a>

    </section>
  )
}
