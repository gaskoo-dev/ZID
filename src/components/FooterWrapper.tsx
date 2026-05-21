import { getPayloadClient } from '@/lib/payload'
import Footer from './Footer'

function withUslugeLink(navLinks: { href: string; label: string }[]) {
  let links = navLinks

  if (!links.some((link) => link.href === '/usluge')) {
    const projektiIndex = links.findIndex((link) => link.href === '/projekti')
    const insertIndex = projektiIndex >= 0 ? projektiIndex : links.length

    links = [
      ...links.slice(0, insertIndex),
      { href: '/usluge', label: 'Usluge' },
      ...links.slice(insertIndex),
    ]
  }

  if (!links.some((link) => link.href === '/faq')) {
    const kontaktIndex = links.findIndex((link) => link.href === '/kontakt')
    const insertIndex = kontaktIndex >= 0 ? kontaktIndex : links.length

    links = [
      ...links.slice(0, insertIndex),
      { href: '/faq', label: 'FAQ' },
      ...links.slice(insertIndex),
    ]
  }

  return links
}

export default async function FooterWrapper() {
  const payload = await getPayloadClient()
  const footerData = await payload.findGlobal({
    slug: 'footer',
    depth: 1,
  })

  const navLinks = withUslugeLink(footerData?.navLinks?.map((link) => ({
    href: link.href || '',
    label: link.label || '',
  })) || [
    { href: '/', label: 'Početna' },
    { href: '/o-nama', label: 'O nama' },
    { href: '/projekti', label: 'Projekti' },
    { href: '/galerija', label: 'Galerija' },
    { href: '/blog', label: 'Blog' },
    { href: '/faq', label: 'FAQ' },
    { href: '/kontakt', label: 'Kontakt' },
  ])

  const socialLinks = footerData?.socialLinks?.map((s) => ({
    platform: s.platform,
    href: s.url,
  })) || [
    { platform: 'Instagram', href: 'https://www.instagram.com/zidinterijeri/' },
    { platform: 'Facebook', href: 'https://web.facebook.com/profile.php?id=61570621446222' },
  ]

  const address = footerData?.address || 'Split, Hrvatska'
  const email = footerData?.email || 'info@zidinterijeri.hr'

  return <Footer navLinks={navLinks} socialLinks={socialLinks} address={address} email={email} />
}
