import { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import { formatSlug } from '@/lib/formatSlug'
import { fullLexicalEditor } from '@/lib/fullLexicalEditor'

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'year', 'updatedAt'],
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
        revalidatePath('/projekti')
        if (doc?.slug) revalidatePath(`/projekti/${doc.slug}`)
      },
    ],
    afterDelete: [
      ({ doc }) => {
        revalidatePath('/projekti')
        if (doc?.slug) revalidatePath(`/projekti/${doc.slug}`)
      },
    ],
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Naziv projekta',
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
      name: 'category',
      type: 'relationship',
      relationTo: 'categories',
      required: true,
      label: 'Kategorija',
      filterOptions: {
        type: {
          in: ['project', 'both'],
        },
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'year',
      type: 'text',
      label: 'Godina',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'area',
      type: 'text',
      label: 'Kvadratura (npr. 85 m²)',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'location',
      type: 'text',
      label: 'Lokacija',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'style',
      type: 'text',
      label: 'Dizajnerski stil',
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
      name: 'gallery',
      type: 'array',
      label: 'Galerija projekta',
      fields: [
        {
          name: 'type',
          type: 'select',
          label: 'Tip stavke',
          defaultValue: 'image',
          options: [
            { label: 'Slika', value: 'image' },
            { label: 'Video (YouTube / Vimeo / Facebook)', value: 'video' },
          ],
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Slika',
          admin: {
            condition: (_, siblingData) => siblingData?.type !== 'video',
          },
        },
        {
          name: 'videoUrl',
          type: 'text',
          label: 'Video URL (YouTube ili Vimeo)',
          admin: {
            condition: (_, siblingData) => siblingData?.type === 'video',
            description: 'Npr. https://www.youtube.com/watch?v=... ili https://vimeo.com/... ili https://www.facebook.com/video/...',
          },
        },
      ],
    },
    {
      name: 'description',
      type: 'richText',
      editor: fullLexicalEditor(),
      label: 'Detaljni opis',
      required: true,
    },
    {
      name: 'tags',
      type: 'array',
      label: 'Oznake (Tags)',
      fields: [
        {
          name: 'tag',
          type: 'text',
          required: true,
        },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Prikaži na naslovnici',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Označite da bi se projekt prikazao u sekciji "Odabrani radovi" na naslovnoj stranici.',
      },
    },
    {
      name: 'order',
      type: 'number',
      label: 'Redoslijed prikaza',
      admin: {
        position: 'sidebar',
        description: 'Manji broj = prikazuje se prvi. Koristite za određivanje redoslijeda na naslovnici i stranici projekata.',
      },
    },
  ],
}
