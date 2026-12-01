import type { Metadata } from 'next';
import './globals.css';
import { bagel, outfit } from '@/lib/fonts';
import { SmoothScroll } from '@/components/providers/SmoothScroll';
import { UIProvider } from '@/components/providers/UIProvider';
import { Nav } from '@/components/layout/Nav';
import { CartDrawer } from '@/components/layout/CartDrawer';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  metadataBase: new URL('http://localhost:3000'), // change to your domain
  title: 'Dunkly',
  openGraph: { images: ['/og/dunkly-og.jpg'], type: 'website' },
  twitter: { card: 'summary_large_image' },
};

// Adds .js immediately (before paint) so the anti-flicker CSS can hide animated
// elements; a 3s fallback reveals everything if JS/GSAP fails.
const ANTI_FLICKER = `document.documentElement.classList.add('js');setTimeout(function(){document.documentElement.classList.add('anim-ready')},3000);`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bagel.variable} ${outfit.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: ANTI_FLICKER }} />
      </head>
      <body>
        <SmoothScroll>
          <UIProvider>
            {/* .page_body */}
            <div className="bg-cream font-body text-body leading-[1.55] text-cocoa">
              <Nav />
              {/* .page_main */}
              <main className="relative overflow-x-clip">{children}</main>
              <Footer />
            </div>
            <CartDrawer />
          </UIProvider>
        </SmoothScroll>
      </body>
    </html>
  );
}
