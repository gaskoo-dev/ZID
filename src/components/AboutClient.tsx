'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import Link from 'next/link'
import { GraduationCap, Heart, Sparkles } from 'lucide-react'
import { ease } from '@/lib/animations'

const values = [
  {
    icon: Sparkles,
    title: 'Čiste linije i sklad',
    desc: 'Dizajn temeljen na ravnoteži i promišljenim detaljima koji stvaraju harmoničan prostor.',
  },
  {
    icon: Heart,
    title: 'Personalizirani pristup',
    desc: 'Svaki projekt odražava osobnost klijenta — funkcionalan, jedinstven i prilagođen načinu života.',
  },
  {
    icon: GraduationCap,
    title: 'Stručno obrazovanje',
    desc: 'Formalno obrazovanje u renomiranoj školi Mirjane Mikulec i višegodišnje iskustvo u praksi.',
  },
]

export default function AboutClient() {
  return (
    <>  
      {/* Hero */}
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
                Saznajte više
              </span>
            </motion.div>
            <motion.h1
              className="font-display font-light text-white mb-6"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 5rem)', lineHeight: 1.05, letterSpacing: '-0.025em' }}
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease, delay: 0.1 }}
            >
              O <em style={{ color: '#CDB9AF' }}>nama</em>
            </motion.h1>
            <motion.p
              className="font-sans font-light"
              style={{ fontSize: '1.0625rem', color: 'rgba(255,255,255,0.55)', lineHeight: 1.7 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              Studio za uređenje i stiliziranje interijera gdje minimalizam susreće toplinu.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main about */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

            {/* Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
            >
              <div className="relative aspect-[3/4] rounded-3xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80"
                  alt="ZID — Zorana dizajnerica interijera"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              {/* Decorative accent */}
              <div
                className="absolute -bottom-4 -left-4 w-32 h-32 rounded-2xl -z-10"
                style={{ background: 'var(--bg-alt)', border: '1px solid var(--border)' }}
              />
            </motion.div>

            {/* Text */}
            <div>
              <motion.div
                className="section-badge mb-6"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease }}
              >
                Strast i posao
              </motion.div>

              <motion.h2
                className="heading-xl mb-6"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease, delay: 0.1 }}
              >
                Moje ime je{' '}
                <em>Zorana</em>
              </motion.h2>

              <motion.div
                className="flex flex-col gap-4 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease, delay: 0.2 }}
              >
                <p className="body-lg text-justify" style={{ lineHeight: 1.8 }}>
                  Dizajnerica interijera i stilistica, školovana u renomiranoj školi Mirjane Mikulec.
                  Nakon dugogodišnje karijere u financijama, odlučila sam slijediti svoju pravu
                  strast — stvaranje interijera koji odišu elegancijom, funkcionalnošću i karakterom.
                </p>
                <p className="body-lg text-justify" style={{ lineHeight: 1.8 }}>
                  Moja estetika temelji se na čistim linijama, pomno odabranoj rasvjeti i spoju
                  unutarnjeg i vanjskog prostora. Vjerujem da svaki prostor treba pričati priču
                  svog vlasnika — personaliziran, ali istovremeno balansiran i skladan.
                </p>
                <p className="body-lg text-justify" style={{ lineHeight: 1.8 }}>
                  Godinama sam kroz osobne projekte, renovacije i rad s klijentima razvijala
                  prepoznatljiv stil koji kombinira dizajnerske komade, vrhunsku rasvjetu i
                  prirodne elemente.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <Link href="/kontakt" className="btn btn-primary">
                  Kontaktiraj nas
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Studio philosophy */}
      <section className="section" style={{ background: 'var(--bg-alt)' }}>
        <div className="container-zid">
          <div className="text-center mb-16">
            <motion.div
              className="section-badge mb-5 mx-auto"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
            >
              Dizajn koji inspirira
            </motion.div>
            <motion.h2
              className="heading-xl mb-5"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease, delay: 0.1 }}
            >
              Dobrodošli u{' '}
              <em>ZID studio</em>
            </motion.h2>
            <motion.p
              className="body-lg max-w-2xl mx-auto"
              style={{ lineHeight: 1.8 }}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: 0.2 }}
            >
              Studio za uređenje i stiliziranje interijera gdje minimalizam susreće toplinu,
              a sklad prostora obogaćuje suptilna doza razigranosti. Naš cilj nije stvarati
              katalog interijera, već domove i prostore s osobnošću.
            </motion.p>
          </div>

          {/* Values grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                className="card p-8 text-center"
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease, delay: i * 0.12 }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-5"
                  style={{ background: 'var(--bg-alt)', color: 'var(--brand-dark)' }}
                >
                  <Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="heading-md mb-3">{title}</h3>
                <p className="body-md text-justify">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--bg)' }}>
        <div className="container-zid flex flex-col md:flex-row items-center justify-between gap-8">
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
              Vaša <em>vizija</em> je naš cilj
            </h2>
            <p className="font-sans font-light mt-2" style={{ color: 'var(--text-muted)', fontSize: '1rem' }}>
              Prve konzultacije su besplatne — bez obaveza.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease, delay: 0.15 }}
          >
            <Link href="/kontakt" className="btn btn-primary btn-lg flex-shrink-0" style={{ borderRadius: '0.625rem' }}>
              Kontaktiraj nas
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
