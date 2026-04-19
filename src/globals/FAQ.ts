import type { GlobalConfig } from 'payload'

export const FAQ: GlobalConfig = {
  slug: 'faq',
  label: 'FAQ stranica',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'faqGroups',
      type: 'array',
      label: 'Grupe pitanja',
      minRows: 1,
      admin: {
        description: 'Svaka grupa ima naziv kategorije i listu pitanja s odgovorima.',
      },
      fields: [
        {
          name: 'category',
          type: 'text',
          label: 'Naziv kategorije',
          required: true,
        },
        {
          name: 'items',
          type: 'array',
          label: 'Pitanja i odgovori',
          minRows: 1,
          fields: [
            {
              name: 'question',
              type: 'text',
              label: 'Pitanje',
              required: true,
            },
            {
              name: 'answer',
              type: 'textarea',
              label: 'Odgovor',
              required: true,
            },
          ],
        },
      ],
    },
  ],
}
