'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react'
import Link from 'next/link'
import Image from 'next/image'
import { staggerHero, fadeUp, fadeIn } from '@/lib/animations'

const SLIDE_INTERVAL_MS = 5000
const SLIDE_TRANSITION_DURATION = 1.4
const PARALLAX_DURATION = 6
const PROGRESS_BAR_DURATION = 5
const CONTROLS_REVEAL_DELAY = 1.1
const SCROLL_INDICATOR_DELAY = 1.4
const SCROLL_BOUNCE_DURATION = 2

const slides = [
  {
    src: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=2000&q=85',
    alt: 'ZID Interijeri — elegantna spavaća soba',
  },
  {
    src: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2000&q=85',
    alt: 'ZID Interijeri — moderni dnevni boravak',
  },
  {
    src: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=2000&q=85',
    alt: 'ZID Interijeri — luksuzni interijer',
  },
]

export default function HeroSection() {
  const [current, setCurrent] = useState(0)

  // Slow parallax — disabled for reduced motion users
  const prefersReduced = useReducedMotion()
  const { scrollY } = useScroll()
  const imageY = useTransform(scrollY, [0, 600], prefersReduced ? [0, 0] : [0, 60])

  const next = useCallback(() => {
    setCurrent(c => (c + 1) % slides.length)
  }, [])

  const prev = useCallback(() => {
    setCurrent(c => (c - 1 + slides.length) % slides.length)
  }, [])

  useEffect(() => {
    const id = setInterval(next, SLIDE_INTERVAL_MS)
    return () => clearInterval(id)
  }, [next])

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden">

      {/* Parallax image container — slightly oversized top for downward shift buffer */}
      <motion.div
        className="absolute z-0 left-0 right-0"
        style={{ y: imageY, top: -64, bottom: 0 }}
      >
        {/* Crossfade slides — blur-in / focus-in on enter */}
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            className="absolute inset-0"
            initial={{ opacity: 0, filter: 'blur(12px)' }}
            animate={{ opacity: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0 }}
            transition={{ duration: SLIDE_TRANSITION_DURATION, ease: 'easeOut' }}
          >
            {/* Ken Burns — subtle zoom out while slide is visible */}
            <motion.div
              className="absolute inset-0"
              initial={{ scale: 1.07 }}
              animate={{ scale: 1 }}
              transition={{ duration: PARALLAX_DURATION, ease: 'easeOut' }}
            >
              <Image
                src={slides[current].src}
                alt={slides[current].alt}
                fill
                priority={current === 0}
                className="object-cover"
                sizes="100vw"
                fetchPriority={current === 0 ? 'high' : undefined}
              />
            </motion.div>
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

      {/* Slide progress bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10" style={{ height: 2, background: 'rgba(255,255,255,0.08)' }}>
        <motion.div
          key={current}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: PROGRESS_BAR_DURATION, ease: 'linear' }}
          style={{ transformOrigin: 'left', height: '100%', background: 'rgba(205,185,175,0.6)' }}
        />
      </div>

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
              Studio za dizajn interijera
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            className="font-display text-white mb-6 text-balance"
            style={{ fontSize: 'clamp(2.3rem, 7vw, 3.5rem)', lineHeight: 1.20, fontWeight: 400, letterSpacing: '-0.02em' }}
            variants={fadeUp}
          >
            Interijeri koji stvaraju
            <br />
            osjećaj prostora koji{' '}
            <br />
            <em className="font-display" style={{ color: '#CDB9AF', fontStyle: 'italic' }}>
              djeluje prirodno za život
            </em>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            className="font-sans font-light leading-relaxed mb-10 max-w-xl"
            style={{ fontSize: 'clamp(1rem, 1.5vw, 1.125rem)', color: 'rgba(255,255,255,0.85)' }}
            variants={fadeUp}
          >
            Pravi luksuz nije u količini detalja, već u osjećaju ravnoteže, svjetla i lakoće prostora.
            Kroz Studio za dizajn interijera ZID stvaram prostore oblikovane načinom života, prirodnim materijalima i promišljenim detaljima — od prve ideje do realizacije.
          </motion.p>

          {/* CTAs */}
          <motion.div className="flex flex-wrap gap-4" variants={fadeUp}>
            <Link
              href="/kontakt"
              className="btn btn-lg"
              style={{
                background: 'var(--cta)',
                color: 'white',
                borderRadius: '0.625rem',
                fontWeight: 500,
                fontSize: '0.9375rem',
                letterSpacing: '0.01em',
                boxShadow: '0 4px 20px rgba(96,74,65,0.35)',
              }}
            >
              Kontaktiraj nas
            </Link>
            <Link
              href="/galerija"
              className="btn btn-lg btn-ghost-dark"
              style={{ borderRadius: '0.625rem', fontWeight: 400, fontSize: '0.9375rem' }}
            >
              Pogledaj galeriju
            </Link>
          </motion.div>
        </motion.div>

        {/* Bottom row — stats + slider controls */}
        <motion.div
          className="pb-10 md:pb-14"
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: CONTROLS_REVEAL_DELAY }}
        >
          <div
            className="flex flex-wrap items-end justify-between gap-8"
            style={{ borderTop: '1px solid rgba(255,255,255,0.12)', paddingTop: '1.5rem' }}
          >
            {/* Stats */}
            <div className="flex flex-wrap gap-8 md:gap-14">
              {[
                { num: '100+', label: 'Projekata' },
                { num: '5★',   label: 'Prosječna ocjena' },
                { num: '10+',  label: 'Godina iskustva' },
              ].map(({ num, label }) => (
                <div key={label}>
                  <div className="font-display font-light text-white" style={{ fontSize: '1.75rem', letterSpacing: '-0.02em' }}>
                    {num}
                  </div>
                  <div className="font-sans" style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.45)', letterSpacing: '0.05em' }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>

            {/* Slider controls */}
            <div className="flex items-center gap-5">

              {/* Counter */}
              <div className="flex flex-col items-end" style={{ lineHeight: 1 }}>
                <span className="font-display" style={{ fontSize: '2rem', fontWeight: 400, letterSpacing: '-0.03em', color: 'rgba(255,255,255,0.9)' }}>
                  0{current + 1}
                </span>
                <span className="font-sans" style={{ fontSize: '0.625rem', letterSpacing: '0.14em', color: 'rgba(255,255,255,0.3)', marginTop: '0.2em' }}>
                  / 0{slides.length}
                </span>
              </div>

              {/* Divider */}
              <div style={{ width: 1, height: 32, background: 'rgba(255,255,255,0.15)' }} />

              {/* Arrows */}
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  aria-label="Prethodna slika"
                  className="group flex items-center justify-center transition-[color] duration-300"
                  style={{ background: 'none', border: 'none', padding: '6px', cursor: 'pointer', color: 'rgba(255,255,255,0.35)' }}
                >
                  <svg
                    width="18" height="10" viewBox="0 0 18 10" fill="none"
                    className="transition-[color,transform] duration-300 group-hover:text-white group-hover:-translate-x-0.5"
                  >
                    <path d="M17 5H1M1 5L5.5 1M1 5L5.5 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button
                  onClick={next}
                  aria-label="Sljedeća slika"
                  className="group flex items-center justify-center transition-[color] duration-300"
                  style={{ background: 'none', border: 'none', padding: '6px', cursor: 'pointer', color: 'rgba(255,255,255,0.35)' }}
                >
                  <svg
                    width="18" height="10" viewBox="0 0 18 10" fill="none"
                    className="transition-[color,transform] duration-300 group-hover:text-white group-hover:translate-x-0.5"
                  >
                    <path d="M1 5H17M17 5L12.5 1M17 5L12.5 9" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#sadrzaj"
        className="hidden md:flex absolute bottom-10 right-10 z-10 flex-col items-center gap-3 group"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: SCROLL_INDICATOR_DELAY }}
        aria-label="Scroll down"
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
          animate={{ scaleY: [1, 0.6, 1] }}
          transition={{ repeat: Infinity, duration: SCROLL_BOUNCE_DURATION, ease: 'easeInOut' }}
          style={{ transformOrigin: 'top' }}
        >
          <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.25)' }} />
        </motion.div>
      </motion.a>

    </section>
  )
}
