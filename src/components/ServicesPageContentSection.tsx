'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { useState } from 'react'
import type { ServicesPageContentBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { ease, fadeUp, fadeUpFast, stagger } from '@/lib/animations'

type Props = {
  content: ServicesPageContentBlock
  introImageUrl: string
  introImageAlt?: string
  approachImageUrl: string
  approachImageAlt?: string
  processImageUrl: string
  processImageAlt?: string
  processImages: Array<{ src: string; alt: string }>
}

export default function ServicesPageContentSection({
  content,
  introImageUrl,
  introImageAlt,
  approachImageUrl,
  approachImageAlt,
  processImageUrl,
  processImageAlt,
  processImages,
}: Props) {
  const [activeProcessStep, setActiveProcessStep] = useState(0)

  return (
    <>
      <section className="section services-page-intro">
        <div className="container-zid services-page-intro-grid">
          <motion.div
            className="services-page-image services-page-intro-image"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease }}
          >
            <Image src={introImageUrl} alt={introImageAlt || content.introHeading} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
          </motion.div>
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <motion.h2 className="heading-xl services-page-intro-heading" variants={fadeUp}>{content.introHeading}</motion.h2>
            <motion.div className="services-page-richtext" variants={fadeUp}>
              <LexicalContent content={content.introDescription} />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="section services-page-approach">
        <div className="container-zid services-page-approach-grid">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
            <motion.div className="section-badge mb-6" variants={fadeUpFast}>{content.approach.eyebrow}</motion.div>
            <motion.h2 className="heading-xl text-balance" variants={fadeUp}>{content.approach.heading}</motion.h2>
            <motion.div className="services-page-richtext services-page-approach-copy" variants={fadeUp}>
              <LexicalContent content={content.approach.description} />
            </motion.div>
          </motion.div>
          <motion.div
            className="services-page-image services-page-approach-image"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease }}
          >
            <Image src={approachImageUrl} alt={approachImageAlt || content.approach.heading} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 45vw" />
          </motion.div>
        </div>
      </section>

      <section className="section services-page-list-section">
        <div className="container-zid">
          {content.services.map((service, index) => (
            <motion.article
              className="services-page-service"
              key={service.id || `${service.number}-${service.title}`}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.75, ease }}
            >
              <div className="services-page-service-number">{service.number}</div>
              <div className="services-page-service-main">
                <h2 className="heading-lg services-page-service-title">{service.title}</h2>
                <p className="services-page-service-subtitle">{service.subtitle}</p>
                <div className="services-page-richtext">
                  <LexicalContent content={service.description} />
                </div>
                <div className="services-page-result">
                  <LexicalContent content={service.result} />
                </div>
              </div>
              <div className="services-page-includes">
                <div className="services-page-includes-label">{service.includesTitle}</div>
                {service.includesContent && (
                  <LexicalContent content={service.includesContent} className="services-page-includes-content" />
                )}
              </div>
              <span className="sr-only">Usluga {index + 1}</span>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="section services-page-process">
        <div className="container-zid services-page-process-grid">
          <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
            <motion.div className="section-badge mb-6" variants={fadeUpFast}>{content.process.eyebrow}</motion.div>
            <motion.h2 className="heading-xl services-page-process-heading" variants={fadeUp}>{content.process.heading}</motion.h2>
          </motion.div>
          <motion.div
            className="services-page-process-panel"
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.85, ease }}
          >
            <ol className="services-page-process-accordion">
              {content.process.steps.map((step, index) => {
                const stepImage = processImages[index] || {
                  src: processImageUrl,
                  alt: processImageAlt || content.process.heading,
                }
                const isActive = activeProcessStep === index

                return (
                  <li
                    className={`services-page-process-card${isActive ? ' is-active' : ''}`}
                    key={step.id || `${step.number}-${step.title}`}
                  >
                    <button
                      type="button"
                      aria-pressed={isActive}
                      aria-label={`${step.number} — ${step.title}`}
                      onClick={() => setActiveProcessStep(index)}
                      onFocus={() => setActiveProcessStep(index)}
                      onMouseEnter={() => setActiveProcessStep(index)}
                    >
                      <Image
                        src={stepImage.src}
                        alt={stepImage.alt}
                        fill
                        className="object-cover services-page-process-card-image"
                        sizes={isActive ? '(max-width: 1024px) 100vw, 42vw' : '(max-width: 1024px) 100vw, 12vw'}
                      />
                      <span className="services-page-process-card-overlay" aria-hidden="true" />
                      <span className="services-page-process-card-content">
                        <span className="services-page-process-card-number">{step.number}</span>
                        <span className="services-page-process-card-copy">
                          <strong>{step.title}</strong>
                          <span>{step.description}</span>
                        </span>
                      </span>
                    </button>
                  </li>
                )
              })}
            </ol>
          </motion.div>
        </div>
      </section>
    </>
  )
}
