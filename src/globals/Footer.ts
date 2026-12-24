import type { GlobalConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

const defaultBrandDescription = {
  root: {
    type: 'root', format: '', indent: 0, version: 1, direction: null,
    children: [{
      type: 'paragraph', format: '', indent: 0, version: 1, direction: null, textFormat: 0, textStyle: '',
      children: [{
        type: 'text', detail: 0, format: 0, mode: 'normal', style: '',
        text: 'Studio za uređenje i stiliziranje interijera gdje minimalizam susreće toplinu.',
        version: 1,
      }],
    }],
  },
}

const safeLink = (value: string | null | undefined) => {
  if (!value) return 'Poveznica je obavezna'
  const lower = value.toLowerCase().trim()
  const blocked = ['javascript:', 'data:', 'vbscript:', 'file:']
  return blocked.some((prefix) => lower.startsWith(prefix))
    ? 'Ovaj tip poveznice nije dopušten'
    : true
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer (Podnožje)',
  access: {
    read: () => true,
  },
  hooks: {
    afterChange: [
      ({ doc, context }) => {
        if (!context.skipRevalidate) revalidatePath('/', 'layout')
        return doc
      },
    ],
  },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Studio',
          fields: [
            {
              name: 'logo',
              type: 'upload',
              relationTo: 'media',
              label: 'Logo',
            },
            {
              name: 'logoAlt',
              type: 'text',
              label: 'Alt tekst logotipa',
              defaultValue: 'ZID — Zorana Interior Design',
              required: true,
            },
            {
              name: 'logoHref',
              type: 'text',
              label: 'Poveznica logotipa',
              defaultValue: '/',
              required: true,
              validate: safeLink,
            },
            {
              name: 'brandDescription',
              type: 'textarea',
              label: 'Stari opis studija',
              defaultValue: 'Studio za uređenje i stiliziranje interijera gdje minimalizam susreće toplinu.',
              admin: { hidden: true },
            },
            {
              name: 'brandDescriptionContent',
              type: 'richText',
              label: 'Opis ispod logotipa',
              editor: fullLexicalEditor(),
              defaultValue: defaultBrandDescription,
              required: true,
            },
            {
              name: 'socialLinks',
              type: 'array',
              label: 'Društvene mreže',
              fields: [
                {
                  name: 'platform',
                  type: 'select',
                  label: 'Platforma',
                  required: true,
                  options: [
                    { label: 'Instagram', value: 'Instagram' },
                    { label: 'Facebook', value: 'Facebook' },
                    { label: 'LinkedIn', value: 'LinkedIn' },
                    { label: 'Ostalo', value: 'Ostalo' },
                  ],
                },
                {
                  name: 'url',
                  type: 'text',
                  label: 'URL',
                  required: true,
                  validate: safeLink,
                },
              ],
            },
          ],
        },
        {
          label: 'Kontakt i navigacija',
          fields: [
            {
              name: 'contactHeading',
              type: 'text',
              label: 'Naslov kontakt stupca',
              defaultValue: 'Kontakt',
              required: true,
            },
            {
              name: 'address',
              type: 'text',
              label: 'Adresa',
              defaultValue: 'Split, Hrvatska',
              required: true,
            },
            {
              name: 'email',
              type: 'email',
              label: 'Email adresa',
              defaultValue: 'info@zidinterijeri.hr',
              required: true,
            },
            {
              name: 'navigationHeading',
              type: 'text',
              label: 'Naslov navigacijskog stupca',
              defaultValue: 'Navigacija',
              required: true,
            },
            {
              name: 'navLinks',
              type: 'array',
              label: 'Navigacijski linkovi',
              minRows: 1,
              required: true,
              fields: [
                { name: 'label', type: 'text', required: true, label: 'Tekst linka' },
                { name: 'href', type: 'text', required: true, label: 'URL putanja', validate: safeLink },
              ],
            },
          ],
        },
        {
          label: 'Poziv na suradnju',
          fields: [
            {
              name: 'ctaHeading',
              type: 'text',
              label: 'Naslov stupca',
              defaultValue: 'Surađujmo',
              required: true,
            },
            {
              name: 'ctaTitle',
              type: 'text',
              label: 'Prvi red poziva',
              defaultValue: 'Imate projekt',
              required: true,
            },
            {
              name: 'ctaAccentTitle',
              type: 'text',
              label: 'Istaknuti drugi red poziva',
              defaultValue: 'na umu?',
              required: true,
            },
            {
              name: 'ctaButton',
              type: 'group',
              label: 'Gumb',
              fields: [
                { name: 'label', type: 'text', label: 'Tekst gumba', defaultValue: 'Kontaktiraj nas', required: true },
                { name: 'href', type: 'text', label: 'Poveznica', defaultValue: '/kontakt', required: true, validate: safeLink },
              ],
            },
          ],
        },
        {
          label: 'Donja traka',
          fields: [
            {
              name: 'copyrightText',
              type: 'text',
              label: 'Tekst autorskih prava',
              defaultValue: '© {year} ZID — Zorana Interior Design. Sva prava pridržana.',
              required: true,
              admin: { description: 'Oznaka {year} automatski se zamjenjuje tekućom godinom.' },
            },
            {
              name: 'privacyLink',
              type: 'group',
              label: 'Poveznica privatnosti',
              fields: [
                { name: 'label', type: 'text', label: 'Tekst', defaultValue: 'Pravila privatnosti', required: true },
                { name: 'href', type: 'text', label: 'Poveznica', defaultValue: '/pravila-privatnosti', required: true, validate: safeLink },
              ],
            },
          ],
        },
      ],
    },
  ],
}
