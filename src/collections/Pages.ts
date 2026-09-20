import { CollectionConfig } from 'payload'
import { revalidatePath } from 'next/cache'
import { formatSlug } from '@/lib/formatSlug'
import { HeroUIHome } from '@/blocks/HeroUIHome'
import { ServicesHome } from '@/blocks/ServicesHome'
import { ApproachHome } from '@/blocks/ApproachHome'
import { QuoteHome } from '@/blocks/QuoteHome'
import { ProjectsHome } from '@/blocks/ProjectsHome'
import { TestimonialsHome } from '@/blocks/TestimonialsHome'
import { FaqHome } from '@/blocks/FaqHome'
import { CtaHome } from '@/blocks/CtaHome'
import { SubpageHero } from '@/blocks/SubpageHero'
import { AboutZorana } from '@/blocks/AboutZorana'
import { AboutApproach } from '@/blocks/AboutApproach'
import { SubpageCta } from '@/blocks/SubpageCta'
import { ServicesPageContent } from '@/blocks/ServicesPageContent'
import { ContactInfo } from '@/blocks/ContactInfo'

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
      ({ doc, context }) => {
        if (context.skipRevalidate) return
        if (doc?.slug) revalidatePath(`/${doc.slug}`)
        revalidatePath('/')
      },
    ],
    afterDelete: [
      ({ doc, context }) => {
        if (context.skipRevalidate) return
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
      name: 'layout',
      type: 'blocks',
      label: 'Blokovi stranice',
      blocks: [HeroUIHome, ServicesHome, ApproachHome, QuoteHome, ProjectsHome, TestimonialsHome, FaqHome, CtaHome, SubpageHero, AboutZorana, AboutApproach, SubpageCta, ServicesPageContent, ContactInfo],
      admin: {
        description: 'Sadržaj stranice složen od dostupnih blokova.',
      },
    },
  ],
}
