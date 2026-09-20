import type { Block } from 'payload'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

function richTextDefault(text: string) {
  return {
    root: {
      type: 'root',
      format: '',
      indent: 0,
      version: 1,
      direction: null,
      children: [
        {
          type: 'paragraph',
          format: '',
          indent: 0,
          version: 1,
          direction: null,
          textFormat: 0,
          textStyle: '',
          children: [
            {
              type: 'text',
              detail: 0,
              format: 0,
              mode: 'normal',
              style: '',
              text,
              version: 1,
            },
          ],
        },
      ],
    },
  }
}

export const ServicesHome: Block = {
  slug: 'servicesHome',
  interfaceName: 'ServicesHomeBlock',
  labels: {
    singular: 'ŠTO NUDIMO - naslovna',
    plural: 'ŠTO NUDIMO - naslovna',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Oznaka iznad naslova',
      defaultValue: 'Što nudimo',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'heading',
          type: 'text',
          label: 'Naslov',
          defaultValue: 'Usluge dizajna',
          required: true,
        },
        {
          name: 'accentHeading',
          type: 'text',
          label: 'Istaknuti dio naslova',
          defaultValue: 'prilagođene vama i vašem prostoru',
          required: true,
        },
      ],
    },
    {
      name: 'introDescription',
      type: 'richText',
      label: 'Uvodni opis',
      editor: fullLexicalEditor(),
      defaultValue: richTextDefault(
        'Ne postoje dva ista prostora, kao što ne postoje ni dvije iste osobe. Zato svakom projektu pristupamo individualno – polazeći od vaših potreba, životnih navika i karaktera prostora.',
      ),
      required: true,
    },
    {
      name: 'services',
      type: 'array',
      label: 'Usluge',
      minRows: 1,
      maxRows: 6,
      required: true,
      fields: [
        {
          type: 'row',
          fields: [
            {
              name: 'title',
              type: 'text',
              label: 'Naziv usluge',
              required: true,
            },
            {
              name: 'icon',
              type: 'select',
              label: 'Ikona',
              defaultValue: 'layers',
              required: true,
              options: [
                { label: 'Slojevi / projektiranje', value: 'layers' },
                { label: 'Žarulja / savjetovanje', value: 'lightbulb' },
                { label: 'Paket / izvedba', value: 'package' },
              ],
            },
          ],
        },
        {
          name: 'description',
          type: 'richText',
          label: 'Opis usluge',
          editor: fullLexicalEditor(),
          required: true,
        },
        {
          name: 'detail',
          type: 'text',
          label: 'Donja oznaka',
          admin: {
            description: 'Npr. Tlocrisi · Vizualizacije · Koncepti',
          },
          required: true,
        },
      ],
    },
    {
      name: 'bottomNote',
      type: 'richText',
      label: 'Završna napomena',
      editor: fullLexicalEditor(),
      defaultValue: richTextDefault(
        'Građevinski i konstrukcijski radovi nisu dio naše usluge – ali blisko surađujemo sa svim izvođačima.',
      ),
    },
  ],
}
