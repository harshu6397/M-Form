import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, Mail, Phone } from 'lucide-react';
import mformLogo from '@/assets/brand/logo.webp';
import { getCompany } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Page not found',
};

const quickLinks = [
  { label: 'About Us', href: '/#about' },
  { label: 'Services', href: '/#services' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Clients', href: '/#clients' },
  { label: 'Leadership', href: '/#leadership' },
];

export default async function NotFound() {
  const company = await getCompany();

  return (
    <main className="relative min-h-[100dvh] w-full overflow-hidden bg-primary text-primary-foreground font-sans flex flex-col">
      {/* Blueprint grid, as in the About section */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />

      {/* Logo */}
      <header className="relative z-10 container mx-auto px-6 md:px-12 pt-6">
        <Link href="/" className="inline-block bg-white px-3 py-2" aria-label="M-FORM home">
          <img src={mformLogo.src} alt="M-FORM Aluminium Formwork" className="h-[64px] md:h-[80px] w-auto object-contain" />
        </Link>
      </header>

      <section className="relative z-10 flex-1 flex items-center">
        <div className="container mx-auto px-6 md:px-12 py-16 grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[2px] w-10 bg-secondary" />
              <p className="text-blue-300 font-display font-bold tracking-widest uppercase text-sm">Error 404 — Page not found</p>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold uppercase leading-[1.1] mb-6">
              This page isn&apos;t <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white">on the blueprint.</span>
            </h1>

            <p className="text-lg text-gray-300 font-light mb-10 max-w-xl">
              The page you&apos;re looking for may have been moved or never existed. Let&apos;s get you back on site.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/"
                className="group flex items-center justify-center gap-3 bg-secondary text-secondary-foreground px-8 py-4 font-display font-bold uppercase tracking-wider hover:bg-white hover:text-primary transition-all duration-300"
              >
                <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                Back to Home
              </Link>
              <Link
                href="/#contact"
                className="flex items-center justify-center px-8 py-4 font-display font-bold uppercase tracking-wider text-white bg-white/10 backdrop-blur-sm border-2 border-white hover:bg-white hover:text-primary transition-colors"
              >
                Get a Quote
              </Link>
            </div>

            <nav aria-label="Popular pages">
              <p className="text-xs uppercase tracking-widest text-gray-400 font-display font-bold mb-3">Popular pages</p>
              <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-gray-300 hover:text-secondary transition-colors border-b border-white/20 hover:border-secondary pb-0.5">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Big outlined 404 with structural marks, like the hero's decoration */}
          <div className="relative hidden lg:flex items-center justify-center select-none" aria-hidden="true">
            <svg width="360" height="360" viewBox="0 0 120 120" fill="none" className="absolute opacity-40">
              <path d="M0 0H120V120H0V0Z" stroke="white" strokeOpacity="0.25" strokeWidth="0.5" strokeDasharray="2 2" />
              <path d="M60 0V120" stroke="white" strokeOpacity="0.2" strokeWidth="0.5" />
              <path d="M0 60H120" stroke="white" strokeOpacity="0.2" strokeWidth="0.5" />
              <circle cx="60" cy="60" r="40" stroke="white" strokeOpacity="0.2" strokeWidth="0.5" />
            </svg>
            <span
              className="relative font-display font-bold text-[180px] leading-none text-transparent"
              style={{ WebkitTextStroke: '2px hsl(var(--secondary))' }}
            >
              404
            </span>
          </div>
        </div>
      </section>

      {/* Contact strip */}
      <footer className="relative z-10 border-t border-white/10">
        <div className="container mx-auto px-6 md:px-12 py-5 flex flex-col sm:flex-row gap-3 sm:gap-8 text-sm text-gray-400">
          <a href={`tel:${company.phone.tel}`} className="flex items-center gap-2 hover:text-secondary transition-colors">
            <Phone size={16} /> {company.phone.display}
          </a>
          <a href={`mailto:${company.email}`} className="flex items-center gap-2 hover:text-secondary transition-colors">
            <Mail size={16} /> {company.email}
          </a>
        </div>
      </footer>
    </main>
  );
}
