import type { TextField } from 'payload'
import { formatSlug } from './formatSlug'

// Use Payload's native lock/unlock UI with the existing slug schema and hooks.
export function slugField(): TextField {
  return {
    name: 'slug',
    type: 'text',
    label: 'Slug',
    required: true,
    unique: true,
    index: true,
    admin: {
      position: 'sidebar',
      components: {
        Field: {
          path: '@payloadcms/next/client#SlugField',
          clientProps: { useAsSlug: 'title' },
        },
      },
    },
    custom: {
      slugify: ({ valueToSlugify }: { valueToSlugify?: unknown }) => formatSlug(valueToSlugify),
    },
  }
}
