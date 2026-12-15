import type { ReactElement } from 'react';
import { getPayload } from 'payload';
import config from '@payload-config';
import {
  BookOpen, Building2, Calculator, Cpu, HardHat, Lightbulb, Ruler, Scale, ShieldCheck, Sparkles, Trophy, Truck, Users, Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { Media, Project as ProjectDoc } from '@/payload-types';

// Icons that can be chosen in the admin (see src/payload/icons.ts).
const iconComponents: Record<string, LucideIcon> = {
  BookOpen, Building2, Calculator, Cpu, HardHat, Lightbulb, Ruler, Scale, ShieldCheck, Sparkles, Trophy, Truck, Users, Wrench,
};
const icon = (name: string, size: number): ReactElement => {
  const Component = iconComponents[name] ?? HardHat;
  return <Component size={size} />;
};

export type SiteImage = { src: string; width: number; height: number };
export type Category = ProjectDoc['category'];
export type Project = { title: string; location: string; category: Category; image: SiteImage; position: string; client?: string };

const asMedia = (value: number | Media | null | undefined): Media | null =>
  value && typeof value === 'object' ? value : null;

const toImage = (media: Media | null): SiteImage | null =>
  media?.url ? { src: media.url, width: media.width ?? 1200, height: media.height ?? 800 } : null;

// Which part of a cropped photo stays visible — from the focal point set in the admin.
const objectPosition = (media: Media | null) => `${media?.focalX ?? 50}% ${media?.focalY ?? 50}%`;

const initialsOf = (name: string) =>
  name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]!.toUpperCase()).join('');

/** Everything the home page shows, read from the database (Payload CMS). */
export async function getSiteContent() {
  const payload = await getPayload({ config });
  const list = { depth: 1, limit: 200, pagination: false, sort: '_order' } as const;

  const [projects, team, clients, services, company, whyChooseUs, consultancy] = await Promise.all([
    payload.find({ collection: 'projects', ...list }),
    payload.find({ collection: 'team', ...list }),
    payload.find({ collection: 'clients', ...list }),
    payload.find({ collection: 'services', ...list }),
    payload.findGlobal({ slug: 'company' }),
    payload.findGlobal({ slug: 'why-choose-us' }),
    payload.findGlobal({ slug: 'consultancy' }),
  ]);

  const allProjects = projects.docs.flatMap((p) => {
    const media = asMedia(p.image);
    const image = toImage(media);
    if (!image) return [];
    const project: Project & { featured: boolean } = {
      title: p.title,
      location: p.location,
      category: p.category,
      image,
      position: objectPosition(media),
      client: p.client || undefined,
      featured: Boolean(p.featured),
    };
    return [project];
  });

  return {
    featuredProjects: allProjects.filter((p) => p.featured),
    moreProjects: allProjects.filter((p) => !p.featured),

    directors: team.docs.map((m) => ({
      name: m.name,
      title: m.title,
      initials: initialsOf(m.name),
      image: toImage(asMedia(m.photo)),
    })),

    consultancy: (consultancy.groups ?? []).map((g) => ({
      group: g.name,
      icon: icon(g.icon, 18),
      members: (g.members ?? []).map((m) => m.name),
    })),

    logoClients: clients.docs.flatMap((c) => {
      const logo = toImage(asMedia(c.logo));
      return logo ? [{ name: c.name, logo, dark: Boolean(c.darkTile) }] : [];
    }),
    textClients: clients.docs.filter((c) => !c.logo).map((c) => c.name),

    services: services.docs.flatMap((s, index) => {
      const media = asMedia(s.image);
      const image = toImage(media);
      if (!image) return [];
      return [{
        icon: icon(s.icon, 28),
        number: String(index + 1).padStart(2, '0'),
        title: s.title,
        image,
        imageAlt: media?.alt ?? s.title,
        description: s.description,
      }];
    }),

    reasons: (whyChooseUs.reasons ?? []).map((r) => ({
      icon: icon(r.icon, 24),
      title: r.title,
      description: r.description,
    })),

    company: {
      email: company.email,
      phone: { display: company.phoneDisplay, tel: company.phoneLink },
      addressLines: (company.addressLines ?? []).map((a) => a.line),
      shortAddress: company.shortAddress,
      workingHours: company.workingHours,
      established: company.established,
    },
  };
}

export type SiteContent = Awaited<ReturnType<typeof getSiteContent>>;

/** Just the company contact details (used by the 404 page). */
export async function getCompany() {
  const payload = await getPayload({ config });
  const c = await payload.findGlobal({ slug: 'company' });
  return { email: c.email, phone: { display: c.phoneDisplay, tel: c.phoneLink } };
}
