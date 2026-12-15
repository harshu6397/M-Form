import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Projects } from '@/components/sections/projects';
import { Clients } from '@/components/sections/clients';
import { Leadership } from '@/components/sections/leadership';
import { Contact } from '@/components/sections/contact';
import mformLogo from '@/assets/brand/logo.webp';
import { company } from '@/data/company';
import { services } from '@/data/services';
import { site } from '@/data/site';

// Structured data: tells Google this page belongs to a company, with its
// address, phone, email, logo and services. https://schema.org/Organization
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${site.url}/#organization`,
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}${mformLogo.src}`,
  description: site.description,
  email: company.email,
  telephone: company.phone.tel,
  foundingDate: company.established,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Survey No.252/E, Khata No-181, Industrial Plot, Annaram',
    addressLocality: 'Hyderabad',
    addressRegion: 'Telangana',
    postalCode: '500043',
    addressCountry: 'IN',
  },
  areaServed: { '@type': 'Country', name: 'India' },
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: company.email,
    telephone: company.phone.tel,
    areaServed: 'IN',
  },
  makesOffer: services.map((service) => ({
    '@type': 'Offer',
    itemOffered: { '@type': 'Service', name: service.title },
  })),
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: site.url,
  publisher: { '@id': `${site.url}/#organization` },
};

// The whole website is this one page; sections appear in this order.
export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd, websiteJsonLd]) }}
      />
      <div className="min-h-screen w-full font-sans">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Projects />
        <Clients />
        <Leadership />
        <Contact />
        <Footer />
      </div>
    </>
  );
}
