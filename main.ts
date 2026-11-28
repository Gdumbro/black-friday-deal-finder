// DealHound — Black Friday 2026 deal finder: hand-in program.
//
// Node 22+ (standard library only, no network). It takes the static site in
// app/ and the renders in screenshots/ from beside this file, copies them
// into the grader's output directory, and writes dossier.json there — the
// summary the judge reads (screenshots, first-load files and bytes, and the
// site's own source), built with the vendored make.fun library.
//
// The grader runs this program twice in a fresh container and requires both
// runs to write identical bytes, so every step here is a plain deterministic
// file copy plus the library's own dossier build. Outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for /output:
//
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Directory holding this file (the repository root at the submitted commit).
const repoRoot = fileURLToPath(new URL('.', import.meta.url));

// Grader output: /output, or MAKEFUN_OUTPUT_DIR when set (local runs).
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Copy one tree from the repo into the output directory, creating the
// destination first. Used for the site itself and for its screenshots.
function copyTree(name) {
  const src = join(repoRoot, name);
  const dest = join(outDir, name);
  mkdirSync(dest, { recursive: true });
  if (existsSync(src)) cpSync(src, dest, { recursive: true });
}

mkdirSync(outDir, { recursive: true });
copyTree('app');
copyTree('screenshots');

// The gate's own caps for the dossier: the text budget and the limits the
// sealed scorer enforces on the site and its screenshots (see the bounty
// rules). The library refuses an entry that breaks them, with its own words.
// Count the plain files in a directory (one level, no recursion): used only
// for the summary line below.
function countFiles(dir) {
  if (!existsSync(dir)) return 0;
  return readdirSync(dir).filter((name) => statSync(join(dir, name)).isFile()).length;
}

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(outDir, 'dossier.json'), dossier);

// Say what was handed in, so a local run shows its result at a glance
// (this goes to stdout only — nothing here touches /output's bytes).
console.log(
  `DealHound handed in: app/ (${countFiles(join(outDir, 'app'))} files), ` +
    `screenshots/ (${countFiles(join(outDir, 'screenshots'))} files), ` +
    `dossier.json (${dossier.length} bytes)`,
);
