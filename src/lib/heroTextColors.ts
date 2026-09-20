export const heroTextColorOptions = {
  white: {
    label: 'Bijela',
    css: { color: 'var(--theme-text)' },
  },
  accent: {
    label: 'Bež akcentna',
    css: { color: 'var(--theme-text)' },
  },
  brand: {
    label: 'Smeđa brenda',
    css: { color: 'var(--theme-text)' },
  },
  gray: {
    label: 'Svijetlosiva',
    css: { color: 'var(--theme-text)' },
  },
  mutedGray: {
    label: 'Prigušena siva',
    css: { color: 'var(--theme-text)' },
  },
  black: {
    label: 'Crna',
    css: { color: 'var(--theme-text)' },
  },
} as const

export type HeroTextColor = keyof typeof heroTextColorOptions

const heroFrontendTextColors: Record<HeroTextColor, string> = {
  white: '#FFFFFF',
  accent: '#CDB9AF',
  brand: '#604A41',
  gray: '#D9D4D1',
  mutedGray: '#8A8482',
  black: '#111111',
}

export function getHeroTextColor(value: unknown) {
  if (typeof value !== 'string' || !(value in heroTextColorOptions)) return undefined

  return heroFrontendTextColors[value as HeroTextColor]
}
