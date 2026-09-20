'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'motion/react'
import type { CtaHomeBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { ease, fadeUp, stagger } from '@/lib/animations'

type Props = {
  content?: CtaHomeBlock
  imageUrl?: string
  imageAlt?: string
}

export default function CTASection({ content, imageUrl, imageAlt }: Props) {
  if (!content || !imageUrl) return null

  return (
    <section className="section-sm cta-home-section">
      <div className="container-zid">
        <motion.div
          className="cta-home-card"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease }}
        >
          <Image
            src={imageUrl}
            alt={imageAlt || 'Interijer studija ZID'}
            fill
            className="object-cover"
            sizes="(max-width: 767px) calc(100vw - 2rem), (max-width: 1439px) calc(100vw - 4rem), 1280px"
          />
          <div className="cta-home-overlay" />

          <motion.div
            className="cta-home-content"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h3 className="cta-home-heading text-balance" variants={fadeUp}>
              <span>{content.heading}</span>
              <em>{content.accentHeading}</em>
            </motion.h3>

            <motion.div className="cta-home-description" variants={fadeUp}>
              <LexicalContent content={content.description} className="cta-home-richtext" />
            </motion.div>

            <motion.div className="flex flex-wrap gap-4" variants={fadeUp}>
              <Link href={content.primaryCTA.href} className="btn btn-lg btn-primary cta-home-primary">
                {content.primaryCTA.label}
              </Link>
              <Link href={content.secondaryCTA.href} className="btn btn-lg btn-ghost-dark cta-home-secondary">
                {content.secondaryCTA.label}
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
