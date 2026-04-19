import type { Metadata } from 'next'

import { getPayloadClient } from '../../../lib/payload'

export const dynamic = 'force-dynamic'

export async function generateMetadata(): Promise<Metadata> {
  const payload = await getPayloadClient()
  const pages = await payload.find({
    collection: 'pages',
    where: { slug: { equals: 'pravila-privatnosti' } },
  })

  const page = pages.docs[0]

  return {
    title: page?.meta?.title || 'Pravila privatnosti | ZID Interijeri',
    description: page?.meta?.description || 'Naša pravila o zaštiti privatnosti i prikupljanju podataka.',
    openGraph: {
      title: page?.meta?.title || 'Pravila privatnosti | ZID Interijeri',
      description: page?.meta?.description || 'Naša pravila o zaštiti privatnosti i prikupljanju podataka.',
      images: page?.meta?.image && typeof page.meta.image === 'object' && 'url' in page.meta.image
        ? [{ url: (page.meta.image as { url: string }).url }]
        : [{ url: '/ZID-logo.png' }],
    },
  }
}

export default function PravilaPrivatnostiPage() {
  return (
    <section className="section pt-40">
      <div className="container-zid max-w-3xl mx-auto">
        <h1 className="heading-xl mb-8">Pravila privatnosti</h1>
        <div className="body-lg flex flex-col gap-4" style={{ lineHeight: 1.85 }}>
          <p>
            ZID — Zorana Interior Design (&ldquo;ZID&rdquo;, &ldquo;mi&rdquo;) poštuje vašu privatnost.
            Ova pravila opisuju kako prikupljamo, koristimo i štitimo vaše osobne podatke.
          </p>
          <h2 className="heading-md mt-4">Prikupljanje podataka</h2>
          <p>
            Prikupljamo podatke koje nam sami dostavite putem kontakt forme: ime i prezime,
            e-mail adresu i poruku. Ove podatke koristimo isključivo u svrhu odgovora na vaš upit.
          </p>
          <h2 className="heading-md mt-4">Korištenje podataka</h2>
          <p>
            Vaše podatke ne dijelimo s trećim stranama niti ih koristimo u marketinške svrhe
            bez vašeg izričitog pristanka.
          </p>
          <h2 className="heading-md mt-4">Kontakt</h2>
          <p>
            Za sva pitanja vezana uz privatnost, kontaktirajte nas putem{' '}
            <a href="/kontakt" style={{ color: 'var(--brand)' }}>kontakt forme</a>.
          </p>
        </div>
      </div>
    </section>
  )
}
