import { getPayloadClient } from '@/lib/payload'
import Header from './Header'

function withUslugeLink(navLinks: { href: string; label: string }[]) {
  const linksWithoutFaq = navLinks.filter((link) => link.href !== '/faq')

  if (linksWithoutFaq.some((link) => link.href === '/usluge')) return linksWithoutFaq

  const projektiIndex = linksWithoutFaq.findIndex((link) => link.href === '/projekti')
  const insertIndex = projektiIndex >= 0 ? projektiIndex : linksWithoutFaq.length

  return [
    ...linksWithoutFaq.slice(0, insertIndex),
    { href: '/usluge', label: 'Usluge' },
    ...linksWithoutFaq.slice(insertIndex),
  ]
}

export default async function HeaderWrapper() {
  const payload = await getPayloadClient()
  const headerData = await payload.findGlobal({
    slug: 'header',
    depth: 1,
  })

  // Format nav links
  const navLinks = withUslugeLink(headerData?.navLinks?.map((link) => {
    let href = link.href || ''
    if (href && !href.startsWith('http') && !href.startsWith('/')) {
      href = `/${href}`
    }
    return {
      href,
      label: link.label || '',
    }
  }) || [
      { href: '/', label: 'Početna' },
      { href: '/o-nama', label: 'O nama' },
      { href: '/projekti', label: 'Projekti' },
      { href: '/galerija', label: 'Galerija' },
      { href: '/blog', label: 'Blog' },
    ])

  const phoneNumber = headerData?.phoneNumber || '+385 21 000 000'

  return <Header navLinks={navLinks} phoneNumber={phoneNumber} />
}
