'use client'

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, ArrowRight, Star } from 'lucide-react'
import type { TestimonialsHomeBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { fadeUp, fadeUpFast, stagger } from '@/lib/animations'

const quoteVariants = {
  enter: (direction: number) => ({ opacity: 0, y: direction * 20, filter: 'blur(3px)' }),
  center: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: (direction: number) => ({ opacity: 0, y: direction * -20, filter: 'blur(3px)' }),
}

function NavButton({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-label={label} className="testimonial-nav-button">
      {children}
    </button>
  )
}

export default function TestimonialsSection({ content }: { content?: TestimonialsHomeBlock }) {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [progress, setProgress] = useState(0)
  const animationFrame = useRef<number | null>(null)
  const testimonials = content?.testimonials ?? []
  const total = testimonials.length
  const autoplayMs = Math.max(2000, (content?.autoplaySeconds ?? 5) * 1000)

  const goTo = useCallback((index: number, nextDirection: number) => {
    setDirection(nextDirection)
    setCurrent(index)
  }, [])

  useEffect(() => {
    if (total < 2) return

    setProgress(0)
    let elapsed = 0
    let previousTime: number | null = null

    const tick = (now: number) => {
      if (previousTime !== null) elapsed += now - previousTime
      previousTime = now

      const nextProgress = Math.min(elapsed / autoplayMs, 1)
      setProgress(nextProgress)

      if (nextProgress < 1) {
        animationFrame.current = requestAnimationFrame(tick)
      } else {
        setDirection(1)
        setCurrent((active) => (active + 1) % total)
      }
    }

    animationFrame.current = requestAnimationFrame(tick)
    return () => {
      if (animationFrame.current !== null) cancelAnimationFrame(animationFrame.current)
    }
  }, [autoplayMs, current, total])

  if (!content || total === 0) return null

  const testimonial = testimonials[current % total]
  const rating = Math.round(Math.min(5, Math.max(1, testimonial.rating)))

  return (
    <section className="section" style={{ background: 'var(--bg-alt)' }}>
      <div className="container-zid">
        <motion.div
          className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] md:items-end lg:gap-16"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <motion.div className="section-badge mb-5" variants={fadeUpFast}>
              {content.eyebrow}
            </motion.div>
            <motion.h2 className="heading-xl max-w-2xl text-balance" variants={fadeUp}>
              {content.heading}
            </motion.h2>
          </div>
          <motion.div className="body-lg md:max-w-xl md:justify-self-end" variants={fadeUp}>
            <LexicalContent content={content.description} className="services-richtext" />
          </motion.div>
        </motion.div>

        <div className="testimonial-frame">
          <div className="testimonial-quote-mark" aria-hidden="true">&rdquo;</div>

          <AnimatePresence mode="wait">
            <motion.div
              key={`meta-${current}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
              className="relative z-10 mb-8"
            >
              <div className="font-sans font-medium" style={{ fontSize: '0.9375rem', color: 'var(--text)' }}>
                {testimonial.name}
              </div>
              {testimonial.location && <div className="mt-1 font-sans" style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                {testimonial.location}
              </div>}
              <div className="mt-3 flex gap-1" role="img" aria-label={`${rating} od 5 zvjezdica`}>
                {Array.from({ length: rating }, (_, index) => (
                  <Star key={index} size={13} fill="var(--brand-dark)" color="var(--brand-dark)" aria-hidden="true" />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 min-h-[5rem] md:min-h-[6rem]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.blockquote
                key={current}
                custom={direction}
                variants={quoteVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                className="testimonial-quote"
              >
                <LexicalContent content={testimonial.quote} className="testimonial-richtext" />
              </motion.blockquote>
            </AnimatePresence>
          </div>

          {total > 1 && (
            <div className="relative z-10 mt-6">
              <div className="mb-4 flex justify-end gap-2">
                <NavButton onClick={() => goTo((current - 1 + total) % total, -1)} label="Prethodna recenzija">
                  <ArrowLeft size={15} aria-hidden="true" />
                </NavButton>
                <NavButton onClick={() => goTo((current + 1) % total, 1)} label="Sljedeća recenzija">
                  <ArrowRight size={15} aria-hidden="true" />
                </NavButton>
              </div>
              <div className="h-px overflow-hidden rounded-full" style={{ background: 'var(--border)' }}>
                <div
                  className="h-full rounded-full"
                  style={{ width: `${progress * 100}%`, background: 'var(--brand-dark)' }}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
