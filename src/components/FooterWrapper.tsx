import { getPayloadClient } from '@/lib/payload'
import Footer from './Footer'

export default async function FooterWrapper() {
  const payload = await getPayloadClient()
  const footerData = await payload.findGlobal({
    slug: 'footer',
    depth: 1,
  })

  const navLinks = footerData?.navLinks?.map((link) => ({
    href: link.href || '',
    label: link.label || '',
  })) || [
    { href: '/', label: 'Početna' },
    { href: '/o-nama', label: 'O nama' },
    { href: '/projekti', label: 'Projekti' },
    { href: '/galerija', label: 'Galerija' },
    { href: '/blog', label: 'Blog' },
    { href: '/kontakt', label: 'Kontakt' },
  ]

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
