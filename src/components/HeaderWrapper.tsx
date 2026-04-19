import { getPayloadClient } from '@/lib/payload'
import Header from './Header'

export default async function HeaderWrapper() {
  const payload = await getPayloadClient()
  const headerData = await payload.findGlobal({
    slug: 'header',
    depth: 1,
  })

  // Format nav links
  const navLinks = headerData?.navLinks?.map((link) => {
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
      { href: '/faq', label: 'FAQ' },
    ]

  const phoneNumber = headerData?.phoneNumber || '+385 21 000 000'

  return <Header navLinks={navLinks} phoneNumber={phoneNumber} />
}
