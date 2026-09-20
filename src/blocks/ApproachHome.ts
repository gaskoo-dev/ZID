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

export const ApproachHome: Block = {
  slug: 'approachHome',
  interfaceName: 'ApproachHomeBlock',
  labels: {
    singular: 'NAŠ PRISTUP - naslovna',
    plural: 'NAŠ PRISTUP - naslovna',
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
      defaultValue: 'Naš pristup',
      required: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Naslov',
      defaultValue: 'Interijer treba izgledati dobro.',
      required: true,
    },
    {
      name: 'accentHeading',
      type: 'text',
      label: 'Istaknuti dio naslova',
      defaultValue: 'Još važnije – treba se dobro živjeti u njemu.',
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Opis',
      editor: fullLexicalEditor(),
      defaultValue: richTextDefault(
        'Dobar dizajn ne nameće se prostoru. On povezuje arhitekturu, svjetlo, materijale i osobnost ljudi koji u njemu žive, stvarajući prostor koji je funkcionalan, skladan i osoban. Zato ne slijedimo jedno estetsko pravilo niti stvaramo interijere po obrascu. Svaki projekt razvijamo kao zasebnu priču – s mjerom, osjećajem i pažnjom prema detalju.',
      ),
      required: true,
    },
    {
      name: 'values',
      type: 'array',
      label: 'Vrijednosti',
      minRows: 1,
      maxRows: 8,
      required: true,
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Vrijednost',
          required: true,
        },
      ],
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Gumb',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Tekst gumba',
          defaultValue: 'Upoznajte studio ZID',
          required: true,
        },
        {
          name: 'href',
          type: 'text',
          label: 'Poveznica',
          defaultValue: '/o-nama',
          required: true,
        },
      ],
    },
  ],
}
