'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Mail, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import type { Footer as FooterGlobal } from '../../payload-types'
import { ease } from '@/lib/animations'
import LexicalContent from '@/components/LexicalContent'

const getSocialIcon = (platform: string) => {
  if (platform === 'Facebook') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    )
  }
  if (platform === 'LinkedIn') {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Footer({ content, logoUrl }: { content: FooterGlobal; logoUrl: string }) {
  const copyright = content.copyrightText.replace('{year}', String(new Date().getFullYear()))

  return (
    <footer style={{ background: 'var(--bg-darker)' }}>
      <div style={{ height: 1, background: 'linear-gradient(90deg, transparent, rgba(182,157,144,0.3) 40%, rgba(182,157,144,0.3) 60%, transparent)' }} />

      <div className="container-zid pt-16 pb-12 md:pt-20 md:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease }}
          >
            {logoUrl && (
              <Link href={content.logoHref} className="inline-flex mb-7 relative" style={{ height: 116, width: 128 }}>
                <Image
                  src={logoUrl}
                  alt={content.logoAlt}
                  fill
                  sizes="128px"
                  className="object-contain"
                  style={{ filter: 'brightness(0) invert(1)', opacity: 0.85 }}
                />
              </Link>
            )}

            <LexicalContent
              content={content.brandDescriptionContent}
              className="footer-richtext mb-8 max-w-xs"
            />

            <div className="flex items-center gap-2">
              {(content.socialLinks ?? []).map(({ url, platform }) => (
                <motion.a
                  key={`${platform}-${url}`}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: 'rgba(255,255,255,0.05)', color: 'rgba(255,255,255,0.5)', border: '1px solid rgba(255,255,255,0.07)' }}
                  whileHover={{ scale: 1.08, backgroundColor: 'rgba(182,157,144,0.15)', color: 'var(--brand-light)' }}
                  transition={{ duration: 0.2 }}
                  aria-label={platform}
                >
                  {getSocialIcon(platform)}
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.08 }}
          >
            <p className="font-sans font-medium mb-6 uppercase" style={{ fontSize: '0.625rem', color: 'var(--brand)', letterSpacing: '0.2em' }}>
              {content.contactHeading}
            </p>
            <div className="flex flex-col gap-3">
              {[
                { icon: MapPin, text: content.address },
                { icon: Mail, text: content.email },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-2.5">
                  <Icon size={13} style={{ color: 'var(--brand)', flexShrink: 0, marginTop: 2 }} />
                  <span className="font-sans" style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.4)', lineHeight: 1.5 }}>{text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.1 }}
          >
            <p className="font-sans font-medium mb-6 uppercase" style={{ fontSize: '0.625rem', color: 'var(--brand)', letterSpacing: '0.2em' }}>
              {content.navigationHeading}
            </p>
            <ul className="flex flex-col gap-2.5">
              {content.navLinks.map(({ href, label }, index) => (
                <motion.li
                  key={`${href}-${label}`}
                  initial={{ opacity: 0, x: -6 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, ease, delay: 0.1 + index * 0.05 }}
                >
                  <Link
                    href={href}
                    className="font-sans transition-colors duration-200"
                    style={{ fontSize: '0.9375rem', color: 'rgba(255,255,255,0.45)' }}
                    onMouseEnter={(event) => (event.currentTarget.style.color = 'rgba(255,255,255,0.85)')}
                    onMouseLeave={(event) => (event.currentTarget.style.color = 'rgba(255,255,255,0.45)')}
                  >
                    {label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease, delay: 0.2 }}
          >
            <p className="font-sans font-medium mb-6 uppercase" style={{ fontSize: '0.625rem', color: 'var(--brand)', letterSpacing: '0.2em' }}>
              {content.ctaHeading}
            </p>
            <p className="font-display font-light mb-6" style={{ fontSize: '1.5rem', color: 'rgba(255,255,255,0.75)', lineHeight: 1.3, letterSpacing: '-0.015em' }}>
              {content.ctaTitle}<br />
              <em style={{ color: 'var(--brand-light)' }}>{content.ctaAccentTitle}</em>
            </p>
            <Link href={content.ctaButton.href} className="btn btn-primary" style={{ borderRadius: '0.5rem', fontSize: '0.875rem' }}>
              {content.ctaButton.label}
            </Link>
          </motion.div>
        </div>
      </div>

      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container-zid py-5 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="font-sans" style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>
            {copyright}
          </p>
          <Link
            href={content.privacyLink.href}
            className="font-sans transition-colors hover:text-white/100"
            style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.8)' }}
          >
            {content.privacyLink.label}
          </Link>
        </div>
      </div>
    </footer>
  )
}
