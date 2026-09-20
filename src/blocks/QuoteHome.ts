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

const defaultQuote =
  'Dom je više od prostora koji nas okružuje. To je mjesto kojem se vraćamo, u kojem živimo svoju svakodnevicu i stvaramo uspomene. Zato vjerujem da svaki interijer treba prije svega pripadati ljudima koji u njemu žive.'

export const QuoteHome: Block = {
  slug: 'quoteHome',
  interfaceName: 'QuoteHomeBlock',
  labels: {
    singular: 'CITAT - naslovna',
    plural: 'CITATI - naslovna',
  },
  fields: [
    {
      name: 'quoteContent',
      type: 'richText',
      label: 'Citat',
      editor: fullLexicalEditor(),
      defaultValue: richTextDefault(defaultQuote),
      required: true,
    },
    {
      name: 'quote',
      type: 'textarea',
      label: 'Stari citat',
      admin: {
        hidden: true,
      },
    },
    {
      name: 'author',
      type: 'text',
      label: 'Ime',
      defaultValue: 'Zorana',
      required: true,
    },
    {
      name: 'role',
      type: 'text',
      label: 'Uloga',
      defaultValue: 'dizajnerica interijera',
      required: true,
    },
  ],
}
