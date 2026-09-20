'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'motion/react'
import type { ApproachHomeBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { fadeUp, fadeUpFast, stagger } from '@/lib/animations'

type Props = {
  content?: ApproachHomeBlock
  imageUrl?: string
  imageAlt?: string
}

export default function PhilosophySection({ content, imageUrl, imageAlt }: Props) {
  const imageRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'center center'],
  })
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ['inset(100% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'],
  )

  if (!content || !imageUrl) return null

  return (
    <section className="section" style={{ background: 'var(--bg-alt)' }}>
      <div className="container-zid">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-12 lg:gap-20 items-stretch">
          <div className="relative lg:h-full" ref={imageRef}>
            <motion.div
              className="relative aspect-[4/5] overflow-hidden rounded-3xl lg:aspect-auto lg:h-full"
              style={{ clipPath }}
            >
              <Image
                src={imageUrl}
                alt={imageAlt || content.eyebrow}
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 46vw"
              />
            </motion.div>
          </div>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="section-badge mb-6" variants={fadeUpFast}>
              {content.eyebrow}
            </motion.div>

            <motion.h2 className="heading-xl mb-7 text-balance" variants={fadeUp}>
              <span className="block">{content.heading}</span>
              <em className="block mt-1">{content.accentHeading}</em>
            </motion.h2>

            <motion.div
              className="body-lg mb-8 text-justify"
              style={{ lineHeight: 1.8 }}
              variants={fadeUp}
            >
              <LexicalContent content={content.description} className="services-richtext approach-richtext" />
            </motion.div>

            <motion.div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4 mb-10" variants={fadeUp}>
              {content.values.map((value) => (
                <div key={value.id || value.label} className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      background: 'var(--brand-dark)',
                      flexShrink: 0,
                    }}
                  />
                  <strong
                    className="font-sans"
                    style={{ fontSize: '0.875rem', color: 'var(--text)', fontWeight: 500 }}
                  >
                    {value.label}
                  </strong>
                </div>
              ))}
            </motion.div>

            <motion.div variants={fadeUp}>
              <Link href={content.cta.href} className="btn btn-primary">
                {content.cta.label}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
