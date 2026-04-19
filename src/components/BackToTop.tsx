'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Povratak na vrh"
          className="fixed bottom-8 right-8 z-50 flex items-center justify-center transition-opacity hover:opacity-70"
          style={{
            width: 44,
            height: 44,
            borderRadius: '50%',
            background: 'var(--bg-dark)',
            color: 'var(--brand-light)',
            border: '1px solid var(--border-dark)',
            boxShadow: '0 4px 20px rgba(0,0,0,0.25)',
          }}
        >
          <ArrowUp size={18} strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
