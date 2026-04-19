'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'motion/react'
import Image from 'next/image'

export default function Header({
  navLinks = [],
  phoneNumber = '+385 21 000 000',
}: {
  navLinks?: { href: string; label: string }[]
  phoneNumber?: string
}) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const pathname = usePathname()
  const isHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll() // provjeri odmah pri mountu
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const html = document.documentElement
    const body = document.body

    if (menuOpen) {
      // Lock scroll robustly across browsers
      html.style.overflow = 'hidden'
      html.style.height = '100%'
      body.style.overflow = 'hidden'
      body.style.height = '100%'
      body.style.overscrollBehavior = 'none'
      body.style.touchAction = 'none'
    } else {
      // Restore scroll
      html.style.overflow = ''
      html.style.height = ''
      body.style.overflow = ''
      body.style.height = ''
      body.style.overscrollBehavior = ''
      body.style.touchAction = ''
    }

    return () => {
      html.style.overflow = ''
      html.style.height = ''
      body.style.overflow = ''
      body.style.height = ''
      body.style.overscrollBehavior = ''
      body.style.touchAction = ''
    }
  }, [menuOpen])

  const light = !scrolled && isHome

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-40 flex justify-center"
        style={{
          paddingTop: (!isHome && !scrolled) ? 0 : '1rem',
          transition: 'padding-top 0.8s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <motion.div
          initial={{
            width: '100%',
            borderRadius: 0,
            background: 'rgba(245,241,238,0)',
            borderColor: 'rgba(209,196,183,0)',
            boxShadow: '0 0px 0px rgba(78,61,54,0)',
            paddingLeft: 0,
            paddingRight: 0,
          }}
          animate={{
            width: scrolled ? '70%' : '100%',
            borderRadius: scrolled ? 999 : 0,
            background: light && !scrolled ? 'rgba(245,241,238,0)' : 'rgba(245,241,238,0.78)',
            borderColor: light && !scrolled ? 'rgba(209,196,183,0)' : 'rgba(209,196,183,0.35)',
            boxShadow: scrolled ? '0 4px 32px rgba(78,61,54,0.10)' : '0 0px 0px rgba(78,61,54,0)',
            paddingLeft: scrolled ? 32 : 0,
            paddingRight: scrolled ? 32 : 0,
          }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            backdropFilter: light && !scrolled ? 'none' : 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: light && !scrolled ? 'none' : 'blur(24px) saturate(180%)',
            borderWidth: 1,
            borderStyle: 'solid',
            maxWidth: scrolled ? 900 : undefined,
          }}
        >
          <div className={scrolled ? '' : 'container-zid'}>
            <motion.div
              className="flex items-center justify-between"
              animate={{ height: scrolled ? 60 : 76 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >

              {/* Logo */}
              <Link href="/" className="flex items-center flex-shrink-0 relative" style={{ height: scrolled ? 48 : 64, width: 72, transition: 'height 0.8s ease' }}>
                <Image
                  src="/ZID-logo.png"
                  alt="ZID — Zorana Interior Design"
                  width={72}
                  height={64}
                  priority
                  fetchPriority="high"
                  className="object-contain transition-all duration-700"
                  style={{
                    filter: light ? 'brightness(0) invert(1)' : 'none',
                    height: '100%',
                    width: 'auto',
                  }}
                />
              </Link>

              {/* Desktop nav — centered */}
              <nav className="hidden lg:flex items-center gap-6 absolute left-1/2 -translate-x-1/2">
                {navLinks.map(({ href, label }) => {
                  const normalizedHref = href.endsWith('/') && href !== '/' ? href.slice(0, -1) : href
                  const active = pathname === normalizedHref || (normalizedHref !== '/' && pathname.startsWith(`${normalizedHref}/`))
                  return (
                    <Link
                      key={href}
                      href={href}
                      className={`nav-link font-sans ${light ? 'nav-link-on-dark' : 'nav-link-on-light'} ${active ? 'active' : ''}`}
                    >
                      {label}
                    </Link>
                  )
                })}
              </nav>

              {/* Right side */}
              <div className="hidden lg:flex items-center gap-6">
                {/* Phone hint */}
                {!scrolled && (
                  <a
                    href={`tel:${phoneNumber.replace(/\s+/g, '')}`}
                    className="font-sans transition-colors duration-300"
                    style={{
                      fontSize: '0.75rem',
                      letterSpacing: '0.08em',
                      color: light ? 'rgba(255, 255, 255, 0.9)' : 'var(--text-light)',
                    }}
                  >
                    {phoneNumber}
                  </a>
                )}

                {/* CTA */}
                <Link
                  href="/kontakt"
                  className={`font-sans ${light ? 'btn-header-light' : 'btn-header-dark'}`}
                >
                  Kontakt
                </Link>
              </div>

              {/* Mobile — hamburger */}
              <button
                onClick={() => setMenuOpen(true)}
                aria-label="Otvori izbornik"
                className="lg:hidden flex flex-col justify-center items-end gap-1.5 w-10 h-10"
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}
              >
                <span style={{ display: 'block', width: 22, height: 1, background: light ? 'rgba(255,255,255,0.8)' : 'var(--text)', transition: 'all 0.3s' }} />
                <span style={{ display: 'block', width: 14, height: 1, background: light ? 'rgba(255,255,255,0.5)' : 'var(--text-light)', transition: 'all 0.3s' }} />
              </button>

            </motion.div>
          </div>
        </motion.div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 z-40"
              style={{ background: 'rgba(16,10,8,0.5)', backdropFilter: 'blur(4px)', touchAction: 'none' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setMenuOpen(false)}
            />

            {/* Panel */}
            <motion.div
              className="fixed top-0 right-0 bottom-0 z-50 flex flex-col"
              style={{
                width: 'min(340px, 90vw)',
                background: 'var(--bg-darker)',
                touchAction: 'none'
              }}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between px-8 py-6"
                style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
              >
                <Link href="/" onClick={() => setMenuOpen(false)} className="relative block" style={{ height: 40, width: 45 }}>
                  <Image
                    src="/ZID-logo.png"
                    alt="ZID"
                    width={45}
                    height={40}
                    className="object-contain"
                    style={{ filter: 'brightness(0) invert(1)', opacity: 0.9, width: 'auto', height: 'auto' }}
                  />
                </Link>
                <button
                  onClick={() => setMenuOpen(false)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgba(255,255,255,0.4)', padding: 4 }}
                >
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </button>
              </div>

              {/* Nav links */}
              <nav className="flex flex-col flex-1 px-8 pt-10 overflow-y-auto">
                {navLinks.map(({ href, label }, i) => {
                  const normalizedHref = href.endsWith('/') && href !== '/' ? href.slice(0, -1) : href
                  const active = pathname === normalizedHref || (normalizedHref !== '/' && pathname.startsWith(`${normalizedHref}/`))
                  return (
                    <motion.div
                      key={href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + i * 0.07, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Link
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center justify-between py-5 font-display font-light transition-colors duration-200"
                        style={{
                          fontSize: '1.3rem',
                          letterSpacing: '-0.01em',
                          color: active ? '#CDB9AF' : 'rgba(255,255,255,0.75)',
                          borderBottom: '1px solid rgba(255,255,255,0.05)',
                        }}
                      >
                        {label}
                        {active && (
                          <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#CDB9AF', flexShrink: 0 }} />
                        )}
                      </Link>
                    </motion.div>
                  )
                })}
              </nav>

              {/* Bottom */}
              <div className="px-8 pb-10 pt-6 flex flex-col gap-3">
                <p className="font-sans" style={{ fontSize: '0.6875rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)' }}>
                  Kontaktirajte nas
                </p>
                <a href={`tel:${phoneNumber.replace(/\s+/g, '')}`} className="font-display font-light" style={{ fontSize: '1.2rem', color: 'rgba(255,255,255,0.6)', letterSpacing: '-0.01em' }}>
                  {phoneNumber}
                </a>
                <Link
                  href="/kontakt"
                  onClick={() => setMenuOpen(false)}
                  className="font-sans text-center transition-opacity duration-200 hover:opacity-80 mt-2"
                  style={{
                    background: 'var(--brand-dark)',
                    color: 'white',
                    padding: '0.875rem',
                    borderRadius: '0.625rem',
                    fontSize: '0.8125rem',
                    fontWeight: 500,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                  }}
                >
                  Kontaktiraj nas
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
