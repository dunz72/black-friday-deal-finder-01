// Bargain Beacon — build script (Node 22, standard library only).
//
// Copies the static site (app/) and the screenshots into the output
// directory, then writes /output/dossier.json with buildDossier from the
// vendored make.fun frontend library. Run with:
//   MAKEFUN_OUTPUT_DIR=/path/to/out node main.ts
// (defaults to /output when the variable is unset).

import { cpSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';

/** Count the files under a directory, recursively (directories cost none). */
function countFiles(dir) {
  let n = 0;
  for (const entry of readdirSync(dir)) {
    const p = join(dir, entry);
    if (statSync(p).isDirectory()) n += countFiles(p);
    else n += 1;
  }
  return n;
}

// Start from a clean output directory so a stale file can never ship.
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// The site and its screenshots, copied as-is.
cpSync(join(here, 'app'), join(out, 'app'), { recursive: true });
cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });

// The dossier the scorer checks: the Load block and the sources, from
// exactly the files handed in. Caps come from the competition's gate.
const dossier = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(out, 'dossier.json'), dossier);

const appFiles = countFiles(join(out, 'app'));
const shotFiles = countFiles(join(out, 'screenshots'));
console.log(`Bargain Beacon: ${appFiles} app files, ${shotFiles} screenshots, dossier ${dossier.length} bytes at ${out}/dossier.json`);
