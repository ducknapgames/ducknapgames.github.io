// Copies the shared public files from the repo root into web/static so the
// SvelteKit build serves them at the same URLs. Generated; not committed.
import { cpSync, rmSync, mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../../', import.meta.url));
const target = fileURLToPath(new URL('../static/', import.meta.url));
rmSync(target, { recursive: true, force: true });
mkdirSync(target, { recursive: true });
cpSync(root + 'assets', target + 'assets', { recursive: true });
