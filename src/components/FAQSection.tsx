'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Plus, Minus } from 'lucide-react'
import { ease, fadeUp, fadeUpFast, stagger } from '@/lib/animations'

const faqs = [
  {
    q: 'Zašto nemate cijene?',
    a: 'Svakom projektu pristupamo individualno jer i svaka osoba ima određene zahtjeve. Shodno tome, kroz razgovor s klijentom, radimo poseban plan pripreme i ponude u kojemu uključujemo cijenu naše usluge. Kontaktirajte nas za besplatne konzultacije!',
  },
  {
    q: 'Kako ću znati koliko mogu potrošiti?',
    a: 'U našem inicijalnom dogovoru možemo definirati određeni budžet kako bismo bili sigurni da će vaš ukupni trošak ostati u dozvoljenim granicama. Radimo s projektima svih veličina i budžeta.',
  },
  {
    q: 'Što točno nudite?',
    a: 'Nudimo usluge dizajna vašeg interijera — od koncepta i vizualizacija do nabavke svih potrebnih elemenata za uređenje. Svaki projekt je personaliziran prema vašim potrebama i životnom stilu.',
  },
  {
    q: 'Što je sa izvođačkim radovima?',
    a: 'Konstrukcijski i građevinski radovi nisu dio naše usluge, ali kao dizajneri blisko surađujemo sa svim izvođačima kako bismo bili sigurni da će naša i vaša vizija biti ispravno implementirana.',
  },
  {
    q: 'Koliko dugo traje projekt?',
    a: 'Trajanje ovisi o veličini i složenosti projekta. Manji projekti (jedan prostor) mogu biti gotovi za nekoliko tjedana, dok kompleksniji stanovi ili kuće zahtijevaju više vremena. U inicijalnom razgovoru dat ćemo vam točniju procjenu.',
  },
]

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section className="section" style={{ background: 'var(--bg)' }}>
      <div className="container-zid">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">

          {/* Left: heading — staggered */}
          <motion.div
            className="lg:col-span-4"
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div className="section-badge mb-5" variants={fadeUpFast}>
              Česta pitanja
            </motion.div>
            <motion.h2 className="heading-xl mb-5" variants={fadeUp}>
              Imate{' '}
              <em>pitanja?</em>
            </motion.h2>
            <motion.p className="body-md mb-8" style={{ lineHeight: 1.8 }} variants={fadeUp}>
              Ako ste novi u svijetu dizajna interijera ili se niste susreli s nama osobno,
              ova pitanja mogu vam pomoći.
            </motion.p>
            <motion.div variants={fadeUp}>
              <a href="/kontakt" className="btn btn-primary">
                Kontaktiraj nas
              </a>
            </motion.div>
          </motion.div>

          {/* Right: accordion */}
          <motion.div
            className="lg:col-span-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {faqs.map(({ q, a }, i) => (
              <div key={i} className="faq-item">
                <button
                  className="faq-trigger"
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                >
                  <span style={{ paddingRight: '1rem' }}>{q}</span>
                  <span
                    className="flex-shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-[background-color,color] duration-200"
                    style={{
                      background: open === i ? 'var(--cta)' : 'var(--bg-alt)',
                      color: open === i ? 'white' : 'var(--text-muted)',
                    }}
                    aria-hidden="true"
                  >
                    {open === i ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      className="faq-content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: ease }}
                    >
                      <p className="text-justify">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
