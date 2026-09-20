'use client'

import { motion } from 'motion/react'
import Image from 'next/image'
import { ease } from '@/lib/animations'
import type { AboutApproachBlock, AboutZoranaBlock, SubpageCtaBlock, SubpageHeroBlock } from '../../payload-types'
import SubpageHeroSection from '@/components/SubpageHeroSection'
import AboutZoranaSection from '@/components/AboutZoranaSection'
import AboutApproachSection from '@/components/AboutApproachSection'
import SubpageCTASection from '@/components/SubpageCTASection'

type Props = {
  hero?: SubpageHeroBlock
  zorana?: AboutZoranaBlock
  zoranaImageUrl?: string
  zoranaImageAlt?: string
  approach?: AboutApproachBlock
  approachIntroImageUrl?: string
  approachIntroImageAlt?: string
  philosophyImageUrl?: string
  philosophyImageAlt?: string
  processImageUrl?: string
  processImageAlt?: string
  cta?: SubpageCtaBlock
}

export default function AboutClient({
  hero,
  zorana,
  zoranaImageUrl,
  zoranaImageAlt,
  approach,
  approachIntroImageUrl,
  approachIntroImageAlt,
  philosophyImageUrl,
  philosophyImageAlt,
  processImageUrl,
  processImageAlt,
  cta,
}: Props) {
  return (
    <>  
      {/* Hero */}
      {hero ? <SubpageHeroSection content={hero} /> : <section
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
      </section>}

      {/* Main about */}
      {zorana && zoranaImageUrl ? (
        <AboutZoranaSection content={zorana} imageUrl={zoranaImageUrl} imageAlt={zoranaImageAlt} />
      ) : <section className="section" style={{ background: 'var(--bg)' }}>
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
      </section>}

      {/* Approach */}
      {approach && approachIntroImageUrl && philosophyImageUrl && processImageUrl && (
        <AboutApproachSection
          content={approach}
          introImageUrl={approachIntroImageUrl}
          introImageAlt={approachIntroImageAlt}
          philosophyImageUrl={philosophyImageUrl}
          philosophyImageAlt={philosophyImageAlt}
          processImageUrl={processImageUrl}
          processImageAlt={processImageAlt}
        />
      )}

      <SubpageCTASection content={cta} />
    </>
  )
}
