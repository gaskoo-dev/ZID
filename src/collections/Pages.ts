import { CollectionConfig } from 'payload'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { revalidatePath } from 'next/cache'
import { formatSlug } from '@/lib/formatSlug'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', 'updatedAt'],
  },
  access: {
    read: () => true,
    create: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data?.title) {
          data.slug = formatSlug(data.slug || data.title)
        }

        return data
      },
    ],
    afterChange: [
      ({ doc }) => {
        if (doc?.slug) revalidatePath(`/${doc.slug}`)
        revalidatePath('/')
      },
    ],
    afterDelete: [
      ({ doc }) => {
        if (doc?.slug) revalidatePath(`/${doc.slug}`)
        revalidatePath('/')
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Naziv stranice',
    },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor({}),
      label: 'Glavni sadržaj stranice',
    },
  ],
}
