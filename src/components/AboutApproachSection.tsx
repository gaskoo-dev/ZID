'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import type { AboutApproachBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { ease, fadeUp, fadeUpFast, stagger } from '@/lib/animations'

type Props = {
  content: AboutApproachBlock
  introImageUrl: string
  introImageAlt?: string
  philosophyImageUrl: string
  philosophyImageAlt?: string
  processImageUrl: string
  processImageAlt?: string
}

function EditorialImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return (
    <motion.div
      className={`about-approach-image ${className}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.9, ease }}
    >
      <Image src={src} alt={alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
    </motion.div>
  )
}

function TextPanel({ eyebrow, heading, description }: { eyebrow: string; heading: string; description: AboutApproachBlock['introDescription'] }) {
  return (
    <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
      <motion.div className="section-badge mb-6" variants={fadeUpFast}>{eyebrow}</motion.div>
      <motion.h3 className="heading-xl about-approach-row-heading" variants={fadeUp}>{heading}</motion.h3>
      <motion.div className="about-approach-richtext" variants={fadeUp}>
        <LexicalContent content={description} />
      </motion.div>
    </motion.div>
  )
}

export default function AboutApproachSection(props: Props) {
  const { content } = props

  return (
    <section className="section about-approach-section">
      <div className="container-zid">
        <div className="about-approach-lead">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <motion.div className="section-badge mb-6" variants={fadeUpFast}>{content.eyebrow}</motion.div>
            <motion.h2 className="heading-xl about-approach-lead-heading" variants={fadeUp}>{content.heading}</motion.h2>
          </motion.div>

          <motion.div
            className="about-approach-subtitle"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease, delay: 0.08 }}
          >
            <LexicalContent content={content.subtitle} />
          </motion.div>
        </div>

        <div className="about-approach-row about-approach-intro-row">
          <EditorialImage src={props.introImageUrl} alt={props.introImageAlt || content.heading} />
          <TextPanel
            eyebrow={content.introEyebrow}
            heading={content.introHeading}
            description={content.introDescription}
          />
        </div>

        <div className="about-approach-row about-approach-row-reverse">
          <TextPanel eyebrow={content.philosophy.eyebrow} heading={content.philosophy.heading} description={content.philosophy.description} />
          <EditorialImage src={props.philosophyImageUrl} alt={props.philosophyImageAlt || content.philosophy.heading} />
        </div>

        <div className="about-approach-row">
          <EditorialImage src={props.processImageUrl} alt={props.processImageAlt || content.process.heading} />
          <TextPanel eyebrow={content.process.eyebrow} heading={content.process.heading} description={content.process.description} />
        </div>
      </div>
    </section>
  )
}
