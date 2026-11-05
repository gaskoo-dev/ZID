import type { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'

export const Categories: CollectionConfig = {
  slug: 'categories',
  orderable: true,
  defaultSort: '_order',
  hooks: {
    afterChange: [() => { revalidatePath('/', 'layout') }],
    afterDelete: [() => { revalidatePath('/', 'layout') }],
  },
  labels: {
    singular: 'Kategorija',
    plural: 'Kategorije',
  },
  admin: {
    useAsTitle: 'title',
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Naziv kategorije',
    },
    {
      name: 'type',
      type: 'select',
      required: true,
      label: 'Pripada',
      options: [
        { label: 'Blog', value: 'blog' },
        { label: 'Projekti', value: 'project' },
        { label: 'Galerija', value: 'gallery' },
        { label: 'Oboje (Zajedničko)', value: 'both' },
      ],
      defaultValue: 'blog',
      admin: {
        description: 'Odredite gdje će ova kategorija biti dostupna za odabir.',
        position: 'sidebar',
      },
    },
  ],
}
