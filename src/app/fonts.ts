import localFont from 'next/font/local'

export const nourd = localFont({
  src: [
    { path: './fonts/Nourd-Regular.woff', weight: '400', style: 'normal' },
    { path: './fonts/Nourd-SemiBold.woff', weight: '600', style: 'normal' },
  ],
  variable: '--font-nourd',
  display: 'swap',
  fallback: ['Outfit', 'Urbanist', 'system-ui', 'sans-serif'],
})
