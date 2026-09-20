'use client'
import React, { useState } from 'react'
import { motion } from 'motion/react'
import Image from 'next/image'
import { ZoomIn } from 'lucide-react'
import { ease } from '@/lib/animations'
import ImageLightbox from '@/components/ImageLightbox'

const GALLERY_PAGE_SIZE = 9

export type Photo = {
  src: string
  alt: string
  category: string
}

export default function GalerijaClient({
  photos = [],
  categories = []
}: {
  photos?: Photo[]
  categories?: string[]
}) {
  const [active, setActive] = useState('Sve')
  const [visibleCount, setVisibleCount] = useState(GALLERY_PAGE_SIZE)
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null)

  const filtered = active === 'Sve' ? photos : photos.filter((p) => p.category === active)
  const visiblePhotos = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + GALLERY_PAGE_SIZE)
  }

  return (
    <>
      <div style={{ background: 'var(--bg)', borderBottom: '1px solid var(--border)' }}>
        <div className="container-zid py-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button key={cat} onClick={() => { setActive(cat); setVisibleCount(GALLERY_PAGE_SIZE); }} aria-pressed={active === cat} className="font-sans font-medium transition-all duration-200" style={{ padding: '0.375rem 1rem', borderRadius: '999px', fontSize: '0.875rem', background: active === cat ? 'var(--text)' : 'transparent', color: active === cat ? 'white' : 'var(--text-muted)', border: `1.5px solid ${active === cat ? 'var(--text)' : 'var(--border)'}`, cursor: 'pointer' }}>
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {visiblePhotos.map(({ src, alt, category }, i) => (
              <motion.div key={src} className="gallery-item aspect-square" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, ease, delay: (i % 3) * 0.1 }} onClick={() => setLightboxIndex(i)}>
                <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />
                <div className="gallery-item-overlay">
                  <div className="flex items-end justify-between w-full">
                    <div>
                      <div className="font-sans text-white/60" style={{ fontSize: '0.6875rem', letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 4 }}>{category}</div>
                      <div className="font-display font-light text-white" style={{ fontSize: '1rem' }}>{alt}</div>
                    </div>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', backdropFilter: 'blur(4px)' }}>
                      <ZoomIn size={14} />
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {hasMore && (
            <div className="mt-16 flex justify-center">
              <button
                onClick={handleLoadMore}
                className="btn btn-outline btn-lg"
                style={{ borderRadius: '0.625rem', minWidth: 200 }}
              >
                Učitaj više
              </button>
            </div>
          )}
        </div>
      </section>

      <ImageLightbox
        images={visiblePhotos.map((p) => p.src)}
        alts={visiblePhotos.map((p) => p.alt)}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onPrev={() => setLightboxIndex((i) => i !== null ? (i - 1 + visiblePhotos.length) % visiblePhotos.length : null)}
        onNext={() => setLightboxIndex((i) => i !== null ? (i + 1) % visiblePhotos.length : null)}
      />
    </>
  )
}
