export const ease = [0.16, 1, 0.3, 1] as const

/** Section / block entrance — fade + rise */
export const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 1.2, ease } },
}

export const fadeUpFast = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease } },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1.0 } },
}

/** Large image block — clip-path wipe from bottom to top */
export const revealUp = {
  hidden: { clipPath: 'inset(100% 0 0 0)' },
  visible: { clipPath: 'inset(0% 0 0 0)', transition: { duration: 1.6, ease } },
}

/** Stagger containers */
export const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18 } },
}

export const staggerFast = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

/** Hero stagger — delayed start to let the image load first */
export const staggerHero = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.2, delayChildren: 0.3 } },
}
