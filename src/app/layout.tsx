import type { Metadata, Viewport } from 'next';
import { Outfit, Chakra_Petch } from 'next/font/google';
import { Providers } from './providers';
import { site } from '@/data/site';
import './globals.css';

// Fonts are downloaded at build time and served from our own domain
// (no request to Google Fonts, no render-blocking stylesheet).
const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});
const chakraPetch = Chakra_Petch({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-chakra-petch',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: '%s | M-FORM',
  },
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: site.name,
    locale: 'en_IN',
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: 'summary_large_image',
    title: site.title,
    description: site.description,
  },
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png', sizes: '512x512' }],
    apple: '/favicon.png',
  },
  category: 'construction',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: site.themeColor,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${outfit.variable} ${chakraPetch.variable}`}>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
