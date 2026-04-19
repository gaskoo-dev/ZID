'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { ease } from '@/lib/animations'
import { badgeStyle, badgeDotStyle } from '@/lib/styleConstants'

export type PostCard = {
  slug: string
  title: string
  excerpt: string
  category: string
  date: string
  readTime: string
  img: string
}

export default function BlogList({
  posts,
  categories = ['Sve', 'Savjeti', 'Inspiracija', 'Trendovi']
}: {
  posts: PostCard[]
  categories?: string[]
}) {
  const [active, setActive] = useState('Sve')
  const filtered = active === 'Sve' ? posts : posts.filter(p => p.category === active)
  const [featured, ...rest] = filtered

  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 md:pt-48 md:pb-24" style={{ background: 'var(--bg-dark)' }}>
        <div className="container-zid">
          <div className="max-w-2xl">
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
                Savjeti & inspiracija
              </span>
            </motion.div>

            <motion.h1
              className="font-display font-light text-white mb-6"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.025em' }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease, delay: 0.1 }}
            >
              Naš{' '}
              <em style={{ color: 'var(--brand-light)', fontStyle: 'italic' }}>blog</em>
            </motion.h1>

            <motion.p
              className="font-sans font-light"
              style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.75 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Ideje, trendovi i savjeti iz svijeta dizajna interijera.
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

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">

          {filtered.length === 0 && (
            <p className="font-sans font-light text-center py-24" style={{ color: 'var(--text-muted)' }}>
              Nema članaka u ovoj kategoriji.
            </p>
          )}

          {/* Featured post */}
          {featured && (
            <motion.article
              className="group mb-14"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease }}
            >
              <Link href={`/blog/${featured.slug}`} className="block">
                <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
                  <div className="relative overflow-hidden" style={{ borderRadius: '0.875rem', aspectRatio: '16/10' }}>
                    <Image
                      src={featured.img}
                      alt={featured.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-5">
                      <span
                        className="font-sans"
                        style={{ fontSize: '0.6875rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-dark)', fontWeight: 500 }}
                      >
                        {featured.category}
                      </span>
                      <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'var(--border)', display: 'inline-block' }} />
                      <span className="font-sans" style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{featured.readTime} čitanja</span>
                    </div>
                    <h2
                      className="font-display font-light mb-4 transition-colors duration-200 group-hover:text-[var(--brand-dark)]"
                      style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', letterSpacing: '-0.02em', lineHeight: 1.15, color: 'var(--text)' }}
                    >
                      {featured.title}
                    </h2>
                    <p className="font-sans font-light mb-6" style={{ fontSize: '1rem', color: 'var(--text-muted)', lineHeight: 1.75 }}>
                      {featured.excerpt}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--text-light)' }}>
                        {featured.date}
                      </span>
                      <span
                        className="font-sans flex items-center gap-2 transition-all duration-300 group-hover:gap-3"
                        style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--brand-dark)', letterSpacing: '0.04em' }}
                      >
                        Čitaj više
                        <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                          <path d="M1 5H13M13 5L9 1M13 5L9 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.article>
          )}

          {rest.length > 0 && (
            <div style={{ borderTop: '1px solid var(--border)', marginBottom: '3.5rem' }} />
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((post, i) => (
              <motion.article
                key={post.slug}
                className="flex flex-col"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: i * 0.09 }}
              >
                <Link href={`/blog/${post.slug}`} className="group flex flex-col h-full">
                  <div className="relative overflow-hidden mb-5" style={{ borderRadius: '0.75rem', aspectRatio: '4/3' }}>
                    <Image
                      src={post.img}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div
                      className="absolute top-3 left-3 font-sans"
                      style={{
                        fontSize: '0.625rem',
                        letterSpacing: '0.12em',
                        textTransform: 'uppercase',
                        fontWeight: 500,
                        color: '#CDB9AF',
                        background: 'rgba(0,0,0,0.35)',
                        backdropFilter: 'blur(8px)',
                        padding: '0.25rem 0.625rem',
                        borderRadius: '999px',
                        border: '1px solid rgba(205,185,175,0.2)',
                      }}
                    >
                      {post.category}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 mb-3">
                    <span className="font-sans" style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{post.date}</span>
                    <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'var(--border)', display: 'inline-block' }} />
                    <span className="font-sans" style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{post.readTime}</span>
                  </div>

                  <h3
                    className="font-display font-light mb-3 transition-colors duration-200 group-hover:text-[var(--brand-dark)]"
                    style={{ fontSize: '1.25rem', letterSpacing: '-0.01em', lineHeight: 1.3, color: 'var(--text)' }}
                  >
                    {post.title}
                  </h3>

                  <p className="font-sans font-light grow" style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                    {post.excerpt}
                  </p>

                  <div
                    className="flex items-center gap-2 mt-4 transition-all duration-300 group-hover:gap-3"
                    style={{ fontSize: '0.8125rem', fontWeight: 500, color: 'var(--brand-dark)', letterSpacing: '0.04em' }}
                  >
                    <span className="font-sans">Čitaj više</span>
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
                      <path d="M1 4H11M11 4L8 1M11 4L8 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--bg-alt)' }}>
        <div className="container-zid flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display font-light" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', letterSpacing: '-0.02em', color: 'var(--text)' }}>
              Inspirirali smo vas?
            </h2>
            <p className="font-sans font-light mt-2" style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Pretvorimo ideje u stvarnost.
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
