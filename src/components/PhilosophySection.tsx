'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { ease, fadeUp, fadeUpFast, stagger } from '@/lib/animations'

export default function PhilosophySection() {
  const imageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'center center'],
  })
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(0% 50% 0% 50%)', 'inset(0% 0% 0% 0%)']
  )

  return (
    <section className="section" style={{ background: 'var(--bg-alt)' }}>
      <div className="container-zid">

        {/* Main split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Image side — reveal-up wipe from bottom */}
          <div className="relative" ref={imageRef}>
            {/* Rounded container clips the reveal animation cleanly */}
            <motion.div
              className="relative aspect-[4/5] rounded-3xl overflow-hidden"
              style={{ clipPath }}
            >
              <Image
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1000&q=80"
                alt="Minimalistički uređen interijer"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>

          {/* Text side — staggered fade-up */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="section-badge mb-6" variants={fadeUpFast}>
              Umjetnost & dom
            </motion.div>

            <motion.h2
              className="heading-xl mb-6 text-balance"
              variants={fadeUp}
            >
              Kvalitetno dizajniran dom
              <br />
              je{' '}
              <em>umjetničko djelo</em>
            </motion.h2>

            <motion.p className="body-lg mb-5 text-justify" style={{ lineHeight: 1.8 }} variants={fadeUp}>
              Lijepo uređen dom nije samo pitanje estetike — već i odraza onoga što nas
              definira kao osobu. Naša osobnost, duh i karakter su značajke koje bitno
              utječu na našu percepciju svijeta i okoline.
            </motion.p>

            <motion.p className="body-lg mb-8 text-justify" style={{ lineHeight: 1.8 }} variants={fadeUp}>
              Dopustite da prilagodimo prostor u kojem živite upravo u onom tonu u
              kojem se osjećate najvlastitije i najistinitije.
            </motion.p>

            {/* Values */}
            <motion.div className="grid grid-cols-2 gap-4 mb-10" variants={fadeUp}>
              {[
                'Čiste linije',
                'Pomno odabrana rasvjeta',
                'Prirodni elementi',
                'Personalizirani pristup',
              ].map((val) => (
                <div key={val} className="flex items-center gap-2.5">
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--brand-dark)', flexShrink: 0 }} />
                  <span className="font-sans" style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                    {val}
                  </span>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp}>
              <Link href="/o-nama" className="btn btn-primary">
                Saznajte više o nama
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Quote strip */}
        <motion.div
          className="mt-24 md:mt-32"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease }}
        >
          <div
            className="relative rounded-3xl overflow-hidden px-8 md:px-16 py-14 md:py-20 text-center"
            style={{ background: 'var(--bg-dark)' }}
          >
            <div
              className="absolute top-8 left-1/2 -translate-x-1/2 font-display text-white"
              style={{ fontSize: '8rem', lineHeight: 0.6, opacity: 0.04, fontStyle: 'italic', pointerEvents: 'none', userSelect: 'none' }}
              aria-hidden="true"
            >
              &ldquo;
            </div>

            <p
              className="relative z-10 font-display font-light text-white text-balance mx-auto"
              style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)', lineHeight: 1.4, letterSpacing: '-0.02em', maxWidth: '38ch' }}
            >
              Dom nije samo fizička lokacija. On je naše utočište u teškim vremenima —
              i mjesto <em style={{ color: '#CDB9AF' }}>radosti i veselja</em> koje dijelimo samo
              s onima koji su nam najbliskiji.
            </p>

            <div className="mt-6 flex items-center justify-center gap-3">
              <div style={{ width: 24, height: 1, background: 'var(--brand-dark)' }} />
              <span className="font-sans text-white/50" style={{ fontSize: '0.8125rem', letterSpacing: '0.08em' }}>
                Zorana, dizajnerica interijera
              </span>
              <div style={{ width: 24, height: 1, background: 'var(--brand-dark)' }} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
