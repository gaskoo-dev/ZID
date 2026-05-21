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
    desc: 'Kroz čiste linije, prirodne materijale i pažljivo balansirane detalje nastaju interijeri koji djeluju jednostavno, promišljeno i prirodno povezano s prostorom. Fokus je na svjetlu, teksturama i proporcijama koje prostoru daju osjećaj ravnoteže i trajnosti.',
  },
  {
    icon: Heart,
    title: 'Personaliziran dizajn',
    desc: 'Svaki prostor ima svoj ritam, način korištenja i karakter. Zato svaki projekt razvijam individualno, kroz razumijevanje prostora, svakodnevnih navika i osjećaja koji interijer treba stvarati ljudima koji u njemu borave. Rezultat su prostori oblikovani za stvarni život, a ne prolazne trendove.',
  },
  {
    icon: GraduationCap,
    title: 'Osjećaj za prostor',
    desc: 'Kroz školovanje, iskustvo i dugogodišnji rad u interijerima razvila sam razumijevanje prostora, svjetla i načina na koji interijer funkcionira kroz svakodnevni život. Vjerujem u prostore koji djeluju smireno, prirodno i dugoročno ugodno za boravak, s jasno definiranim detaljima, organizacijom prostora i estetikom koja traje.',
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
              Interijer počinje atmosferom
            </motion.p>
          </div>
        </div>
      </section>

      {/* Main about */}
      <section className="section" style={{ background: 'var(--bg)' }}>
        <div className="container-zid">
          <div className="grid grid-cols-1 lg:grid-cols-[1.12fr_0.88fr] gap-14 lg:gap-16 xl:gap-20 items-start">

            {/* Image */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -32 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease }}
            >
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden">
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
                className="flex flex-col gap-3 mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease, delay: 0.2 }}
              >
                <p className="body-lg text-justify" style={{ fontSize: 'clamp(0.95rem, 1.05vw, 1.02rem)', lineHeight: 1.65 }}>
Prije nego razmišljam o materijalima, namještaju ili bojama, razmišljam o osjećaju koji prostor treba stvarati.
<br />
<br />
Kako će izgledati jutarnje svjetlo.
<br />
Kako će prostor funkcionirati kroz dan.
<br />
Hoće li djelovati mirno, povezano i prirodno za boravak.
                </p>
                <p className="body-lg text-justify" style={{ fontSize: 'clamp(0.95rem, 1.05vw, 1.02rem)', lineHeight: 1.65 }}>
Ja sam Zorana, dizajnerica interijera i stilistica te osnivačica Studija za dizajn interijera ZID.
<br />
<br />
Iako sam profesionalni put započela u financijama, oduvijek me privlačio način na koji prostor utječe na svakodnevni život. Dizajn interijera postao je prirodan nastavak mog osjećaja za estetiku, organizaciju i sklad.
                </p>
                <p className="body-lg text-justify" style={{ fontSize: 'clamp(0.95rem, 1.05vw, 1.02rem)', lineHeight: 1.65 }}>
Školovanje u renomiranoj školi Mirjane Mikulec dodatno je oblikovalo moj dizajnerski smjer, ali ono što me najviše vodi kroz svaki projekt jest osjećaj za prostor, svjetlo i način na koji ljudi žele živjeti u interijeru.
<br />
<br />
Ne stvaram prostore oblikovane trendovima, već interijere koji imaju ravnotežu, karakter i osjećaj lakoće u svakodnevnom životu.
                </p>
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
            <motion.div
              className="max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: 0.2 }}
            >
              <p
                className="font-display font-light mb-5"
                style={{
                  fontSize: 'clamp(1.4rem, 2.4vw, 2rem)',
                  lineHeight: 1.35,
                  color: 'var(--text)',
                }}
              >
                Dobar prostor ne nastaje slučajno.
              </p>
              <p className="body-lg mb-4" style={{ lineHeight: 1.8 }}>
                Iza svakog interijera stoji razumijevanje prostora, jasno planiranje i pažljivo
                vođena realizacija, od prve ideje do izvedbe na terenu.
              </p>
              <p className="body-lg" style={{ lineHeight: 1.8 }}>
                Kroz Studio za dizajn interijera ZID cilj mi je stvarati prostore koji djeluju
                smireno, povezano i prirodno uklopljeno u način života ljudi koji u njima borave.
              </p>
            </motion.div>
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
                <p className="body-md text-justify" style={{ fontSize: '0.92rem', lineHeight: 1.65 }}>{desc}</p>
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
