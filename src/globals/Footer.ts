import { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer (Podnožje)',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'address',
      type: 'text',
      label: 'Adresa',
      defaultValue: 'Split, Hrvatska',
      required: true,
    },
    {
      name: 'email',
      type: 'text',
      label: 'Email adresa',
      defaultValue: 'info@zidinterijeri.hr',
      required: true,
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Društvene mreže',
      fields: [
        {
          name: 'platform',
          type: 'select',
          label: 'Platforma',
          required: true,
          options: [
            { label: 'Instagram', value: 'Instagram' },
            { label: 'Facebook', value: 'Facebook' },
            { label: 'LinkedIn', value: 'LinkedIn' },
            { label: 'Ostalo', value: 'Ostalo' },
          ],
        },
        {
          name: 'url',
          type: 'text',
          label: 'URL Link',
          required: true,
          validate: (val: string | null | undefined) => {
            if (!val) return 'URL je obavezan'
            const lower = val.toLowerCase()
            const blocked = ['javascript:', 'data:', 'vbscript:', 'file:']
            if (blocked.some((p) => lower.startsWith(p))) return 'Ovaj tip URL-a nije dopušten'
            return true
          },
        },
      ],
    },
    {
      name: 'navLinks',
      type: 'array',
      label: 'Navigacijski linkovi',
      minRows: 1,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
          label: 'Tekst linka (npr. Početna)',
        },
        {
          name: 'href',
          type: 'text',
          required: true,
          label: 'URL putanja (npr. /projekti)',
          validate: (val: string | null | undefined) => {
            if (!val) return 'URL putanja je obavezna'
            const lower = val.toLowerCase()
            const blocked = ['javascript:', 'data:', 'vbscript:', 'file:']
            if (blocked.some((p) => lower.startsWith(p))) return 'Ovaj tip URL-a nije dopušten'
            return true
          },
        },
      ],
    },
  ],
}
