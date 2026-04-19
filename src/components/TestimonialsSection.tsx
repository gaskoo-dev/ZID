'use client'

import { useState, useEffect, useCallback, useRef, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Star, ArrowLeft, ArrowRight } from 'lucide-react'
import { fadeUp, fadeUpFast, stagger } from '@/lib/animations'

const AUTOPLAY_MS = 5000

const BASE = [
  {
    name: 'Marina Jabuka',
    text: 'Zorana je perfekcionist. Osoba koja je svojim okom za detalje uspjela naš stan dovesti do savršenstva te nadmašila sve prvopostojeće vizije i ideje.',
    location: 'Split',
  },
  {
    name: 'Katarina Topić',
    text: 'Zorana je preuređenje našeg stana odradila brzo i profesionalno, te nam ostavila savršeno udobnu zonu komfora i sigurnosti. Za svaku pohvalu i preporuku!',
    location: 'Split',
  },
  {
    name: 'Marina Perica',
    text: 'Zorana izvrsno sagledava prostor. Njena vizualizacija i "nit" koja se provlači kroz detalje rezultirali su skladnom i povezanom cjelinom. Pedantno je bilježila sve moje zahtjeve i realizirala ih.',
    location: 'Dalmacija',
  },
  {
    name: 'Tena Crnjac',
    text: 'Izvrsna suradnja. Brzi i jednostavni dogovori. Sve želje se približe slikom i postanu realnost. Preporučujem svima!',
    location: 'Split',
  },
]

const N = BASE.length

const quoteVariants = {
  enter: (dir: number) => ({ opacity: 0, y: dir * 20, filter: 'blur(3px)' }),
  center: { opacity: 1, y: 0, filter: 'blur(0px)' },
  exit: (dir: number) => ({ opacity: 0, y: dir * -20, filter: 'blur(3px)' }),
}

function NavBtn({ onClick, label, children }: { onClick: () => void; label: string; children: ReactNode }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      aria-label={label}
      style={{
        width: 44,
        height: 44,
        borderRadius: '50%',
        border: `1px solid ${hovered ? 'var(--brand-dark)' : 'var(--border)'}`,
        background: hovered ? 'var(--brand-dark)' : 'transparent',
        color: hovered ? 'white' : 'var(--text)',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'border-color 0.2s ease, background 0.2s ease, color 0.2s ease',
        flexShrink: 0,
      }}
    >
      {children}
    </button>
  )
}

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)
  const [progress, setProgress] = useState(0)
  const rafRef = useRef<number | null>(null)

  const goTo = useCallback((idx: number, dir: number) => {
    setDirection(dir)
    setCurrent(idx)
  }, [])

  // Animated progress bar + autoplay — pauses on hover
  useEffect(() => {
    setProgress(0)
    let elapsed = 0
    let lastTime: number | null = null

    const tick = (now: number) => {
      if (lastTime !== null) elapsed += now - lastTime
      lastTime = now

      const p = Math.min(elapsed / AUTOPLAY_MS, 1)
      setProgress(p)

      if (p < 1) {
        rafRef.current = requestAnimationFrame(tick)
      } else {
        setDirection(1)
        setCurrent(c => (c + 1) % N)
      }
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current)
    }
  }, [current])

  const t = BASE[current]

  return (
    <section
      className="section"
      style={{ background: 'var(--bg-alt)' }}
    >
      <div className="container-zid">

        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <motion.div className="section-badge mb-5" variants={fadeUpFast}>
              Što kažu drugi
            </motion.div>
            <motion.h2 className="heading-xl text-balance" variants={fadeUp}>
              Naši klijenti
              <br />
              <em>o nama</em>
            </motion.h2>
          </div>
          <motion.p className="body-lg max-w-md text-justify" variants={fadeUp}>
            Iskustva klijenata koji su nam povjerili uređenje svog prostora. Svaki projekt gradimo s pažnjom i okom za detalj.
          </motion.p>
        </motion.div>

        {/* Testimonial block */}
        <div style={{ borderTop: '1px solid var(--border)' }}>

          {/* ── Quote ────────────────────────────────────────────── */}
          <div className="py-14 relative">

            {/* Watermark quote mark */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '1.75rem',
                right: '3rem',
                fontFamily: '"Georgia", "Times New Roman", serif',
                fontSize: 'clamp(6rem, 14vw, 10rem)',
                lineHeight: 0.85,
                color: 'var(--brand-dark)',
                opacity: 0.06,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              &rdquo;
            </div>

            {/* Animated author + stars */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`meta-${current}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                style={{ marginBottom: '2rem' }}
              >
                <div
                  className="font-sans font-medium"
                  style={{ fontSize: '0.9375rem', color: 'var(--text)', marginBottom: '0.2rem' }}
                >
                  {t.name}
                </div>
                <div
                  className="font-sans"
                  style={{ fontSize: '0.8125rem', color: 'var(--text-muted)', marginBottom: '0.875rem' }}
                >
                  {t.location}
                </div>
                <div className="flex gap-1" role="img" aria-label="5 od 5 zvjezdica">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={13} fill="var(--brand-dark)" color="var(--brand-dark)" aria-hidden="true" />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Quote text */}
            <div style={{ minHeight: 'clamp(110px, 14vw, 170px)' }}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.blockquote
                  key={current}
                  custom={direction}
                  variants={quoteVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
                  style={{
                    margin: 0,
                    fontFamily: 'var(--font-display, Georgia, "Times New Roman", serif)',
                    fontSize: 'clamp(1.125rem, 2.1vw, 1.5rem)',
                    fontWeight: 300,
                    lineHeight: 1.72,
                    letterSpacing: '-0.01em',
                    color: 'var(--text)',
                  }}
                >
                  {t.text}
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* Arrows + progress bar */}
            <div style={{ marginTop: '3rem' }}>
              <div className="flex justify-end gap-2 mb-4">
                <NavBtn onClick={() => goTo((current - 1 + N) % N, -1)} label="Prethodna recenzija">
                  <ArrowLeft size={15} />
                </NavBtn>
                <NavBtn onClick={() => goTo((current + 1) % N, 1)} label="Sljedeća recenzija">
                  <ArrowRight size={15} />
                </NavBtn>
              </div>
              <div
                style={{
                  height: 1,
                  background: 'var(--border)',
                  overflow: 'hidden',
                  borderRadius: 999,
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${progress * 100}%`,
                    background: 'var(--brand-dark)',
                    borderRadius: 999,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
