import type { Block } from 'payload'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

const defaultDescription = {
  root: {
    type: 'root', format: '', indent: 0, version: 1, direction: null,
    children: [{
      type: 'paragraph', format: '', indent: 0, version: 1, direction: null, textFormat: 0, textStyle: '',
      children: [{
        type: 'text', detail: 0, format: 0, mode: 'normal', style: '',
        text: 'Ispričajte nam nešto o prostoru, svojim željama i načinu na koji ga želite koristiti. Zajedno ćemo definirati smjer i pronaći rješenje koje odgovara upravo vama.',
        version: 1,
      }],
    }],
  },
}

export const CtaHome: Block = {
  slug: 'ctaHome',
  interfaceName: 'CtaHomeBlock',
  labels: { singular: 'ZAVRŠNI CTA - naslovna', plural: 'ZAVRŠNI CTA - naslovna' },
  fields: [
    {
      name: 'backgroundImage', type: 'upload', relationTo: 'media',
      label: 'Pozadinska slika', required: true,
    },
    {
      name: 'heading', type: 'text', label: 'Prvi red naslova',
      defaultValue: 'Imate prostor koji želite oblikovati?', required: true,
    },
    {
      name: 'accentHeading', type: 'text', label: 'Istaknuti drugi red naslova',
      defaultValue: 'Počnimo od dobre ideje.', required: true,
      admin: { description: 'Prikazuje se u kurzivu i akcentnoj boji.' },
    },
    {
      name: 'description', type: 'richText', label: 'Opis',
      editor: fullLexicalEditor(), defaultValue: defaultDescription, required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'primaryCTA', type: 'group', label: 'Primarni gumb',
          fields: [
            { name: 'label', type: 'text', label: 'Tekst gumba', defaultValue: 'Dogovorite konzultacije', required: true },
            { name: 'href', type: 'text', label: 'Poveznica', defaultValue: '/kontakt', required: true },
          ],
        },
        {
          name: 'secondaryCTA', type: 'group', label: 'Sekundarni gumb',
          fields: [
            { name: 'label', type: 'text', label: 'Tekst gumba', defaultValue: 'Pogledajte projekte', required: true },
            { name: 'href', type: 'text', label: 'Poveznica', defaultValue: '/projekti', required: true },
          ],
        },
      ],
    },
  ],
}
