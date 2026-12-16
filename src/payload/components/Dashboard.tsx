import Link from 'next/link';
import { getPayload } from 'payload';
import config from '@payload-config';
import {
  Building2, Users, Handshake, Wrench, Sparkles, Scale, Inbox, Contact, Images, ShieldUser, ArrowRight, Plus,
  type LucideIcon,
} from 'lucide-react';

type Card = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  count?: number;
  countLabel?: string;
  createHref?: string;
};

function DashCard({ card }: { card: Card }) {
  const Icon = card.icon;
  return (
    <div className="mform-card">
      <Link href={card.href} className="mform-card__main">
        <span className="mform-card__icon"><Icon size={22} /></span>
        <span className="mform-card__body">
          <span className="mform-card__title">{card.title}</span>
          <span className="mform-card__desc">{card.description}</span>
        </span>
        {card.count !== undefined && (
          <span className="mform-card__count">
            <strong>{card.count}</strong>
            <span>{card.countLabel}</span>
          </span>
        )}
      </Link>
      <div className="mform-card__actions">
        <Link href={card.href} className="mform-card__link mform-btn mform-btn--outline">
          {card.createHref ? 'Manage' : 'Edit'} <ArrowRight size={14} />
        </Link>
        {card.createHref && (
          <Link href={card.createHref} className="mform-card__add mform-btn mform-btn--solid">
            <Plus size={14} /> Add
          </Link>
        )}
      </div>
    </div>
  );
}

const statusLabel: Record<string, string> = { new: 'New', contacted: 'Contacted', closed: 'Closed' };

// Custom admin home page, in the M-FORM style.
export async function Dashboard() {
  const payload = await getPayload({ config });
  const [projects, featured, team, clients, services, newEnquiries, latest, media] = await Promise.all([
    payload.count({ collection: 'projects' }),
    payload.count({ collection: 'projects', where: { featured: { equals: true } } }),
    payload.count({ collection: 'team' }),
    payload.count({ collection: 'clients' }),
    payload.count({ collection: 'services' }),
    payload.count({ collection: 'enquiries', where: { status: { equals: 'new' } } }),
    payload.find({ collection: 'enquiries', limit: 5, sort: '-createdAt', depth: 0 }),
    payload.count({ collection: 'media' }),
  ]);

  const content: Card[] = [
    { title: 'Projects', description: 'Project Showcase — photos, locations and which are featured.', href: '/admin/collections/projects', createHref: '/admin/collections/projects/create', icon: Building2, count: projects.totalDocs, countLabel: `${featured.totalDocs} featured` },
    { title: 'Team', description: 'Leadership section — names, job titles and photos.', href: '/admin/collections/team', createHref: '/admin/collections/team/create', icon: Users, count: team.totalDocs, countLabel: 'people' },
    { title: 'Clients', description: 'Trusted By Leaders — logos and client names.', href: '/admin/collections/clients', createHref: '/admin/collections/clients/create', icon: Handshake, count: clients.totalDocs, countLabel: 'clients' },
    { title: 'Services', description: 'What We Offer — service cards with photos.', href: '/admin/collections/services', createHref: '/admin/collections/services/create', icon: Wrench, count: services.totalDocs, countLabel: 'services' },
    { title: 'Why choose us', description: 'The four cards at the bottom of the About section.', href: '/admin/globals/why-choose-us', icon: Sparkles },
    { title: 'Legal & consultancy team', description: 'The box under the leadership photos.', href: '/admin/globals/consultancy', icon: Scale },
  ];
  const settings: Card[] = [
    { title: 'Company details', description: 'Phone, email, address and working hours.', href: '/admin/globals/company', icon: Contact },
    { title: 'Photos & logos', description: 'Every image used on the website.', href: '/admin/collections/media', icon: Images, count: media.totalDocs, countLabel: 'files' },
    { title: 'Admin users', description: 'People who can sign in to this admin.', href: '/admin/collections/users', createHref: '/admin/collections/users/create', icon: ShieldUser },
  ];

  return (
    <div className="mform-dash gutter--left gutter--right">
      <section className="mform-hero">
        <div>
          <p className="mform-eyebrow">M-FORM website</p>
          <h1 className="mform-hero__title">Welcome back</h1>
          <p className="mform-hero__text">Changes you save here appear on mformindia.org within a few seconds.</p>
        </div>
        <div className="mform-hero__stats">
          <Link href="/admin/collections/enquiries?where[status][equals]=new" className="mform-stat mform-stat--accent">
            <span className="mform-stat__value">{newEnquiries.totalDocs}</span>
            <span className="mform-stat__label">New enquiries</span>
          </Link>
          <Link href="/admin/collections/projects" className="mform-stat">
            <span className="mform-stat__value">{projects.totalDocs}</span>
            <span className="mform-stat__label">Projects</span>
          </Link>
          <Link href="/admin/collections/team" className="mform-stat">
            <span className="mform-stat__value">{team.totalDocs}</span>
            <span className="mform-stat__label">Team</span>
          </Link>
          <a href="/" target="_blank" rel="noreferrer" className="mform-stat">
            <span className="mform-stat__value">↗</span>
            <span className="mform-stat__label">View website</span>
          </a>
        </div>
      </section>

      <div className="mform-dash__grid">
        <section className="mform-section mform-section--wide">
          <h2 className="mform-section__title">Website content</h2>
          <div className="mform-cards">
            {content.map((card) => <DashCard key={card.title} card={card} />)}
          </div>
        </section>

        <section className="mform-section">
          <div className="mform-section__head">
            <h2 className="mform-section__title"><Inbox size={18} /> Latest enquiries</h2>
            <Link href="/admin/collections/enquiries" className="mform-card__link mform-btn mform-btn--outline">View all <ArrowRight size={14} /></Link>
          </div>
          {latest.docs.length === 0 ? (
            <div className="mform-empty">
              No enquiries yet. They appear here as soon as someone submits the &ldquo;Request a Quote&rdquo; form on the website.
            </div>
          ) : (
            <ul className="mform-enquiries">
              {latest.docs.map((e) => (
                <li key={e.id}>
                  <Link href={`/admin/collections/enquiries/${e.id}`} className="mform-enquiry">
                    <span className="mform-enquiry__who">
                      <strong>{e.name}</strong>
                      <span>{e.company}</span>
                    </span>
                    <span className="mform-enquiry__meta">
                      <span className={`mform-pill mform-pill--${e.status}`}>{statusLabel[e.status] ?? e.status}</span>
                      <span>{new Date(e.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mform-section">
          <h2 className="mform-section__title">Settings</h2>
          <div className="mform-cards mform-cards--stack">
            {settings.map((card) => <DashCard key={card.title} card={card} />)}
          </div>
        </section>
      </div>
    </div>
  );
}
