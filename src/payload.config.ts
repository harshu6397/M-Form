import path from 'path';
import { fileURLToPath } from 'url';
import { buildConfig } from 'payload';
import { postgresAdapter } from '@payloadcms/db-postgres';
import { s3Storage } from '@payloadcms/storage-s3';
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob';
import sharp from 'sharp';

import { Users } from './payload/collections/Users';
import { Media } from './payload/collections/Media';
import { Projects } from './payload/collections/Projects';
import { Team } from './payload/collections/Team';
import { Clients } from './payload/collections/Clients';
import { Services } from './payload/collections/Services';
import { Enquiries } from './payload/collections/Enquiries';
import { Company } from './payload/globals/Company';
import { WhyChooseUs } from './payload/globals/WhyChooseUs';
import { Consultancy } from './payload/globals/Consultancy';

const dirname = path.dirname(fileURLToPath(import.meta.url));

// Photo storage:
// - development: local ./media folder
// - production: Neon Object Storage (S3-compatible) when S3_BUCKET is set,
//   or Vercel Blob when BLOB_READ_WRITE_TOKEN is set (fallback).
const useS3 = Boolean(process.env.S3_BUCKET);
const useBlob = !useS3 && Boolean(process.env.BLOB_READ_WRITE_TOKEN);

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  // Origins allowed to use the admin's login cookie (admin subdomain + main site).
  // Sites allowed to use the login cookie. Locally, whichever port `next dev` runs on.
  csrf: [
    process.env.ADMIN_HOST && `https://${process.env.ADMIN_HOST}`,
    process.env.SITE_URL,
    `http://localhost:${process.env.PORT || 3000}`,
  ].filter(
    (origin): origin is string => Boolean(origin),
  ),
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || '' },
    // Production tables are created/updated by migration files (run during the Vercel build);
    // local development updates the schema automatically.
    migrationDir: path.resolve(dirname, 'migrations'),
    // Only `pnpm dev` updates the schema automatically. Scripts (seed, migrate) never do,
    // so running them against the live database can't leave a "dev push" marker behind.
    push: process.env.NODE_ENV === 'development',
  }),
  sharp,
  graphQL: { disable: true },
  telemetry: false,
  collections: [Projects, Team, Clients, Services, Enquiries, Media, Users],
  globals: [Company, WhyChooseUs, Consultancy],
  admin: {
    user: Users.slug,
    // Dark theme, black & white (grey scale in src/app/(payload)/custom.css).
    theme: 'dark',
    importMap: { baseDir: path.resolve(dirname) },
    // Top-right account button shows the user's name, role and initials.
    avatar: { Component: '/payload/components/AccountAvatar#AccountAvatar' },
    meta: {
      titleSuffix: ' — M-FORM Admin',
      icons: [{ rel: 'icon', type: 'image/png', url: '/favicon.png' }],
    },
    components: {
      graphics: {
        Logo: '/payload/components/Logo#Logo',
        Icon: '/payload/components/Icon#Icon',
      },
      beforeNavLinks: ['/payload/components/NavBrand#NavBrand'],
      afterLogin: ['/payload/components/LoginLoader#LoginLoader'],
      providers: ['/payload/components/PhotoFieldHelper#PhotoFieldHelper'],
      logout: { Button: '/payload/components/LogoutButton#LogoutButton' },
      views: {
        dashboard: { Component: '/payload/components/Dashboard#Dashboard' },
        // No public sign-up: replace the "Create first user" screen with a notice.
        createFirstUser: { Component: '/payload/components/NoSignup#NoSignup' },
      },
    },
    dateFormat: 'd MMM yyyy, h:mm a',
  },
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  plugins: [
    s3Storage({
      enabled: useS3,
      // The bucket is private: photos are served through /api/media/file/…,
      // and next/image caches the resized copies, so storage is read rarely.
      collections: { media: true },
      bucket: process.env.S3_BUCKET || '',
      // Upload straight from the browser, so photos bigger than Vercel's 4.5 MB limit work.
      clientUploads: true,
      config: {
        endpoint: process.env.S3_ENDPOINT,
        region: process.env.S3_REGION || 'auto',
        forcePathStyle: true, // Neon uses path-style addresses
        credentials: {
          accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
          secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
        },
      },
    }),
    vercelBlobStorage({
      enabled: useBlob,
      collections: { media: { disablePayloadAccessControl: true } },
      token: process.env.BLOB_READ_WRITE_TOKEN || '',
      clientUploads: true,
    }),
  ],
});
