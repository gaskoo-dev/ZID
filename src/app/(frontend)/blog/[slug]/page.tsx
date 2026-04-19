import { notFound } from 'next/navigation'
import * as motion from 'motion/react-client'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getPayloadClient, getMediaUrl, calcReadTime, excerptFromLexical } from '@/lib/payload'
import { ease, fadeUp, stagger } from '@/lib/animations'
import LexicalContent from '@/components/LexicalContent'
import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

export const revalidate = 60

export async function generateStaticParams() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'posts', limit: 100, select: { slug: true } })
  return docs.map((doc) => ({ slug: doc.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
  })

  const post = docs[0]
  if (!post) return {}

  const seo = post.meta
  const baseUrl = SITE_URL
  const ogImage = seo?.image ? getMediaUrl(seo.image) : `${baseUrl}/ZID-logo.png`

  return {
    title: seo?.title || `ZID Interijeri | ${post.title}`,
    description: seo?.description || excerptFromLexical(post.content),
    openGraph: {
      title: seo?.title || post.title,
      description: seo?.description || excerptFromLexical(post.content),
      url: `${baseUrl}/blog/${post.slug}`,
      type: 'article',
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.title || post.title,
      description: seo?.description || excerptFromLexical(post.content),
      images: [ogImage],
    },
  }
}

export default async function SingleBlogPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params

  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const post = docs[0]
  if (!post) notFound()

  const { docs: related } = await payload.find({
    collection: 'posts',
    where: { slug: { not_equals: slug } },
    limit: 2,
    sort: '-date',
  })

  const coverUrl = getMediaUrl(post.img)
  const formattedDate = post.date ? new Date(post.date).toLocaleDateString('hr-HR', { day: 'numeric', month: 'long', year: 'numeric' }) : ''

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
        <div className="absolute inset-0 z-0">
          <Image
            src={coverUrl || '/placeholder.jpg'}
            alt={post.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(16,10,8,0.2) 0%, rgba(16,10,8,0.5) 45%, rgba(16,10,8,0.92) 100%)' }}
          />
        </div>

        <div className="absolute top-0 left-0 right-0 z-10 pt-28">
          <div className="container-zid">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 font-sans transition-opacity hover:opacity-70"
              style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.04em' }}
            >
              <ArrowLeft size={14} />
              Blog
            </Link>
          </div>
        </div>

        <div className="relative z-10 container-zid pb-14 md:pb-20">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6">
              {post.category && (
                <span
                  className="font-sans"
                  style={{
                    fontSize: '0.6875rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--brand-light)',
                    background: 'rgba(182,157,144,0.15)',
                    border: '1px solid rgba(182,157,144,0.3)',
                    padding: '0.3rem 0.75rem',
                    borderRadius: '999px',
                  }}
                >
                  {typeof post.category === 'object' && post.category ? post.category.title : post.category}
                </span>
              )}
              {post.category && <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'rgba(255,255,255,0.25)', display: 'inline-block' }} />}
              <span className="font-sans" style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.45)' }}>
                {calcReadTime(post.content)}
              </span>
            </motion.div>

            <motion.h1
              className="font-display font-light text-white text-balance"
              style={{ fontSize: 'clamp(2rem, 5.5vw, 4.5rem)', lineHeight: 1.08, letterSpacing: '-0.025em', maxWidth: '20ch' }}
              variants={fadeUp}
            >
              {post.title}
            </motion.h1>

            <motion.p
              className="font-sans mt-4"
              style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.04em' }}
              variants={fadeUp}
            >
              {formattedDate}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Article ───────────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <motion.article
              className="lg:col-span-7 payload-richtext"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
            >
              {post.content && <LexicalContent content={post.content} />}
            </motion.article>

            <motion.aside
              className="lg:col-span-4 lg:col-start-9"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, ease, delay: 0.2 }}
            >
              <div style={{ position: 'sticky', top: '6rem' }}>
                <div className="rounded-2xl p-7 mb-6" style={{ background: 'var(--bg-alt)', border: '1px solid var(--border)' }}>
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-full overflow-hidden flex-shrink-0 flex items-center justify-center" style={{ background: 'var(--brand-dark)' }}>
                      <span className="font-display font-light text-white" style={{ fontSize: '1.5rem' }}>Z</span>
                    </div>
                    <div>
                      <div className="font-sans font-semibold" style={{ fontSize: '0.9375rem', color: 'var(--text)' }}>Zorana</div>
                      <div className="font-sans" style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>Dizajnerica interijera</div>
                    </div>
                  </div>
                  <p className="font-sans font-light" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>
                    Dizajnerica s više od 10 godina iskustva u uređenju stambenih i poslovnih prostora diljem Dalmacije.
                  </p>
                </div>

                <div className="rounded-2xl p-7" style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)' }}>
                  <p className="font-sans" style={{ fontSize: '0.6875rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-light)', marginBottom: '0.75rem' }}>
                    Trebate savjet?
                  </p>
                  <h3 className="font-display font-light text-white mb-3" style={{ fontSize: '1.375rem', letterSpacing: '-0.015em' }}>
                    Besplatne konzultacije
                  </h3>
                  <p className="font-sans font-light mb-5" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.65 }}>
                    Javite se s pitanjima ili za personaliziran savjet za vaš dom.
                  </p>
                  <Link href="/kontakt" className="btn btn-primary w-full justify-center">
                    Kontaktiraj nas
                  </Link>
                </div>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* ── Related posts ─────────────────────────────────────── */}
      {related.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-alt)', borderTop: '1px solid var(--border)' }}>
          <div className="container-zid">
            <motion.div className="mb-12" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div className="section-badge mb-4" variants={fadeUp}>Također vas može zanimati</motion.div>
              <motion.h2 className="heading-xl" variants={fadeUp}>Još s bloga</motion.h2>
            </motion.div>

            <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {related.map((p) => {
                const pImg = getMediaUrl(p.img)
                return (
                  <motion.article key={p.slug} variants={fadeUp}>
                    <Link href={`/blog/${p.slug}`} className="group block">
                      <div className="relative overflow-hidden mb-5" style={{ borderRadius: '0.75rem', aspectRatio: '16/10' }}>
                        <Image
                          src={pImg || '/placeholder.jpg'}
                          alt={p.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                      </div>
                      <div className="flex items-center gap-2 mb-3">
                        <span className="font-sans" style={{ fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--brand-dark)', fontWeight: 500 }}>
                          {typeof p.category === 'object' && p.category ? p.category.title : p.category}
                        </span>
                        <span style={{ width: 3, height: 3, borderRadius: '50%', background: 'var(--border)', display: 'inline-block' }} />
                        <span className="font-sans" style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{calcReadTime(p.content)}</span>
                      </div>
                      <h3 className="font-display font-light mb-3 transition-colors duration-300 group-hover:text-[var(--brand-dark)]" style={{ fontSize: '1.375rem', letterSpacing: '-0.015em', lineHeight: 1.25, color: 'var(--text)' }}>
                        {p.title}
                      </h3>
                      <p className="font-sans font-light" style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{excerptFromLexical(p.content)}</p>
                    </Link>
                  </motion.article>
                )
              })}
            </motion.div>
          </div>
        </section>
      )}

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="section-sm" style={{ background: 'var(--bg-alt)' }}>
        <div className="container-zid flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="font-display font-light" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', letterSpacing: '-0.02em', color: 'var(--text)' }}>
              Oživite vaš prostor.
            </h2>
            <p className="font-sans font-light mt-2" style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Besplatne konzultacije — bez obaveza.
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
