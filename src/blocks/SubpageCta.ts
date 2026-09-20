import type { Block } from 'payload'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

const defaultDescription = {
  root: {
    type: 'root', format: '', indent: 0, version: 1, direction: null,
    children: [{
      type: 'paragraph', format: '', indent: 0, version: 1, direction: null, textFormat: 0, textStyle: '',
      children: [{
        type: 'text', detail: 0, format: 0, mode: 'normal', style: '',
        text: 'Prve konzultacije su besplatne — bez obaveza.', version: 1,
      }],
    }],
  },
}

export const SubpageCta: Block = {
  slug: 'subpageCta',
  interfaceName: 'SubpageCtaBlock',
  labels: { singular: 'CTA - podstranice', plural: 'CTA - podstranice' },
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'headingBefore', type: 'text', label: 'Naslov prije istaknute riječi', defaultValue: 'Vaša', required: true },
        { name: 'accentHeading', type: 'text', label: 'Istaknuta riječ', defaultValue: 'vizija', required: true },
        { name: 'headingAfter', type: 'text', label: 'Naslov poslije istaknute riječi', defaultValue: 'je naš cilj', required: true },
      ],
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Opis',
      editor: fullLexicalEditor(),
      defaultValue: defaultDescription,
      required: true,
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Gumb',
      fields: [
        { name: 'label', type: 'text', label: 'Tekst gumba', defaultValue: 'Kontaktiraj nas', required: true },
        { name: 'href', type: 'text', label: 'Poveznica', defaultValue: '/kontakt', required: true },
      ],
    },
  ],
}
