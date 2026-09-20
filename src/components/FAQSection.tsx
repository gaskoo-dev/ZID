'use client'

import { useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'motion/react'
import { Minus, Plus } from 'lucide-react'
import type { FaqHomeBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { ease, fadeUp, fadeUpFast, stagger } from '@/lib/animations'

export default function FAQSection({ content }: { content?: FaqHomeBlock }) {
  const [open, setOpen] = useState<number | null>(null)

  if (!content || content.items.length === 0) return null

  return (
    <section className="section faq-home-section">
      <div className="container-zid">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-20">
          <motion.div
            className="lg:col-span-5"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="section-badge mb-5" variants={fadeUpFast}>
              {content.eyebrow}
            </motion.div>
            <motion.h2 className="heading-xl mb-7 max-w-xl text-balance" variants={fadeUp}>
              {content.heading}
            </motion.h2>
            <motion.div className="body-md mb-8 max-w-lg" variants={fadeUp}>
              <LexicalContent content={content.description} className="services-richtext" />
            </motion.div>
            <motion.div variants={fadeUp}>
              <Link href={content.cta.href} className="faq-contact-link">
                {content.cta.label}
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12, ease }}
          >
            {content.items.map((item, index) => {
              const isOpen = open === index
              const panelId = `faq-home-panel-${index}`
              const triggerId = `faq-home-trigger-${index}`

              return (
                <div key={item.id ?? item.question} className="faq-item">
                  <button
                    id={triggerId}
                    type="button"
                    className="faq-trigger"
                    onClick={() => setOpen(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                  >
                    <span className="pr-4">{item.question}</span>
                    <span className={`faq-toggle${isOpen ? ' is-open' : ''}`} aria-hidden="true">
                      {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="faq-content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease }}
                      >
                        <LexicalContent content={item.answer} className="faq-richtext" />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
