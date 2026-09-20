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

export const ProjectsHome: Block = {
  slug: 'projectsHome',
  interfaceName: 'ProjectsHomeBlock',
  labels: {
    singular: 'ODABRANI RADOVI - naslovna',
    plural: 'ODABRANI RADOVI - naslovna',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Oznaka iznad naslova',
      defaultValue: 'PROJEKTI',
      required: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Naslov',
      defaultValue: 'Prostori koje smo oblikovali',
      required: true,
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Opis',
      editor: fullLexicalEditor(),
      defaultValue: richTextDefault(
        'Svaki projekt počinje drugačijom pričom, ali s istim ciljem – stvoriti prostor koji je funkcionalan, estetski skladan i autentičan ljudima kojima pripada.',
      ),
      required: true,
    },
    {
      name: 'projectLimit',
      type: 'number',
      label: 'Broj prikazanih projekata',
      defaultValue: 3,
      min: 1,
      max: 12,
      required: true,
      admin: {
        description: 'Odaberite koliko će se istaknutih projekata prikazati na naslovnoj stranici (1–12).',
      },
    },
    {
      name: 'cta',
      type: 'group',
      label: 'Poveznica',
      fields: [
        {
          name: 'label',
          type: 'text',
          label: 'Tekst poveznice',
          defaultValue: 'Pogledajte projekte →',
          required: true,
        },
        {
          name: 'href',
          type: 'text',
          label: 'Poveznica',
          defaultValue: '/projekti',
          required: true,
        },
      ],
    },
  ],
}
