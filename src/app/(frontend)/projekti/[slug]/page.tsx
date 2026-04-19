import { notFound } from 'next/navigation'
import * as motion from 'motion/react-client'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getPayloadClient, getMediaUrl, excerptFromLexical } from '@/lib/payload'
import { ease, fadeUp, stagger } from '@/lib/animations'
import LexicalContent from '@/components/LexicalContent'
import ProjectGallery from '@/components/ProjectGallery'
import type { Metadata } from 'next'
import { SITE_URL } from '@/lib/constants'

export const revalidate = 60

export async function generateStaticParams() {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({ collection: 'projects', limit: 100, select: { slug: true } })
  return docs.map((doc) => ({ slug: doc.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
  })

  const project = docs[0]
  if (!project) return {}

  const seo = project.meta
  const baseUrl = SITE_URL
  const ogImage = seo?.image ? getMediaUrl(seo.image) : `${baseUrl}/ZID-logo.png`

  return {
    title: seo?.title || `ZID Interijeri | ${project.title}`,
    description: seo?.description || excerptFromLexical(project.description) || undefined,
    openGraph: {
      title: seo?.title || project.title,
      description: seo?.description || excerptFromLexical(project.description) || undefined,
      url: `${baseUrl}/projekti/${project.slug}`,
      type: 'article',
      images: [{ url: ogImage, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo?.title || project.title,
      description: seo?.description || excerptFromLexical(project.description) || undefined,
      images: [ogImage],
    },
  }
}

export default async function SingleProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug } },
    limit: 1,
  })

  const project = docs[0]
  if (!project) notFound()

  // Fetch 2 other projects for the "next projects" section
  const { docs: others } = await payload.find({
    collection: 'projects',
    where: { slug: { not_equals: slug } },
    limit: 2,
    sort: '-createdAt',
  })

  const coverUrl = getMediaUrl(project.img)

  function toEmbedUrl(url: string): string {
    // YouTube watch → embed
    const ytWatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/)([A-Za-z0-9_-]{11})/)
    if (ytWatch) return `https://www.youtube.com/embed/${ytWatch[1]}?rel=0`
    // Vimeo
    const vimeo = url.match(/vimeo\.com\/(\d+)/)
    if (vimeo) return `https://player.vimeo.com/video/${vimeo[1]}`
    // Facebook video
    if (url.includes('facebook.com') || url.includes('fb.watch')) {
      return `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false`
    }
    return url
  }

  function getYouTubeThumbnail(embedSrc: string): string | null {
    const match = embedSrc.match(/youtube\.com\/embed\/([A-Za-z0-9_-]{11})/)
    if (match) return `https://img.youtube.com/vi/${match[1]}/hqdefault.jpg`
    return null
  }

  const galleryImages: string[] = []
  const galleryVideos: { src: string; thumbnail: string | null }[] = []

  for (const g of project.gallery ?? []) {
    if (g.type === 'video' && g.videoUrl) {
      const src = toEmbedUrl(g.videoUrl)
      galleryVideos.push({ src, thumbnail: getYouTubeThumbnail(src) })
    } else {
      const imgUrl = getMediaUrl(g.image)
      if (imgUrl) galleryImages.push(imgUrl)
    }
  }

  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────── */}
      <section className="relative min-h-[75vh] flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={coverUrl || '/placeholder.jpg'}
            alt={project.title}
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
          <div
            className="absolute inset-0"
            style={{ background: 'linear-gradient(180deg, rgba(16,10,8,0.25) 0%, rgba(16,10,8,0.55) 50%, rgba(16,10,8,0.88) 100%)' }}
          />
        </div>

        <div className="absolute top-0 left-0 right-0 z-10 pt-28">
          <div className="container-zid">
            <Link
              href="/projekti"
              className="inline-flex items-center gap-2 font-sans transition-opacity hover:opacity-70"
              style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.55)', letterSpacing: '0.04em' }}
            >
              <ArrowLeft size={14} />
              Svi projekti
            </Link>
          </div>
        </div>

        <div className="relative z-10 container-zid pb-14 md:pb-20">
          <motion.div variants={stagger} initial="hidden" animate="visible">
            {project.category && (
              <motion.div variants={fadeUp} className="mb-5">
                <span
                  className="inline-flex items-center gap-2 font-sans"
                  style={{
                    fontSize: '0.6875rem',
                    letterSpacing: '0.18em',
                    textTransform: 'uppercase',
                    color: 'var(--brand-light)',
                    background: 'rgba(182,157,144,0.15)',
                    border: '1px solid rgba(182,157,144,0.3)',
                    padding: '0.375rem 0.875rem',
                    borderRadius: '999px',
                  }}
                >
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--brand-light)', display: 'inline-block' }} />
                  {typeof project.category === 'object' && project.category ? project.category.title : project.category}
                </span>
              </motion.div>
            )}

            <motion.h1
              className="font-display font-light text-white text-balance"
              style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.025em', maxWidth: '16ch' }}
              variants={fadeUp}
            >
              {project.title}
            </motion.h1>

            <motion.p
              className="font-sans font-light mt-4"
              style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.5)', letterSpacing: '0.01em' }}
              variants={fadeUp}
            >
              {excerptFromLexical(project.description)}
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ── Description ──────────────────────────────────────── */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
            <motion.div
              className="lg:col-span-7 prose prose-invert max-w-none payload-richtext"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease }}
            >
              {project.description && <LexicalContent content={project.description} />}
            </motion.div>

            <motion.aside
              className="lg:col-span-4 lg:col-start-9"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.0, ease, delay: 0.2 }}
            >
              <div className="rounded-2xl p-7" style={{ background: 'var(--bg-dark)', border: '1px solid var(--border-dark)' }}>
                <p
                  className="font-sans"
                  style={{ fontSize: '0.6875rem', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--brand-light)', marginBottom: '1rem' }}
                >
                  Detalji projekta
                </p>
                <div className="flex flex-col gap-4">
                  {[
                    { label: 'Kategorija', value: typeof project.category === 'object' && project.category ? project.category.title : project.category },
                    { label: 'Godina', value: project.year },
                    { label: 'Površina', value: project.area },
                    { label: 'Lokacija', value: project.location },
                    { label: 'Stil', value: project.style },
                  ].map(({ label, value }) => value ? (
                    <div key={label} style={{ borderBottom: '1px solid var(--border-dark)', paddingBottom: '1rem' }}>
                      <div className="font-sans" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.35)', marginBottom: '0.2rem' }}>{label}</div>
                      <div className="font-sans font-medium" style={{ fontSize: '0.9375rem', color: 'rgba(255,255,255,0.85)' }}>{value}</div>
                    </div>
                  ) : null)}
                </div>
                <Link href="/kontakt" className="btn btn-primary w-full mt-6 justify-center">
                  Kontaktiraj nas
                </Link>
              </div>
            </motion.aside>
          </div>
        </div>
      </section>

      {/* ── Gallery ──────────────────────────────────────────── */}
      <ProjectGallery
        images={galleryImages}
        videos={galleryVideos}
        projectTitle={project.title}
      />

      {/* ── Next projects ────────────────────────────────────── */}
      {others.length > 0 && (
        <section className="section" style={{ background: 'var(--bg-alt)', borderTop: '1px solid var(--border)' }}>
          <div className="container-zid">
            <motion.div className="mb-12" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              <motion.div className="section-badge mb-4" variants={fadeUp}>Još projekata</motion.div>
              <motion.h2 className="heading-xl" variants={fadeUp}>Sljedeći projekti</motion.h2>
            </motion.div>

            <motion.div className="grid grid-cols-1 md:grid-cols-2 gap-8" variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {others.map((p) => {
                const pImg = getMediaUrl(p.img)
                return (
                  <motion.div key={p.slug} variants={fadeUp}>
                    <Link href={`/projekti/${p.slug}`} className="group block">
                      <div className="relative overflow-hidden mb-5" style={{ borderRadius: '0.875rem', aspectRatio: '4/3' }}>
                        <Image
                          src={pImg || '/placeholder.jpg'}
                          alt={p.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(16,10,8,0.65) 0%, transparent 55%)' }} />
                        <div className="absolute bottom-0 left-0 right-0 p-5">
                          <div className="font-sans mb-1" style={{ fontSize: '0.6875rem', color: '#CDB9AF', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500 }}>
                            {typeof p.category === 'object' && p.category ? p.category.title : p.category} · {p.year}
                          </div>
                          <div className="font-sans" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>{p.area}</div>
                        </div>
                      </div>
                      <h3 className="font-display font-light mb-2 transition-colors duration-300 group-hover:text-[var(--brand-dark)]" style={{ fontSize: '1.375rem', letterSpacing: '-0.015em', lineHeight: 1.25, color: 'var(--text)' }}>
                        {p.title}
                      </h3>
                      <p className="font-sans font-light" style={{ fontSize: '0.9375rem', color: 'var(--text-muted)', lineHeight: 1.7 }}>{excerptFromLexical(p.description)}</p>
                    </Link>
                  </motion.div>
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
              Imate sličan projekt?
            </h2>
            <p className="font-sans font-light mt-2" style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Razgovarajmo — prve konzultacije su besplatne.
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
