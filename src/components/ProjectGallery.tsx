'use client'

import { useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'motion/react'
import { Play, Expand, X, Maximize, Minimize } from 'lucide-react'
import { ease, revealUp } from '@/lib/animations'
import ImageLightbox from '@/components/ImageLightbox'
import { useRef, useEffect, useCallback } from 'react'

interface VideoItem {
  src: string
  thumbnail: string | null
}

interface Props {
  images: string[]
  videos: VideoItem[]
  projectTitle: string
}

function autoplayUrl(src: string) {
  const sep = src.includes('?') ? '&' : '?'
  return `${src}${sep}autoplay=1`
}

export default function ProjectGallery({ images, videos, projectTitle }: Props) {
  const [imageIndex, setImageIndex] = useState<number | null>(null)
  const [videoIndex, setVideoIndex] = useState<number | null>(null)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const videoModalRef = useRef<HTMLDivElement>(null)

  const closeVideo = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen()
    setVideoIndex(null)
  }, [])

  const toggleFullscreen = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    if (!document.fullscreenElement) {
      videoModalRef.current?.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }, [])

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', handler)
    return () => document.removeEventListener('fullscreenchange', handler)
  }, [])

  useEffect(() => {
    if (videoIndex === null) return
    document.body.style.overflow = 'hidden'
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') closeVideo() }
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handler)
    }
  }, [videoIndex, closeVideo])

  if (images.length === 0 && videos.length === 0) return null

  return (
    <>
      {/* ── Videos ───────────────────────────────────────────── */}
      {videos.length > 0 && (
        <section className="pb-24 md:pb-32" style={{ background: 'var(--bg)' }}>
          <div className="container-zid">
            <motion.div
              className="section-badge mb-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
            >
              Video
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              {videos.map((video, i) => (
                <motion.button
                  key={i}
                  onClick={() => setVideoIndex(i)}
                  className="relative overflow-hidden group cursor-pointer text-left"
                  style={{ borderRadius: '0.875rem', aspectRatio: '16/9', display: 'block', width: '100%' }}
                  variants={revealUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: (i % 2) * 0.12 }}
                  aria-label={`Reproduciraj video ${i + 1}`}
                >
                  {video.thumbnail ? (
                    <Image
                      src={video.thumbnail}
                      alt={`${projectTitle} — video ${i + 1}`}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  ) : (
                    <>
                      <Image
                        src="/media/overlay-video.png"
                        alt="Video"
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute inset-0" style={{ backdropFilter: 'blur(4px)', background: 'rgba(16,10,8,0.2)' }} />
                    </>
                  )}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                      style={{ background: 'rgba(255,255,255,0.92)', boxShadow: '0 4px 24px rgba(0,0,0,0.3)' }}
                    >
                      <Play size={22} fill="var(--brand-dark)" color="var(--brand-dark)" style={{ marginLeft: 3 }} />
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Images ───────────────────────────────────────────── */}
      {images.length > 0 && (
        <section className="pb-24 md:pb-32" style={{ background: 'var(--bg)' }}>
          <div className="container-zid">
            <motion.div
              className="section-badge mb-10"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease }}
            >
              Galerija projekta
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
              {images.map((src, i) => (
                <motion.button
                  key={i}
                  onClick={() => setImageIndex(i)}
                  className="relative overflow-hidden group cursor-zoom-in"
                  style={{
                    borderRadius: '0.875rem',
                    aspectRatio: i === 0 ? '16/10' : i === 3 ? '16/10' : '4/5',
                    gridColumn: i === 0 ? 'span 2' : undefined,
                    display: 'block',
                    width: '100%',
                  }}
                  variants={revealUp}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ delay: (i % 2) * 0.12 }}
                  aria-label={`Otvori sliku ${i + 1}`}
                >
                  <Image
                    src={src}
                    alt={`${projectTitle} — slika ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes={i === 0 ? '100vw' : '(max-width: 768px) 100vw, 50vw'}
                    loading={i === 0 ? 'eager' : 'lazy'}
                  />
                  <div
                    className="absolute inset-0 flex items-end justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ background: 'linear-gradient(to top left, rgba(16,10,8,0.4) 0%, transparent 60%)' }}
                  >
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(4px)' }}
                    >
                      <Expand size={14} color="white" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Image lightbox ───────────────────────────────────── */}
      <ImageLightbox
        images={images}
        alts={images.map((_, i) => `${projectTitle} — slika ${i + 1}`)}
        index={imageIndex}
        onClose={() => setImageIndex(null)}
        onPrev={() => setImageIndex((i) => i !== null ? (i - 1 + images.length) % images.length : null)}
        onNext={() => setImageIndex((i) => i !== null ? (i + 1) % images.length : null)}
      />

      {/* ── Video modal ──────────────────────────────────────── */}
      <AnimatePresence>
        {videoIndex !== null && (
          <motion.div
            ref={videoModalRef}
            className="fixed inset-0 z-[60] flex items-center justify-center"
            style={{ background: 'rgba(8,5,4,0.96)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeVideo}
          >
            <div
              className="absolute top-4 right-4 z-10 flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={toggleFullscreen}
                aria-label={isFullscreen ? 'Izađi iz fullscreen' : 'Fullscreen'}
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-white/20"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}
              >
                {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); closeVideo() }}
                aria-label="Zatvori"
                className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-white/20"
                style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}
              >
                <X size={16} />
              </button>
            </div>

            <motion.div
              className="relative w-full mx-4 md:mx-12"
              style={{ maxWidth: '960px', aspectRatio: '16/9' }}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={autoplayUrl(videos[videoIndex].src)}
                title={`${projectTitle} — video ${videoIndex + 1}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 w-full h-full"
                style={{ border: 'none', borderRadius: '0.75rem' }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
