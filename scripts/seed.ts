/**
 * Fill an empty database with the website's current content and photos.
 *
 *   pnpm seed              — only runs when the database has no projects yet
 *   SEED_RESET=1 pnpm seed — deletes existing content first (not users or enquiries)
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getPayload } from 'payload';
import config from '../src/payload.config';
import * as data from './seed-data';

const dirname = path.dirname(fileURLToPath(import.meta.url));
const assetsDir = path.resolve(dirname, '../src/assets');

// CSS object-position values used before → focal point (percent from left, from top).
function focalFrom(position?: string): { focalX: number; focalY: number } {
  const words: Record<string, number> = { left: 0, top: 0, center: 50, right: 100, bottom: 100 };
  if (!position) return { focalX: 50, focalY: 50 };
  const [x, y] = position.split(/\s+/).map((v) => (v.endsWith('%') ? parseFloat(v) : (words[v] ?? 50)));
  // "center top": the vertical word comes second
  return { focalX: x ?? 50, focalY: y ?? 50 };
}

async function main() {
  const payload = await getPayload({ config });

  const existing = await payload.count({ collection: 'projects' });
  if (existing.totalDocs > 0 && !process.env.SEED_RESET) {
    payload.logger.info('Database already has content — nothing to do. Use SEED_RESET=1 to start over.');
    process.exit(0);
  }
  if (process.env.SEED_RESET) {
    for (const collection of ['projects', 'team', 'clients', 'services', 'media'] as const) {
      await payload.delete({ collection, where: { id: { exists: true } } });
    }
    payload.logger.info('Removed existing content.');
  }

  const upload = async (file: string, alt: string, position?: string) => {
    const focal = focalFrom(position);
    // Readable file names in the media library, e.g. "projects/lloyds/cover.webp" -> "projects-lloyds-cover.webp"
    const name = file.replace(/\//g, '-');
    const ext = path.extname(file).slice(1).toLowerCase();
    const buffer = fs.readFileSync(path.join(assetsDir, file));
    const doc = await payload.create({
      collection: 'media',
      data: { alt, ...focal },
      file: { data: buffer, name, size: buffer.length, mimetype: ext === 'jpg' ? 'image/jpeg' : `image/${ext}` },
    });
    // Payload's upload step resets a focal point of 0 to the centre, so set it again.
    if (doc.focalX !== focal.focalX || doc.focalY !== focal.focalY) {
      await payload.update({ collection: 'media', id: doc.id, data: focal });
    }
    return doc.id;
  };

  // Services
  for (const s of data.services) {
    await payload.create({
      collection: 'services',
      data: { title: s.title, icon: s.icon as never, description: s.description, image: await upload(s.image, s.imageAlt) },
    });
  }

  // Team
  for (const m of data.directors) {
    await payload.create({
      collection: 'team',
      data: { name: m.name, title: m.title, photo: await upload(m.image, `Portrait of ${m.name}`) },
    });
  }

  // Projects: featured first, then the rest, in their current order
  const projects = [
    ...data.featuredProjects.map((p) => ({ ...p, featured: true })),
    ...data.moreProjects.map((p) => ({ ...p, featured: false })),
  ];
  for (const p of projects) {
    await payload.create({
      collection: 'projects',
      data: {
        title: p.title,
        location: p.location,
        category: p.category as never,
        featured: p.featured,
        client: 'client' in p ? p.client : undefined,
        image: await upload(p.image, p.title, 'position' in p ? p.position : undefined),
      },
    });
  }

  // Clients: logo clients, then text-only clients
  for (const c of data.logoClients) {
    await payload.create({
      collection: 'clients',
      data: { name: c.name, darkTile: c.dark, logo: await upload(c.logo, `${c.name} logo`) },
    });
  }
  for (const name of data.textClients) {
    await payload.create({ collection: 'clients', data: { name } });
  }

  // Settings
  await payload.updateGlobal({
    slug: 'company',
    data: {
      email: data.company.email,
      phoneDisplay: data.company.phone.display,
      phoneLink: data.company.phone.tel,
      addressLines: data.company.addressLines.map((line) => ({ line })),
      shortAddress: data.company.shortAddress,
      workingHours: data.company.workingHours,
      established: data.company.established,
    },
  });
  await payload.updateGlobal({
    slug: 'why-choose-us',
    data: { reasons: data.reasons.map((r) => ({ icon: r.icon as never, title: r.title, description: r.description })) },
  });
  await payload.updateGlobal({
    slug: 'consultancy',
    data: {
      groups: data.consultancy.map((g) => ({
        name: g.group,
        icon: g.icon as never,
        members: g.members.map((name) => ({ name })),
      })),
    },
  });

  payload.logger.info(`Seeded ${projects.length} projects, ${data.directors.length} team members, ${data.services.length} services, ${data.logoClients.length + data.textClients.length} clients.`);
  process.exit(0);
}

// Top-level await: `payload run` exits as soon as this file finishes loading.
try {
  await main();
} catch (err) {
  console.error(err);
  process.exit(1);
}
