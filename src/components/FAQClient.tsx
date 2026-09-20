'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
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

    </>
  )
}
