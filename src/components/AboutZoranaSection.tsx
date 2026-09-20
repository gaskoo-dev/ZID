'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import type { AboutZoranaBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { ease, fadeUp, fadeUpFast, stagger } from '@/lib/animations'

type Props = {
  content: AboutZoranaBlock
  imageUrl: string
  imageAlt?: string
}

export default function AboutZoranaSection({ content, imageUrl, imageAlt }: Props) {
  return (
    <section className="section about-zorana-section">
      <div className="container-zid">
        <div className="about-zorana-grid">
          <motion.div
            className="about-zorana-image"
            initial={{ opacity: 0, x: -32 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.18 }}
            transition={{ duration: 0.9, ease }}
          >
            <Image
              src={imageUrl}
              alt={imageAlt || content.heading}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 46vw"
            />
          </motion.div>

          <motion.div
            className="about-zorana-content"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.18 }}
          >
            <motion.div className="section-badge mb-6" variants={fadeUpFast}>
              {content.eyebrow}
            </motion.div>
            <motion.h2 className="heading-xl about-zorana-heading" variants={fadeUp}>
              {content.heading}
            </motion.h2>
            <motion.div className="about-zorana-richtext" variants={fadeUp}>
              <LexicalContent content={content.description} />
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
