'use client'

import { useEffect, useCallback, useRef, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'motion/react'
import { X, ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react'

interface Props {
  images: string[]
  alts?: string[]
  index: number | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
}

function IconBtn({
  onClick,
  label,
  children,
}: {
  onClick: (e: React.MouseEvent) => void
  label: string
  children: React.ReactNode
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="w-10 h-10 rounded-full flex items-center justify-center transition-colors hover:bg-white/20"
      style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}
    >
      {children}
    </button>
  )
}

export default function ImageLightbox({ images, alts, index, onClose, onPrev, onNext }: Props) {
  const [isFullscreen, setIsFullscreen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const handleClose = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen()
    onClose()
  }, [onClose])

  const toggleFullscreen = useCallback((e: React.MouseEvent) => {
    e.stopPropagation()
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen()
    } else {
      document.exitFullscreen()
    }
  }, [])

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', handler)
    return () => document.removeEventListener('fullscreenchange', handler)
  }, [])

  // Keyboard
  useEffect(() => {
    if (index === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [index, handleClose, onPrev, onNext])

  // Body scroll lock
  useEffect(() => {
    if (index === null) return
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [index])

  const isOpen = index !== null

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          role="dialog"
          aria-modal="true"
          aria-label="Pregled slike"
          className="fixed inset-0 z-[60] flex items-center justify-center"
          style={{ background: 'rgba(8,5,4,0.96)' }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
        >
          {/* Toolbar */}
          <div
            className="absolute top-4 right-4 z-10 flex items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <IconBtn onClick={toggleFullscreen} label={isFullscreen ? 'Izađi iz fullscreen' : 'Fullscreen'}>
              {isFullscreen ? <Minimize size={16} /> : <Maximize size={16} />}
            </IconBtn>
            <IconBtn onClick={(e) => { e.stopPropagation(); handleClose() }} label="Zatvori">
              <X size={16} />
            </IconBtn>
          </div>

          {/* Prev */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); onPrev() }}
              className="absolute left-4 md:left-6 z-10 w-11 h-11 rounded-full flex items-center justify-center transition-colors hover:bg-white/20"
              style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}
              aria-label="Prethodna"
            >
              <ChevronLeft size={22} />
            </button>
          )}

          {/* Image */}
          <motion.div
            key={index}
            className="relative w-full h-full mx-16 md:mx-24"
            style={{ maxWidth: '1400px', maxHeight: '90vh' }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[index!]}
              alt={alts?.[index!] ?? `Slika ${index! + 1}`}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </motion.div>

          {/* Counter */}
          {images.length > 1 && (
            <div
              className="absolute bottom-5 left-1/2 -translate-x-1/2 font-sans"
              style={{ fontSize: '0.8125rem', color: 'rgba(255,255,255,0.4)', letterSpacing: '0.06em' }}
            >
              {index! + 1} / {images.length}
            </div>
          )}

          {/* Next */}
          {images.length > 1 && (
            <button
              onClick={(e) => { e.stopPropagation(); onNext() }}
              className="absolute right-4 md:right-6 z-10 w-11 h-11 rounded-full flex items-center justify-center transition-colors hover:bg-white/20"
              style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}
              aria-label="Sljedeća"
            >
              <ChevronRight size={22} />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  )
}
