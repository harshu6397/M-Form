/**
 * Create (or reset the password of) a super admin. Asks for the details in the terminal;
 * the password is typed hidden and never stored anywhere except as a hash in the database.
 *
 *   pnpm admin:create       — local database (.env)
 *   pnpm admin:create:live  — live database (Neon, reads .env.neon)
 */
import fs from 'fs';
import path from 'path';
import readline from 'readline';

// ---- load an extra env file before the Payload config reads process.env ----
// (`payload run` does not pass command-line arguments through, so this uses ENV_FILE.)
if (process.env.ENV_FILE) {
  const file = path.resolve(process.env.ENV_FILE);
  if (!fs.existsSync(file)) throw new Error(`Env file not found: ${file}`);
  for (const line of fs.readFileSync(file, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!m || line.trim().startsWith('#')) continue;
    let value = m[2];
    if (value.length >= 2 && value[0] === value[value.length - 1] && `"'`.includes(value[0])) value = value.slice(1, -1);
    process.env[m[1]] = value;
  }
}

// One shared prompt reader. In a terminal, hidden answers are not echoed.
const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: Boolean(process.stdin.isTTY) });
const rlOut = rl as unknown as { _writeToOutput: (s: string) => void };
const writeOut = rlOut._writeToOutput.bind(rl);
let hiding = false;
rlOut._writeToOutput = (s: string) => {
  if (!hiding) writeOut(s);
  else if (s.includes('\n')) writeOut('\n');
};
const lines: string[] = [];
const waiting: Array<(line: string) => void> = [];
rl.on('line', (line) => (waiting.length ? waiting.shift()!(line) : lines.push(line)));

function ask(question: string, hidden = false): Promise<string> {
  process.stdout.write(question);
  hiding = hidden && Boolean(process.stdin.isTTY);
  return new Promise((resolve) => {
    const done = (line: string) => { hiding = false; if (!process.stdin.isTTY) process.stdout.write('\n'); resolve(line.trim()); };
    if (lines.length) done(lines.shift()!);
    else waiting.push(done);
  });
}

const host = (process.env.DATABASE_URL || '').match(/@([^/:?]+)/)?.[1] || 'unknown';
const target = host.endsWith('neon.tech') ? 'LIVE database (Neon)' : `local database (${host})`;
console.log(`\nCreate a super admin in the ${target}\n`);

const email = (await ask('Email: ')).toLowerCase();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { console.error('That is not a valid email.'); process.exit(1); }
const name = await ask('Name: ');
const password = await ask('Password (hidden, at least 12 characters): ', true);
if (password.length < 12) { console.error('Password must be at least 12 characters.'); process.exit(1); }
const again = await ask('Repeat password: ', true);
if (password !== again) { console.error('Passwords do not match.'); process.exit(1); }

rl.close();

const { getPayload } = await import('payload');
const { default: config } = await import('../src/payload.config');
const payload = await getPayload({ config });

const existing = await payload.find({ collection: 'users', where: { email: { equals: email } }, limit: 1 });
if (existing.docs[0]) {
  await payload.update({
    collection: 'users',
    id: existing.docs[0].id,
    data: { password, role: 'superadmin', ...(name ? { name } : {}) },
  });
  console.log(`\nUpdated ${email}: super admin, new password set.`);
} else {
  await payload.create({
    collection: 'users',
    data: { email, password, name, role: 'superadmin' },
    context: { allowAdminCreate: true },
  });
  console.log(`\nCreated super admin ${email}.`);
}
console.log('Sign in at /admin (admin.mformindia.org once the subdomain is live).');
process.exit(0);
