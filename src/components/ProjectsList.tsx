'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { ease } from '@/lib/animations'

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
    </>
  )
}
