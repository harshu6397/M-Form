import { getPayload } from 'payload';
import config from '../src/payload.config';
const p = await getPayload({ config });
const u = await p.find({ collection: 'users', depth: 0, limit: 10 });
console.log('NEON users:', u.totalDocs, u.docs.map((d) => d.email.replace(/^(.).*(@.*)$/, '$1***$2')).join(', '));
process.exit(0);
