'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { ArrowLeft, Compass, MoveUpRight } from 'lucide-react'
import { Bodoni_Moda, Poppins } from 'next/font/google'
import './globals.css'

const bodoniModa = Bodoni_Moda({
  subsets: ['latin-ext'],
  variable: '--font-fraunces',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  display: 'swap',
})

const poppins = Poppins({
  subsets: ['latin-ext'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600'],
  display: 'swap',
})

export default function NotFound() {
  const [isHovered, setIsHovered] = useState(false)

  // Parallax effects
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 150 }
  useSpring(mouseX, springConfig)
  useSpring(mouseY, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      const xPct = (clientX / innerWidth - 0.5) * 50
      const yPct = (clientY / innerHeight - 0.5) * 50
      mouseX.set(xPct)
      mouseY.set(yPct)
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  return (
    <html lang="hr" className={`${bodoniModa.variable} ${poppins.variable}`} suppressHydrationWarning data-scroll-behavior="smooth">
      <body className="antialiased">
        <div className="bg-[#FAF7F5] selection:bg-[#B69D90]/30 relative min-h-screen flex flex-col items-center justify-center p-6 overflow-hidden">
          {/* Decorative Blur Orbs */}
          <div
            className="absolute top-1/4 -left-20 w-96 h-96 rounded-full blur-[120px] opacity-20 pointer-events-none"
            style={{ background: 'rgba(182, 157, 144, 1)' }}
          />
          <div
            className="absolute bottom-1/4 -right-20 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
            style={{ background: 'rgba(78, 61, 54, 1)' }}
          />

          {/* Main Composition */}
          <div className="relative flex flex-col items-center justify-center text-center z-10 w-full max-w-5xl">

            {/* Artistic Element: The "Abstract 404" */}
            <div className="relative mb-2 md:mb-0">
              <motion.div
                className="flex items-center justify-center leading-none select-none pointer-events-none"
                style={{
                  fontFamily: 'var(--font-fraunces)',
                  fontSize: 'clamp(12rem, 35vw, 24rem)',
                  fontWeight: 500,
                  color: '#4E3D36',
                  letterSpacing: '-0.04em'
                }}
              >
                <span>4</span>

                {/* The "Zero" - An abstract architectural ring */}
                <div className="relative mx-[-0.05em] flex items-center justify-center w-[0.8em] h-[0.8em]">
                  <motion.div
                    className="absolute inset-0 rounded-full border-[1.5px] border-[#B69D90]/30"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
                  />
                  <motion.div
                    className="absolute inset-[15%] rounded-full border-[1px] border-[#4E3D36]/10"
                    animate={{ rotate: -360 }}
                    transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                  />
                  <div
                    className="w-4 h-4 rounded-full bg-[#B69D90]"
                    style={{ boxShadow: '0 0 20px rgba(182, 157, 144, 0.5)' }}
                  />
                </div>

                <span>4</span>
              </motion.div>

              {/* Floating Tagline */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pt-32 md:pt-48">
                <p className="font-sans uppercase tracking-[0.4em] text-[#8E766B]/60 text-[0.625rem] md:text-[0.75rem] font-medium">
                  Space not defined
                </p>
              </div>
            </div>

            {/* Messaging Section */}
            <motion.div
              className="relative max-w-lg mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="h-[1px] w-8 bg-[#B69D90]/40" />
                <Compass className="text-[#B69D90]" size={18} />
                <div className="h-[1px] w-8 bg-[#B69D90]/40" />
              </div>

              <h1 className="font-display text-[#4E3D36] text-4xl md:text-6xl mb-8 leading-tight">
                Čini se da ste <br />
                <em className="font-display italic text-[#8E766B]">zalutali</em>
              </h1>

              <p className="font-sans font-light text-[#5C4D46] mb-12 leading-relaxed text-lg px-4 opacity-80">
                Stranica koju tražite privremeno je nedostupna ili je njezina estetika premještena na drugu lokaciju.
              </p>

              <div className="flex flex-col sm:flex-row gap-5 items-center justify-center px-4">
                <Link
                  href="/"
                  className="group relative overflow-hidden bg-[#4E3D36] text-white px-10 py-5 rounded-full transition-all duration-500 hover:shadow-[0_10px_30px_rgba(78,61,54,0.2)]"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <div className="relative z-10 flex items-center gap-3">
                    <ArrowLeft size={18} className="transition-transform duration-500 group-hover:-translate-x-1" />
                    <span className="font-sans font-medium text-sm tracking-wide">Povratak na početnu</span>
                  </div>
                  <motion.div
                    className="absolute inset-0 bg-[#604A41]"
                    initial={{ x: '-100%' }}
                    animate={{ x: isHovered ? '0%' : '-100%' }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                  />
                </Link>

                <Link
                  href="/kontakt"
                  className="flex items-center gap-2 group text-[#4E3D36] font-sans font-medium text-sm tracking-wide hover:text-[#8E766B] transition-colors"
                >
                  Kontaktiraj nas
                  <MoveUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </Link>
              </div>
            </motion.div>
          </div>

          <div
            className="absolute bottom-10 left-10 flex items-center gap-4"
          >
            <div className="w-8 h-[1px] bg-[#B69D90]/50" />
            <span className="font-sans text-[0.625rem] text-[#8E766B] uppercase tracking-widest font-medium">ZID Interior Design — 2026</span>
          </div>

          <div className="absolute top-10 right-10 w-24 h-24 border-t border-r border-[#B69D90]/20" />
        </div>
      </body>
    </html>
  )
}
