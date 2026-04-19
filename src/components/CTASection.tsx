'use client'

import { motion } from 'motion/react'
import Link from 'next/link'
import Image from 'next/image'
import { ease, fadeUp, fadeUpFast, stagger } from '@/lib/animations'
import { badgeStyle, badgeDotStyle } from '@/lib/styleConstants'

export default function CTASection() {
  return (
    <section className="section-sm" style={{ background: 'var(--bg-alt)' }}>
      <div className="container-zid">
        <motion.div
          className="relative rounded-3xl overflow-hidden"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease }}
        >
          {/* Background image */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1615529162924-f8605388461d?auto=format&fit=crop&w=2000&q=80"
              alt="Luksuzna spavaća soba — ZID Interijeri"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
            />
            <div
              className="absolute inset-0"
              style={{ background: 'linear-gradient(105deg, rgba(16,10,8,0.88) 0%, rgba(16,10,8,0.55) 50%, rgba(16,10,8,0.35) 100%)' }}
            />
          </div>

          {/* Content — staggered fade-up */}
          <motion.div
            className="relative z-10 px-8 md:px-16 py-16 md:py-20 lg:py-24 max-w-2xl"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeUpFast}>
              <span
                className="inline-flex items-center gap-2 mb-6 font-sans tracking-widest uppercase"
                style={badgeStyle}
              >
                <span style={badgeDotStyle} />
                Besplatne konzultacije
              </span>
            </motion.div>

            <motion.h2
              className="font-display font-light text-white mb-5 text-balance"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 3.5rem)', lineHeight: 1.15, letterSpacing: '-0.02em' }}
              variants={fadeUp}
            >
              Dizajnirajte svoj dom iz{' '}
              <em style={{ color: 'var(--brand-light)' }}>snova</em>
            </motion.h2>

            <motion.p
              className="font-sans font-light leading-relaxed mb-10"
              style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.65)', maxWidth: '38ch' }}
              variants={fadeUp}
            >
              Javite nam se za besplatne konzultacije kako bismo zajedno pronašli
              optimalno rješenje za vaš prostor.
            </motion.p>

            <motion.div className="flex flex-wrap gap-4" variants={fadeUp}>
              <Link
                href="/kontakt"
                className="btn btn-lg"
                style={{
                  background: 'var(--cta)',
                  color: 'white',
                  borderRadius: '0.625rem',
                  fontWeight: 500,
                  fontSize: '0.9375rem',
                  boxShadow: '0 4px 20px rgba(96,74,65,0.3)',
                }}
              >
                Kontaktiraj nas
              </Link>
              <Link
                href="/projekti"
                className="btn btn-lg btn-ghost-dark"
                style={{ borderRadius: '0.625rem', fontWeight: 400, fontSize: '0.9375rem' }}
              >
                Projekti
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
