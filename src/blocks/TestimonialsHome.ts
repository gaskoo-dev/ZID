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

export const TestimonialsHome: Block = {
  slug: 'testimonialsHome',
  interfaceName: 'TestimonialsHomeBlock',
  labels: {
    singular: 'ISKUSTVA - naslovna',
    plural: 'ISKUSTVA - naslovna',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Oznaka iznad naslova',
      defaultValue: 'ISKUSTVA',
      required: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Naslov',
      defaultValue: 'Klijenti o suradnji sa ZID-om',
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Uvodni opis',
      editor: fullLexicalEditor(),
      defaultValue: richTextDefault(
        'Najvažniji rezultat svakog projekta nije samo lijep interijer, već prostor u kojem se njegovi vlasnici osjećaju potpuno svojima.',
      ),
      required: true,
    },
    {
      name: 'testimonials',
      type: 'array',
      label: 'Iskustva klijenata',
      minRows: 1,
      maxRows: 20,
      required: true,
      fields: [
        {
          name: 'name',
          type: 'text',
          label: 'Ime klijenta',
          required: true,
        },
        {
          name: 'location',
          type: 'text',
          label: 'Lokacija',
          required: true,
        },
        {
          name: 'rating',
          type: 'number',
          label: 'Ocjena',
          defaultValue: 5,
          min: 1,
          max: 5,
          required: true,
        },
        {
          name: 'quote',
          type: 'richText',
          label: 'Citat',
          editor: fullLexicalEditor(),
          required: true,
        },
      ],
    },
    {
      name: 'autoplaySeconds',
      type: 'number',
      label: 'Automatska izmjena (sekunde)',
      defaultValue: 5,
      min: 2,
      max: 30,
      required: true,
    },
  ],
}
