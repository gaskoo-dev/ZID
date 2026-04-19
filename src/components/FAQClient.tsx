'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import Link from 'next/link'
import { Plus, Minus } from 'lucide-react'
import { ease } from '@/lib/animations'
import type { Faq } from '../../payload-types'

type FaqGroup = NonNullable<Faq['faqGroups']>[number]

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease, delay: index * 0.07 }}
      style={{ borderBottom: '1px solid var(--border)' }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-start justify-between gap-6 py-6 text-left"
        style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        aria-expanded={open}
      >
        <span
          className="font-display font-light"
          style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.1875rem)',
            color: open ? 'var(--brand-dark)' : 'var(--text)',
            lineHeight: 1.4,
            transition: 'color 0.25s',
          }}
        >
          {q}
        </span>
        <span
          className="flex-shrink-0 flex items-center justify-center rounded-full mt-0.5"
          style={{
            width: 32,
            height: 32,
            background: open ? 'var(--brand-dark)' : 'var(--bg-alt)',
            color: open ? 'white' : 'var(--text-light)',
            transition: 'background 0.25s, color 0.25s',
          }}
        >
          {open ? <Minus size={14} strokeWidth={2} /> : <Plus size={14} strokeWidth={2} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="answer"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            style={{ overflow: 'hidden' }}
          >
            <p
              className="font-sans font-light pb-6 pr-12 text-justify"
              style={{
                fontSize: '0.9375rem',
                color: 'var(--text-muted)',
                lineHeight: 1.8,
                whiteSpace: 'pre-line',
              }}
            >
              {a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQClient({ faqGroups }: { faqGroups: FaqGroup[] }) {
  return (
    <>
      {/* Hero */}
      <section
        className="relative pt-36 pb-20 md:pt-44 md:pb-28"
        style={{ background: 'var(--bg-dark)' }}
      >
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
                style={{
                  fontSize: '0.6875rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color: '#CDB9AF',
                  background: 'rgba(182,157,144,0.12)',
                  border: '1px solid rgba(182,157,144,0.25)',
                  padding: '0.375rem 0.875rem',
                  borderRadius: '999px',
                }}
              >
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#CDB9AF', display: 'inline-block' }} />
                Česta pitanja
              </span>
            </motion.div>
            <motion.h1
              className="font-display font-light text-white mb-6"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.025em' }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease, delay: 0.1 }}
            >
              Često <em style={{ color: '#CDB9AF' }}>postavljana</em>{' '}
              pitanja
            </motion.h1>
            <motion.p
              className="font-sans font-light"
              style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Sve što trebate znati o suradnji, uslugama i procesu dizajna interijera.
            </motion.p>
          </div>
        </div>
      </section>

      {/* FAQ body */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">
          <div>
            {faqGroups.map((group, gi) => (
              <div key={group.id ?? group.category} className={gi > 0 ? 'mt-16' : ''}>
                <motion.div
                  className="section-badge mb-8"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease }}
                >
                  {group.category}
                </motion.div>

                <div style={{ borderTop: '1px solid var(--border)' }}>
                  {(group.items ?? []).map((item, ii) => (
                    <FAQItem
                      key={item.id ?? item.question}
                      q={item.question}
                      a={item.answer}
                      index={ii}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--bg-alt)' }}>
        <div className="container-zid flex flex-col md:flex-row items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            <h2
              className="font-display font-light"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', letterSpacing: '-0.02em', color: 'var(--text)' }}
            >
              Nije tu odgovor koji tražite?
            </h2>
            <p className="font-sans font-light mt-2" style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Pišite nam — odgovaramo u roku od jednog radnog dana.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
          >
            <Link href="/kontakt" className="btn btn-primary btn-lg flex-shrink-0" style={{ borderRadius: '0.625rem' }}>
              Kontaktiraj nas
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
