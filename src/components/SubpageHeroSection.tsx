'use client'

import { motion } from 'motion/react'
import type { SubpageHeroBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { ease } from '@/lib/animations'

export default function SubpageHeroSection({ content }: { content: SubpageHeroBlock }) {
  return (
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
              <span
                aria-hidden="true"
                style={{ width: 4, height: 4, borderRadius: '50%', background: '#CDB9AF', display: 'inline-block' }}
              />
              {content.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            className="font-display font-light text-white mb-6"
            style={{ fontSize: 'clamp(2.75rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.025em' }}
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, ease, delay: 0.1 }}
          >
            {content.heading}{' '}
            <em style={{ color: '#CDB9AF' }}>{content.accentHeading}</em>
          </motion.h1>

          <motion.div
            className="subpage-hero-richtext font-sans font-light"
            style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <LexicalContent content={content.description} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
