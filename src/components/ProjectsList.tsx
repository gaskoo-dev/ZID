'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { ease } from '@/lib/animations'
import { badgeStyle, badgeDotStyle } from '@/lib/styleConstants'

export type ProjectCard = {
  slug: string
  title: string
  tagline: string
  category: string
  year: string
  area: string
  img: string
  tags: string[]
}

export default function ProjectsList({
  projects,
  categories = ['Svi', 'Stambeni prostor', 'Vila & kuća', 'Luksuzni stan', 'Poslovni prostor']
}: {
  projects: ProjectCard[]
  categories?: string[]
}) {
  const [active, setActive] = useState('Svi')
  const filtered = active === 'Svi' ? projects : projects.filter(p => p.category === active)

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 md:pt-48 md:pb-24" style={{ background: 'var(--bg-dark)' }}>
        <div className="container-zid">
          <div className="max-w-3xl">
            <motion.div
              className="mb-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease }}
            >
              <span
                className="inline-flex items-center gap-2 font-sans"
                style={badgeStyle}
              >
                <span style={badgeDotStyle} />
                Portfolio
              </span>
            </motion.div>

            <motion.h1
              className="font-display font-light text-white mb-6"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.025em' }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease, delay: 0.1 }}
            >
              Odabrani{' '}
              <em style={{ color: 'var(--brand-light)', fontStyle: 'italic' }}>projekti</em>
            </motion.h1>

            <motion.p
              className="font-sans font-light"
              style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.75, maxWidth: 480 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Svaki projekt je jedinstvena priča — od prve skice do završnog detalja.
            </motion.p>
          </div>
        </div>

        <div
          className="absolute bottom-0 right-0 hidden md:flex items-end gap-1 px-12 pb-8"
          style={{ color: 'rgba(255,255,255,0.08)' }}
        >
          <span className="font-display" style={{ fontSize: '6rem', fontWeight: 400, lineHeight: 1, letterSpacing: '-0.04em' }}>
            {String(filtered.length).padStart(2, '0')}
          </span>
          <span className="font-sans pb-4" style={{ fontSize: '0.75rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          </span>
        </div>
      </section>

      {/* Filter */}
      <div style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)', zIndex: 30 }}>
        <div className="container-zid py-4">
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className="font-sans transition-all duration-200"
                style={{
                  padding: '0.375rem 1rem',
                  borderRadius: '999px',
                  fontSize: '0.8125rem',
                  letterSpacing: '0.03em',
                  fontWeight: active === cat ? 500 : 400,
                  background: active === cat ? 'var(--text)' : 'transparent',
                  color: active === cat ? 'white' : 'var(--text-muted)',
                  border: `1px solid ${active === cat ? 'var(--text)' : 'var(--border)'}`,
                  cursor: 'pointer',
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Projects grid */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">
          {filtered.length === 0 ? (
            <p className="font-sans font-light text-center py-24" style={{ color: 'var(--text-muted)' }}>
              Nema projekata u ovoj kategoriji.
            </p>
          ) : (
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              <AnimatePresence mode="popLayout">
                {filtered.map((project, i) => (
                  <motion.div
                    key={project.title}
                    layout
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.55, ease, delay: i * 0.08 }}
                    className="flex flex-col"
                  >
                    <Link href={`/projekti/${project.slug}`} className="group flex flex-col h-full">
                      <div
                        className="relative overflow-hidden mb-5"
                        style={{ borderRadius: '0.875rem', aspectRatio: '4/3' }}
                      >
                        <Image
                          src={project.img}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div
                          className="absolute inset-0"
                          style={{ background: 'linear-gradient(to top, rgba(16,10,8,0.65) 0%, transparent 55%)' }}
                        />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <div
                            className="font-sans mb-1"
                            style={{ fontSize: '0.6875rem', color: '#CDB9AF', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500 }}
                          >
                            {project.category} · {project.year}
                          </div>
                          <div className="font-sans" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
                            {project.area}
                          </div>
                        </div>
                      </div>

                      <h2
                        className="font-display font-light mb-2 transition-colors duration-300 group-hover:text-[var(--brand-dark)]"
                        style={{ fontSize: '1.375rem', letterSpacing: '-0.015em', lineHeight: 1.25, color: 'var(--text)' }}
                      >
                        {project.title}
                      </h2>
                      <p className="font-sans font-light grow" style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                        {project.tagline}
                      </p>
                      <div
                        className="flex items-center gap-2 mt-4 transition-[gap] duration-300 group-hover:gap-3"
                        style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--brand-dark)', letterSpacing: '0.04em' }}
                      >
                        <span className="font-sans">Pogledaj projekt</span>
                        <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                          <path d="M1 4H11M11 4L8 1M11 4L8 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--bg-alt)' }}>
        <div className="container-zid flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display font-light" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', letterSpacing: '-0.02em', color: 'var(--text)' }}>
              Imate projekt na umu?
            </h2>
            <p className="font-sans font-light mt-2" style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Razgovarajmo o vašoj viziji.
            </p>
          </div>
          <Link href="/kontakt" className="btn btn-primary btn-lg flex-shrink-0" style={{ borderRadius: '0.625rem' }}>
            Kontaktiraj nas
          </Link>
        </div>
      </section>
    </>
  )
}
