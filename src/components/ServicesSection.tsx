'use client'

import { Layers, Lightbulb, Package } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion } from 'motion/react'
import type { ServicesHomeBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { ease, fadeUp, fadeUpFast, stagger } from '@/lib/animations'

type ServiceIcon = ServicesHomeBlock['services'][number]['icon']

const serviceIcons: Record<ServiceIcon, LucideIcon> = {
  layers: Layers,
  lightbulb: Lightbulb,
  package: Package,
}

export default function ServicesSection({ content }: { content?: ServicesHomeBlock }) {
  if (!content) return null

  return (
    <section id="sadrzaj" className="section" style={{ background: 'var(--bg)' }}>
      <div className="container-zid">
        <motion.div
          className="mb-16"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="section-badge mb-5" variants={fadeUpFast}>
            {content.eyebrow}
          </motion.div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(17rem,0.8fr)] lg:items-start lg:gap-12">
            <motion.h2 className="heading-xl services-heading min-w-0 break-words text-balance" variants={fadeUp}>
              <span className="block">{content.heading}</span>
              <em className="block">{content.accentHeading}</em>
            </motion.h2>

            <motion.div className="body-lg min-w-0 w-full max-w-[32rem] break-words text-justify lg:max-w-[20rem] lg:justify-self-end lg:pt-1" variants={fadeUp}>
              <LexicalContent content={content.introDescription} className="services-richtext" />
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {content.services.map((service) => {
            const Icon = serviceIcons[service.icon] ?? Layers

            return (
              <motion.div
                key={service.id || service.title}
                className="card p-8 group flex h-full flex-col"
                variants={fadeUp}
                whileHover={{
                  y: -8,
                  boxShadow: '0 24px 48px -6px rgba(78, 61, 54, 0.18)',
                  transition: { duration: 0.35, ease },
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-[transform] duration-300 group-hover:scale-110"
                  style={{ background: 'var(--bg-alt)', color: 'var(--brand-dark)' }}
                >
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                </div>

                <h3 className="heading-md mb-3" style={{ color: 'var(--text)' }}>
                  {service.title}
                </h3>
                <div className="body-md" style={{ lineHeight: 1.7 }}>
                  <LexicalContent content={service.description} className="services-richtext" />
                </div>

                <div
                  className="font-sans mt-auto pt-6"
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--brand-dark)',
                    letterSpacing: '0.08em',
                    fontWeight: 500,
                  }}
                >
                  {service.detail}
                </div>
              </motion.div>
            )
          })}
        </motion.div>

        {content.bottomNote && (
          <motion.div
            className="mt-12 text-center font-sans"
            style={{ fontSize: '0.9375rem', color: 'var(--text-muted)' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.85, delay: 0.4 }}
          >
            <LexicalContent content={content.bottomNote} className="services-richtext" />
          </motion.div>
        )}
      </div>
    </section>
  )
}
