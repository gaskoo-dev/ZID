import type { Block } from 'payload'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

function richTextDefault(text: string) {
  return {
    root: {
      type: 'root', format: '', indent: 0, version: 1, direction: null,
      children: [{
        type: 'paragraph', format: '', indent: 0, version: 1, direction: null, textFormat: 0, textStyle: '',
        children: [{ type: 'text', detail: 0, format: 0, mode: 'normal', style: '', text, version: 1 }],
      }],
    },
  }
}

export const FaqHome: Block = {
  slug: 'faqHome',
  interfaceName: 'FaqHomeBlock',
  labels: { singular: 'ČESTA PITANJA - naslovna', plural: 'ČESTA PITANJA - naslovna' },
  fields: [
    {
      name: 'eyebrow', type: 'text', label: 'Oznaka iznad naslova',
      defaultValue: 'Česta pitanja', required: true,
    },
    {
      name: 'heading', type: 'text', label: 'Naslov',
      defaultValue: 'Sve što vas može zanimati prije početka projekta', required: true,
    },
    {
      name: 'description', type: 'richText', label: 'Uvodni opis', editor: fullLexicalEditor(),
      defaultValue: richTextDefault('Svaki projekt započinje razgovorom. Ako prvi put surađujete s dizajnerom interijera, ovdje možete pronaći odgovore na najčešća pitanja o procesu, budžetu, uslugama i realizaciji.'),
      required: true,
    },
    {
      name: 'items', type: 'array', label: 'Pitanja i odgovori', minRows: 1, maxRows: 20, required: true,
      fields: [
        { name: 'question', type: 'text', label: 'Pitanje', required: true },
        { name: 'answer', type: 'richText', label: 'Odgovor', editor: fullLexicalEditor(), required: true },
      ],
    },
    {
      name: 'cta', type: 'group', label: 'Kontakt poveznica',
      fields: [
        { name: 'label', type: 'text', label: 'Tekst', defaultValue: 'Imate dodatno pitanje? Kontaktirajte nas.', required: true },
        { name: 'href', type: 'text', label: 'Poveznica', defaultValue: '/kontakt', required: true },
      ],
    },
  ],
}
