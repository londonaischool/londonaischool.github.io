import { cp, readdir } from 'node:fs/promises';

const repository = new URL('../', import.meta.url);
const dist = new URL('dist/', repository);
const inputs = new Set(['assets', 'CNAME', 'resources-data.json', 'favicon.svg', 'apple-touch-icon.png']);
for (const name of await readdir(dist)) {
  if (!inputs.has(name)) {
    await cp(new URL(name, dist), new URL(name, repository), { recursive: true });
  }
}
