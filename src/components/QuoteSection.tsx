'use client'

import { motion } from 'motion/react'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import LexicalContent from '@/components/LexicalContent'
import { ease } from '@/lib/animations'

type QuoteContent = {
  quoteContent: SerializedEditorState
  author: string
  role: string
}

type Props = {
  content?: QuoteContent
}

export default function QuoteSection({ content }: Props) {
  if (!content) return null

  return (
    <section
      aria-label={`Citat — ${content.author}`}
      className="pb-20 md:pb-28 lg:pb-32"
      style={{ background: 'var(--bg-alt)' }}
    >
      <div className="container-zid">
        <motion.figure
          className="relative overflow-hidden rounded-3xl px-8 py-14 text-center md:px-16 md:py-20"
          style={{ background: 'var(--bg-dark)' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 select-none font-display text-white"
            style={{ fontSize: '8rem', lineHeight: 0.6, opacity: 0.04, fontStyle: 'italic' }}
          >
            &ldquo;
          </span>

          <blockquote
            className="relative z-10 mx-auto text-balance font-display font-light text-white"
            style={{
              fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)',
              lineHeight: 1.4,
              letterSpacing: '-0.02em',
              maxWidth: '42ch',
            }}
          >
            <LexicalContent content={content.quoteContent} className="quote-richtext" />
          </blockquote>

          <figcaption className="mt-7 flex items-center justify-center gap-4">
            <span aria-hidden="true" className="hidden h-px w-6 sm:block" style={{ background: 'var(--brand-dark)' }} />
            <span className="flex flex-col items-center font-sans" style={{ lineHeight: 1.45 }}>
              <strong className="font-medium text-white" style={{ fontSize: '0.875rem' }}>
                {content.author}
              </strong>
              <span className="text-white/50" style={{ fontSize: '0.8125rem' }}>
                {content.role}
              </span>
            </span>
            <span aria-hidden="true" className="hidden h-px w-6 sm:block" style={{ background: 'var(--brand-dark)' }} />
          </figcaption>
        </motion.figure>
      </div>
    </section>
  )
}
