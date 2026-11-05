import type { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'

export const Gallery: CollectionConfig = {
    slug: 'gallery',
    orderable: true,
    defaultSort: '_order',
    labels: {
        singular: 'Galerija stavka',
        plural: 'Galerija',
    },
    admin: {
        useAsTitle: 'alt',
        defaultColumns: ['alt', 'category', 'updatedAt'],
    },
    access: {
        read: () => true,
        create: ({ req }) => Boolean(req.user),
        update: ({ req }) => Boolean(req.user),
        delete: ({ req }) => Boolean(req.user),
    },
    hooks: {
        afterChange: [() => { revalidatePath('/galerija') }],
        afterDelete: [() => { revalidatePath('/galerija') }],
    },
    fields: [
        {
            name: 'image',
            type: 'upload',
            relationTo: 'media',
            required: true,
            label: 'Slika',
        },
        {
            name: 'alt',
            type: 'text',
            required: true,
            label: 'Alt tekst (opis slike)',
        },
        {
            name: 'category',
            type: 'relationship',
            relationTo: 'categories',
            required: true,
            label: 'Kategorija',
            filterOptions: {
                type: {
                    in: ['gallery', 'both'],
                },
            },
            admin: {
                position: 'sidebar',
            },
        },
    ],
}
