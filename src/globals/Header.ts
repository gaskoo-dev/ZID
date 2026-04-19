import type { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header (Navigacija)',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'phoneNumber',
      type: 'text',
      label: 'Broj telefona',
      defaultValue: '+385 21 000 000',
      required: true,
      validate: (val: string | null | undefined) => {
        if (!val) return 'Broj telefona je obavezan'
        return /^[\+\d\s\(\)\-]+$/.test(val) || 'Neispravni format broja telefona'
      },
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
