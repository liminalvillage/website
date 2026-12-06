// Back up every /apply application from Netlify Blobs (store "applications")
// to backups/applications-<date>.json. The folder is gitignored: it holds
// applicants' personal data. Needs the Netlify CLI logged in and this folder
// linked to the site (`netlify link`).
//
//   npm run export:applications
import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';

const cli = (...args) => execFileSync('npx', ['-y', 'netlify-cli@latest', ...args], { encoding: 'utf8', maxBuffer: 64 << 20 });
const json = (s) => JSON.parse(s.slice(s.search(/[[{]/)));

const listed = json(cli('blobs:list', 'applications', '--json'));
const keys = (listed.blobs ?? listed).map((b) => b.key);
const applications = keys.map((key) => {
  const raw = cli('blobs:get', 'applications', key);
  try {
    return json(raw);
  } catch {
    return { key, raw };
  }
});

mkdirSync('backups', { recursive: true });
const file = `backups/applications-${new Date().toISOString().slice(0, 10)}.json`;
writeFileSync(file, JSON.stringify({ exportedAt: new Date().toISOString(), store: 'applications', count: applications.length, applications }, null, 2), { mode: 0o600 });
console.log(`${applications.length} applications → ${file}`);
