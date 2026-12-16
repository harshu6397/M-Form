/** Local development only: creates the admin login stored in .env (DEV_ADMIN_EMAIL / DEV_ADMIN_PASSWORD). */
import { getPayload } from 'payload';
import config from '../src/payload.config';

const email = process.env.DEV_ADMIN_EMAIL;
const password = process.env.DEV_ADMIN_PASSWORD;
if (!email || !password) throw new Error('Set DEV_ADMIN_EMAIL and DEV_ADMIN_PASSWORD in .env');

const payload = await getPayload({ config });
const existing = await payload.count({ collection: 'users', where: { email: { equals: email } } });
if (existing.totalDocs === 0) {
  await payload.create({ collection: 'users', data: { email, password, name: 'Local admin', role: 'superadmin' }, context: { allowAdminCreate: true } });
  payload.logger.info(`Created local admin ${email}`);
} else {
  payload.logger.info(`Local admin ${email} already exists`);
}
process.exit(0);
