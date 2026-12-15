import type { Metadata, Viewport } from 'next';
import { Providers } from './providers';
import './globals.css';

const title = 'M-FORM | Aluminium Formwork Solutions';
const description = 'Precision-engineered aluminium formwork solutions for construction projects across India.';

export const metadata: Metadata = {
  title,
  description: 'M-FORM provides precision-engineered aluminium formwork solutions for construction projects across India.',
  robots: 'index, follow',
  openGraph: { title, description, type: 'website' },
  twitter: { card: 'summary_large_image', title, description },
  icons: {
    icon: [{ url: '/favicon.png', type: 'image/png', sizes: '512x512' }],
    apple: '/favicon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@400;500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
