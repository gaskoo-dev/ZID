'use client'

import { motion } from 'motion/react'
import { Layers, Lightbulb, Package } from 'lucide-react'
import { ease, fadeUp, fadeUpFast, stagger } from '@/lib/animations'

const services = [
  {
    icon: Layers,
    title: 'Dizajn prostora',
    desc: 'Stvaramo koncepte koji odražavaju vašu osobnost — od maketa i vizualizacija do gotovog tlocrta. Svaki projekt je jedinstven.',
    detail: 'Tlocrisi · Vizualizacije · Koncepti',
  },
  {
    icon: Lightbulb,
    title: 'Rasvjeta & atmosfera',
    desc: 'Posebnu pažnju pridajemo rasvjeti kao ključnom elementu atmosfere. Pravo svjetlo čini dom toplim i pozivajućim.',
    detail: 'Ambijentalna · Funkcionalna · Dekorativna',
  },
  {
    icon: Package,
    title: 'Nabava & realizacija',
    desc: 'Nudimo usluge nabavke svih potrebnih elemenata za uređenje. Koordiniramo s izvođačima kako bi vaša vizija bila ispravno implementirana.',
    detail: 'Namještaj · Detalji · Koordinacija',
  },
]

export default function ServicesSection() {
  return (
    <section id="sadrzaj" className="section" style={{ background: 'var(--bg)' }}>
      <div className="container-zid">

        {/* Section header — staggered */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div>
            <motion.div className="section-badge mb-5" variants={fadeUpFast}>
              Što nudimo
            </motion.div>
            <motion.h2 className="heading-xl text-balance" variants={fadeUp}>
              Usluge dizajna
              <br />
              <em>prilagođene vama</em>
            </motion.h2>
          </div>
          <motion.p className="body-lg max-w-md text-justify" variants={fadeUp}>
            Svakom projektu pristupamo individualno. Vaša vizija i potrebe su naš
            glavni fokus — pretočit ćemo ih u prostor u kojem ćete se osjećati kao kod kuće.
          </motion.p>
        </motion.div>

        {/* Service cards — staggered entrance + card-lift hover */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
          variants={stagger}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {services.map(({ icon: Icon, title, desc, detail }) => (
            <motion.div
              key={title}
              className="card p-8 group"
              variants={fadeUp}
              whileHover={{
                y: -8,
                boxShadow: '0 24px 48px -6px rgba(78, 61, 54, 0.18)',
                transition: { duration: 0.35, ease },
              }}
            >
              {/* Icon */}
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-[transform] duration-300 group-hover:scale-110"
                style={{ background: 'var(--bg-alt)', color: 'var(--brand-dark)' }}
              >
                <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
              </div>

              {/* Content */}
              <h3 className="heading-md mb-3" style={{ color: 'var(--text)' }}>
                {title}
              </h3>
              <p className="body-md mb-6 text-justify" style={{ lineHeight: 1.7 }}>
                {desc}
              </p>

              {/* Tags */}
              <div
                className="font-sans"
                style={{ fontSize: '0.75rem', color: 'var(--brand-dark)', letterSpacing: '0.08em', fontWeight: 500 }}
              >
                {detail}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85, delay: 0.4 }}
        >
          <p className="font-sans" style={{ fontSize: '0.9375rem', color: 'var(--text-muted)' }}>
            Građevinski i konstrukcijski radovi nisu dio naše usluge — ali blisko surađujemo sa svim izvođačima.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
