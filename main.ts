// NusaStats hand-in (Node 22, standard library only).
//
// The site lives in app/ as plain static files — index.html, one stylesheet,
// and ES modules for the data, the charts and the page renderers. Nothing
// it loads comes from the network, and there is no build step.
//
// This program hands the site in: it copies app/ and screenshots/ from
// beside this file into /output (or MAKEFUN_OUTPUT_DIR outside the grader)
// and writes /output/dossier.json with the kit's vendored library, which
// summarises the site for the judge. vendor/makefun-frontend.ts is the
// kit's copy, unchanged: the scorer rebuilds the dossier with its own copy
// and requires the two to match byte for byte.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Run it twice: both runs must write the same bytes.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-frontend.ts";

const here = fileURLToPath(new URL(".", import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

function copyDir(name) {
  const from = join(here, name);
  const to = join(outDir, name);
  mkdirSync(to, { recursive: true });
  if (!existsSync(from)) return;
  cpSync(from, to, { recursive: true });
}

if (!existsSync(join(here, "app", "index.html"))) {
  throw new Error("app/index.html is missing: the site cannot be handed in");
}
mkdirSync(outDir, { recursive: true });
copyDir("app");
copyDir("screenshots");

// The scorer's own caps: at most 4 screenshots, each at most 256 KiB;
// at most 993 files and directories in app/ and 16 MiB of app files;
// the dossier text is capped at 160 KiB.
const shotCount = existsSync(join(here, "screenshots"))
  ? readdirSync(join(here, "screenshots")).filter((f) => !f.startsWith(".")).length
  : 0;
if (shotCount < 3 || shotCount > 4) {
  throw new Error(`screenshots/ must hold 3 or 4 images, found ${shotCount}`);
}

writeFileSync(
  join(outDir, "dossier.json"),
  buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);
