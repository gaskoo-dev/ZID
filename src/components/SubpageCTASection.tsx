'use client'

import Link from 'next/link'
import { motion } from 'motion/react'
import type { SubpageCtaBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { ease } from '@/lib/animations'

export default function SubpageCTASection({ content }: { content?: SubpageCtaBlock }) {
  if (!content) return null

  return (
    <section className="section-sm subpage-cta-section" style={{ background: 'var(--bg)' }}>
      <div className="container-zid subpage-cta-grid">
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
            {content.headingBefore} <em>{content.accentHeading}</em> {content.headingAfter}
          </h2>
          <div className="subpage-cta-description mt-2">
            <LexicalContent content={content.description} />
          </div>
        </motion.div>

        <motion.div
          className="subpage-cta-action"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.15 }}
        >
          <Link href={content.cta.href} className="btn btn-primary btn-lg flex-shrink-0" style={{ borderRadius: '0.625rem' }}>
            {content.cta.label}
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
