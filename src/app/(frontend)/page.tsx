import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { EventPopup } from "@/components/layout/event-popup";
import { Hero } from '@/components/sections/hero';
import { About } from '@/components/sections/about';
import { Services } from '@/components/sections/services';
import { Projects } from '@/components/sections/projects';
import { Clients } from '@/components/sections/clients';
import { Leadership } from '@/components/sections/leadership';
import { Contact } from '@/components/sections/contact';
import mformLogo from '@/assets/brand/logo.webp';
import { getSiteContent, type SiteContent } from '@/lib/content';
import { site } from '@/data/site';

// Structured data: tells Google this page belongs to a company, with its
// address, phone, email, logo and services (from the admin). https://schema.org/Organization
const organizationJsonLd = ({ company, services }: Pick<SiteContent, 'company' | 'services'>) => ({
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
});

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: site.name,
  url: site.url,
  publisher: { '@id': `${site.url}/#organization` },
};

// The whole website is this one page; sections appear in this order.
export default async function Home() {
  const content = await getSiteContent();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationJsonLd(content), websiteJsonLd]) }}
      />
      <div className="min-h-screen w-full font-sans">
        <Navbar />
        <Hero />
        <About reasons={content.reasons} />
        <Services services={content.services} />
        <Projects featuredProjects={content.featuredProjects} moreProjects={content.moreProjects} />
        <Clients logoClients={content.logoClients} textClients={content.textClients} />
        <Leadership directors={content.directors} consultancy={content.consultancy} />
        <Contact company={content.company} />
        <Footer company={content.company} />
        <EventPopup />
      </div>
    </>
  );
}
