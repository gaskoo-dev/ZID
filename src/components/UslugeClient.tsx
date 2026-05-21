'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { ClipboardList, Palette, Sparkles, Wrench } from 'lucide-react'
import { ease, fadeUp, fadeUpFast, stagger } from '@/lib/animations'

const services = [
  {
    icon: ClipboardList,
    title: 'Idejni projekt',
    intro: 'Cilj je postaviti jasnu osnovu projekta prije ulaska u detaljnu razradu.',
    desc: 'U početnoj fazi projekta definira se organizacija prostora, raspored funkcija i vizualni smjer interijera.',
    points: ['tlocrtna rješenja', 'organizacija prostora', 'moodboard i vizualni smjer', 'prijedlog materijala i tonova'],
  },
  {
    icon: Palette,
    title: 'Vizualni smjer prostora',
    intro: 'Omogućuje jasniji doživljaj prostora prije realizacije.',
    desc: 'Kroz materijale, teksture, rasvjetu i tonove razvija se atmosfera i identitet prostora.',
    points: ['moodboard koncept', 'prijedlog materijala', 'koloristički smjer', '3D vizualizacije', 'usklađivanje detalja'],
  },
  {
    icon: Sparkles,
    title: 'Styling i završni detalji',
    intro: 'Fokus je na stvaranju skladne i povezane cjeline.',
    desc: 'Završna faza u kojoj prostor dobiva svoju ravnotežu i karakter.',
    points: ['dekoriranje prostora', 'odabir tekstila i rasvjete', 'završno stiliziranje', 'balans detalja i materijala'],
  },
  {
    icon: Wrench,
    title: 'Realizacija i koordinacija',
    intro: 'Cilj je osigurati jasnoću procesa i kvalitetu izvedbe kroz cijeli projekt.',
    desc: 'Praćenje izvedbe i koordinacija svih faza realizacije kako bi prostor ostao dosljedan originalnom konceptu.',
    points: ['koordinacija izvođača', 'odabir materijala', 'praćenje realizacije', 'kontrola izvedbe i detalja'],
  },
]

export default function UslugeClient() {
  return (
    <>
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
                <span style={{ width: 4, height: 4, borderRadius: '50%', background: '#CDB9AF', display: 'inline-block' }} />
                Usluge
              </span>
            </motion.div>
            <motion.h1
              className="font-display font-light text-white mb-6"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.025em' }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease, delay: 0.1 }}
            >
              <em style={{ color: '#CDB9AF' }}>Usluge</em>
            </motion.h1>
            <motion.p
              className="font-sans font-light"
              style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Prostor oblikovan s razlogom.
            </motion.p>
          </div>
        </div>
      </section>

      <section className="section-sm" style={{ background: 'var(--bg-alt)' }}>
        <div className="container-zid">
          <motion.div
            className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-20"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            <div className="flex flex-col justify-center lg:col-span-6">
              <div className="section-badge mb-6 w-fit">Pristup projektu</div>
              <h2
                className="font-display font-light"
                style={{
                  fontSize: 'clamp(2rem, 3.6vw, 3.65rem)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: 'var(--text)',
                }}
              >
                Dobar interijer nije niz <em>nasumičnih odluka.</em>
              </h2>
              <div className="mt-7 flex flex-col gap-4">
                <p className="body-lg text-justify" style={{ fontSize: '1rem', lineHeight: 1.75 }}>
                  To je proces u kojem svaki element ima svoje mjesto i svrhu.
                </p>
                <p className="body-lg text-justify" style={{ fontSize: '1rem', lineHeight: 1.75 }}>
                  Kroz Studio za dizajn interijera ZID svaki projekt razvija se postupno, od organizacije prostora
                  i vizualnog smjera do materijala, rasvjete i završnih detalja.
                </p>
                <p className="body-lg text-justify" style={{ fontSize: '1rem', lineHeight: 1.75 }}>
                  Cilj je stvoriti prostor koji ima ravnotežu, jasnoću i osjećaj povezanosti sa svakodnevnim životom.
                </p>
              </div>
            </div>
            <div className="relative lg:col-span-6">
              <div className="relative aspect-[5/4] overflow-hidden rounded-3xl lg:aspect-auto lg:h-full">
                <Image
                  src="https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=1100&q=80"
                  alt="Topao i skladno uređen interijer"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div
                className="absolute -bottom-4 -right-4 -z-10 h-32 w-32 rounded-2xl"
                style={{ background: 'var(--bg)', border: '1px solid var(--border)' }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">
          <motion.div
            className="mb-14 max-w-2xl"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="section-badge mb-5" variants={fadeUpFast}>
              Proces i usluge
            </motion.div>
            <motion.h2 className="heading-xl" variants={fadeUp}>
              Svaki korak ima svoju <em>svrhu</em>
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 gap-6 md:grid-cols-2"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map(({ icon: Icon, title, intro, desc, points }) => (
              <motion.article
                key={title}
                className="card p-7 md:p-8"
                variants={fadeUp}
                whileHover={{
                  y: -6,
                  boxShadow: '0 22px 44px -8px rgba(78, 61, 54, 0.16)',
                  transition: { duration: 0.35, ease },
                }}
              >
                <div
                  className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl"
                  style={{ background: 'var(--bg-alt)', color: 'var(--brand-dark)' }}
                >
                  <Icon size={22} strokeWidth={1.5} />
                </div>
                <h3 className="heading-md mb-3" style={{ color: 'var(--text)' }}>
                  {title}
                </h3>
                <p className="body-md mb-3 text-justify" style={{ fontSize: '0.95rem', lineHeight: 1.7 }}>
                  {intro}
                </p>
                <p className="body-md mb-6 text-justify" style={{ fontSize: '0.92rem', lineHeight: 1.7 }}>
                  {desc}
                </p>
                <ul className="grid gap-2">
                  {points.map((point) => (
                    <li key={point} className="flex items-start gap-3 font-sans" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', lineHeight: 1.5 }}>
                      <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full" style={{ background: 'var(--brand-dark)' }} />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="section-sm" style={{ background: 'var(--bg-alt)' }}>
        <div className="container-zid flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease }}
          >
            <h2
              className="font-display font-light"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)', letterSpacing: '-0.02em', color: 'var(--text)' }}
            >
              Razmišljate o svom <em>prostoru?</em>
            </h2>
            <p className="font-sans font-light mt-3 max-w-xl" style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.75 }}>
              Svaki projekt započinje razgovorom, prostorom i načinom života koji želite oblikovati.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
          >
            <Link href="/kontakt" className="btn btn-primary btn-lg flex-shrink-0" style={{ borderRadius: '0.625rem' }}>
              Dogovorite konzultacije
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
