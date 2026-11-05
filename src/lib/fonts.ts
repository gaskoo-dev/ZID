import localFont from 'next/font/local'

// Keep fonts local so development and production builds need no Google Fonts requests.
export const bodoniModa = localFont({
  src: [
    { path: '../fonts/BodoniModa-400-normal.ttf', weight: '400', style: 'normal' },
    { path: '../fonts/BodoniModa-500-normal.ttf', weight: '500', style: 'normal' },
    { path: '../fonts/BodoniModa-600-normal.ttf', weight: '600', style: 'normal' },
    { path: '../fonts/BodoniModa-700-normal.ttf', weight: '700', style: 'normal' },
    { path: '../fonts/BodoniModa-400-italic.ttf', weight: '400', style: 'italic' },
    { path: '../fonts/BodoniModa-500-italic.ttf', weight: '500', style: 'italic' },
    { path: '../fonts/BodoniModa-600-italic.ttf', weight: '600', style: 'italic' },
    { path: '../fonts/BodoniModa-700-italic.ttf', weight: '700', style: 'italic' },
  ],
  variable: '--font-fraunces',
  adjustFontFallback: 'Times New Roman',
  display: 'swap',
})

export const poppins = localFont({
  src: [
    { path: '../fonts/Poppins-Light.ttf', weight: '300', style: 'normal' },
    { path: '../fonts/Poppins-Regular.ttf', weight: '400', style: 'normal' },
    { path: '../fonts/Poppins-Medium.ttf', weight: '500', style: 'normal' },
    { path: '../fonts/Poppins-SemiBold.ttf', weight: '600', style: 'normal' },
  ],
  variable: '--font-dm-sans',
  display: 'swap',
})
