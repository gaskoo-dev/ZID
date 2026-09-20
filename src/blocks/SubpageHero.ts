import type { Block } from 'payload'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

const defaultDescription = {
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
            text: 'Interijer počinje atmosferom',
            version: 1,
          },
        ],
      },
    ],
  },
}

export const SubpageHero: Block = {
  slug: 'subpageHero',
  interfaceName: 'SubpageHeroBlock',
  labels: {
    singular: 'HERO UI - podstranice',
    plural: 'HERO UI - podstranice',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Oznaka iznad naslova',
      defaultValue: 'Saznajte više',
      required: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Naslov',
      defaultValue: 'O',
      required: true,
    },
    {
      name: 'accentHeading',
      type: 'text',
      label: 'Istaknuti dio naslova',
      defaultValue: 'nama',
      required: true,
      admin: {
        description: 'Prikazuje se u akcentnoj boji i kurzivu.',
      },
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Opis',
      editor: fullLexicalEditor(),
      defaultValue: defaultDescription,
      required: true,
    },
  ],
}
