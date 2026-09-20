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
            text: 'Vjerujemo da dobar interijer nije samo lijep prostor, već prostor koji prirodno odgovara ljudima koji u njemu žive. U studiju ZID svaki projekt oblikujemo individualno, povezujući funkcionalnost, estetiku, prirodne materijale i pažljivo odabrane detalje u skladnu cjelinu.',
            version: 1,
          },
        ],
      },
    ],
  },
}

export const HeroUIHome: Block = {
  slug: 'heroUIHome',
  interfaceName: 'HeroUIHomeBlock',
  labels: {
    singular: 'HERO UI - naslovna',
    plural: 'HERO UI - naslovna',
  },
  fields: [
    {
      name: 'eyebrow',
      type: 'text',
      label: 'Oznaka iznad naslova',
      defaultValue: 'Studio za dizajn interijera',
      required: true,
    },
    {
      name: 'heading',
      type: 'text',
      label: 'Naslov',
      defaultValue: 'Prostori oblikovani',
      required: true,
    },
    {
      name: 'accentHeading',
      type: 'text',
      label: 'Istaknuti dio naslova',
      defaultValue: 'za život',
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
    {
      type: 'row',
      fields: [
        {
          name: 'primaryCTA',
          type: 'group',
          label: 'Primarni gumb',
          fields: [
            {
              name: 'label',
              type: 'text',
              label: 'Tekst gumba',
              defaultValue: 'Kontaktirajte nas',
              required: true,
            },
            {
              name: 'href',
              type: 'text',
              label: 'Poveznica',
              defaultValue: '/kontakt',
              required: true,
            },
          ],
        },
        {
          name: 'secondaryCTA',
          type: 'group',
          label: 'Sekundarni gumb',
          fields: [
            {
              name: 'label',
              type: 'text',
              label: 'Tekst gumba',
              defaultValue: 'Pogledajte projekte',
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
    },
    {
      name: 'slides',
      type: 'array',
      label: 'Slike slidera',
      maxRows: 8,
      admin: {
        description: 'Ako nisu dodane slike, koriste se postojeće slike 1, 2 i 3.',
      },
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Slika',
          required: true,
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'autoplay',
          type: 'checkbox',
          label: 'Automatska izmjena slika',
          defaultValue: true,
        },
        {
          name: 'slideIntervalSeconds',
          type: 'number',
          label: 'Vrijeme između slika (sekunde)',
          defaultValue: 5,
          min: 1,
          max: 30,
          admin: {
            condition: (_, siblingData) => siblingData?.autoplay !== false,
          },
        },
      ],
    },
  ],
}
