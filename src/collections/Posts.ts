import { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import { formatSlug } from '@/lib/formatSlug'
import { slugField } from '@/lib/slugField'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

export const Posts: CollectionConfig = {
  slug: 'posts',
  orderable: true,
  defaultSort: '_order',
  labels: {
    singular: 'Blog post',
    plural: 'Blog posts',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'date', 'updatedAt'],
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
        revalidatePath('/', 'layout')
        revalidatePath('/blog')
        if (doc?.slug) revalidatePath(`/blog/${doc.slug}`)
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidatePath('/', 'layout')
        revalidatePath('/blog')
        if (doc?.slug) revalidatePath(`/blog/${doc.slug}`)
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Naslov članka',
    },
    slugField(),
    {
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      label: 'Kategorija',
      filterOptions: {
        type: {
          in: ['blog', 'both'],
        },
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'date',
      type: 'date',
      required: true,
      label: 'Datum objave',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'img',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Naslovna slika',
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Istaknuti članak',
      defaultValue: false,
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'content',
      type: 'richText',
      editor: fullLexicalEditor(),
      label: 'Sadržaj članka',
      required: true,
    },
  ],
}
