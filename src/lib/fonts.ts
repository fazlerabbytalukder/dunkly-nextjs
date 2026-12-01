import localFont from 'next/font/local';

export const bagel = localFont({
  src: '../fonts/BagelFatOne-Regular.woff2',
  weight: '400',
  style: 'normal',
  display: 'swap',
  variable: '--font-bagel',
});

export const outfit = localFont({
  src: [
    { path: '../fonts/Outfit-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/Outfit-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/Outfit-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/Outfit-700.woff2', weight: '700', style: 'normal' },
    { path: '../fonts/Outfit-800.woff2', weight: '800', style: 'normal' },
  ],
  display: 'swap',
  variable: '--font-outfit',
});
