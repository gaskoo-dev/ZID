import type { Block } from 'payload'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

type TextSegment = {
  text: string
  bold?: boolean
}

function richTextDefault(paragraphs: TextSegment[][]) {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: null,
      children: paragraphs.map((segments) => ({
        type: 'paragraph',
        format: '',
        indent: 0,
        version: 1,
        direction: null,
        textFormat: 0,
        textStyle: '',
        children: segments.map(({ text, bold }) => ({
          type: 'text',
          detail: 0,
          format: bold ? 1 : 0,
          mode: 'normal',
          style: '',
          text,
          version: 1,
        })),
      })),
    },
  }
}

export const AboutZorana: Block = {
  slug: 'aboutZorana',
  interfaceName: 'AboutZoranaBlock',
  labels: {
    singular: 'ZORANA - O nama',
    plural: 'ZORANA - O nama',
  },
  fields: [
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      label: 'Slika',
      required: true,
    },
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Oznaka iznad naslova',
      defaultValue: 'ZORANA',
      required: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Naslov',
      defaultValue: 'Iza ZID-a stoji Zorana',
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Opis',
      editor: fullLexicalEditor(),
      defaultValue: richTextDefault([
        [{ text: 'Dizajnerica interijera i stilistica koja vjeruje da najljepši prostori nisu oni koji izgledaju savršeno na fotografiji, već oni u kojima je jednako dobro živjeti.' }],
        [{ text: 'Moj profesionalni put nije započeo u dizajnu, već u svijetu financija. No interijeri, estetika i oblikovanje prostora godinama su bili puno više od interesa – kroz vlastite projekte, renovacije i uređenja postali su smjer kojim sam željela krenuti.' }],
        [
          { text: 'Školovanje za dizajn interijera u školi Mirjane Mikulec bilo je logičan sljedeći korak i temelj za ono što je danas ' },
          { text: 'ZID – Zorana Interior Design', bold: true },
          { text: '.' },
        ],
        [{ text: 'Danas kroz svaki projekt spajam ono što mi je u dizajnu najvažnije: funkcionalnost, sklad, osjećaj za proporciju i detalj te prostor koji ima vlastiti karakter.' }],
      ]),
      required: true,
    },
  ],
}
