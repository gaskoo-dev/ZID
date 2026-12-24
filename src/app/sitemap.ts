import type { MetadataRoute } from 'next'
import { getPayloadClient } from '../lib/payload'
import { SITE_URL } from '../lib/constants'

async function fetchAllDocs<T extends { slug: string; updatedAt: string }>(
  payload: Awaited<ReturnType<typeof getPayloadClient>>,
  collection: 'projects' | 'posts',
): Promise<T[]> {
  const pageSize = 100
  let page = 1
  const all: T[] = []
  while (true) {
    const result = await payload.find({
      collection,
      limit: pageSize,
      page,
      select: { slug: true, updatedAt: true },
    })
    all.push(...(result.docs as unknown as T[]))
    if (!result.hasNextPage) break
    page++
  }
  return all
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_URL

  let projectDocs: { slug: string; updatedAt: string }[] = []
  let postDocs: { slug: string; updatedAt: string }[] = []

  try {
    const payload = await getPayloadClient()
    ;[projectDocs, postDocs] = await Promise.all([
      fetchAllDocs<{ slug: string; updatedAt: string }>(payload, 'projects'),
      fetchAllDocs<{ slug: string; updatedAt: string }>(payload, 'posts'),
    ])
  } catch {
    // DB not available during build
  }

  const staticPages = [
    '',
    '/o-nama',
    '/usluge',
    '/kontakt',
    '/galerija',
    '/projekti',
    '/blog',
    '/faq',
    '/pravila-privatnosti',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1.0 : 0.8,
  }))

  const projectPages = projectDocs.map((doc) => ({
    url: `${baseUrl}/projekti/${doc.slug}`,
    lastModified: new Date(doc.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  const postPages = postDocs.map((doc) => ({
    url: `${baseUrl}/blog/${doc.slug}`,
    lastModified: new Date(doc.updatedAt),
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }))

  return [...staticPages, ...projectPages, ...postPages]
}
