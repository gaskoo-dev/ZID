'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import type { ProjectsHomeBlock } from '../../payload-types'
import LexicalContent from '@/components/LexicalContent'
import { ease, fadeUp, fadeIn, stagger } from '@/lib/animations'

export interface ProjectCard {
  title: string
  slug: string
  category: string
  year: string
  img: string
}

type Props = {
  projects: ProjectCard[]
  content?: ProjectsHomeBlock
}

export default function ProjectsSection({ projects, content }: Props) {
  if (!content) return null
  const ctaLabel = content.cta.label.replace(/\s*→\s*$/, '')

  return (
    <section className="section" style={{ background: 'var(--bg)' }}>
      <div className="container-zid">

        {/* Header */}
        <motion.div
          className="mb-16 grid grid-cols-1 gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(18rem,0.9fr)] md:items-end lg:gap-16"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <motion.div className="section-badge mb-5" variants={fadeUp}>
              {content.eyebrow}
            </motion.div>
            <motion.h2 className="heading-xl" variants={fadeUp}>
              {content.heading}
            </motion.h2>
          </div>
          <motion.div className="flex w-full flex-col md:max-w-xl md:justify-self-end" variants={fadeIn}>
            <LexicalContent
              content={content.description}
              className="services-richtext mb-6"
            />
            <Link href={content.cta.href} className="projects-cta self-end">
              <span>{ctaLabel}</span>
              <ArrowRight
                className="projects-cta-arrow"
                aria-hidden="true"
                size={18}
                strokeWidth={1.5}
              />
            </Link>
          </motion.div>
        </motion.div>

        {/* Project grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {projects.map(({ title, slug, category, year, img }) => (
            <motion.div
              key={slug}
              className="gallery-item"
              variants={fadeUp}
              whileHover={{
                y: -8,
                boxShadow: '0 24px 56px -8px rgba(16,10,8,0.22)',
                transition: { duration: 0.35, ease },
              }}
            >
              <Link href={`/projekti/${slug}`} className="block">
                <div className="aspect-[4/5] relative">
                  <Image
                    src={img}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background: 'linear-gradient(to top, rgba(16,10,8,0.75) 0%, rgba(16,10,8,0.05) 55%, transparent 100%)',
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div
                      className="font-sans mb-2"
                      style={{ fontSize: '0.6875rem', color: '#CDB9AF', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 500 }}
                    >
                      {category} · {year}
                    </div>
                    <h3
                      className="font-display font-light text-white"
                      style={{ fontSize: '1.25rem', letterSpacing: '-0.01em' }}
                    >
                      {title}
                    </h3>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
