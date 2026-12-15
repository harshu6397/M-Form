import { Outfit, Chakra_Petch } from 'next/font/google';

// Self-hosted at build time (no request to Google Fonts). Used by the website and the admin.
export const outfit = Outfit({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-outfit',
  display: 'swap',
});

export const chakraPetch = Chakra_Petch({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-chakra-petch',
  display: 'swap',
});

export const fontVariables = `${outfit.variable} ${chakraPetch.variable}`;
