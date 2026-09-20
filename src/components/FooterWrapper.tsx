import { getMediaUrl, getPayloadClient } from '@/lib/payload'
import Footer from './Footer'

export default async function FooterWrapper() {
  const payload = await getPayloadClient()
  const footerData = await payload.findGlobal({
    slug: 'footer',
    depth: 1,
  })

  return <Footer content={footerData} logoUrl={getMediaUrl(footerData.logo)} />
}
