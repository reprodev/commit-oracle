// Rasterizes the SVG sources in this folder to spec-compliant PNGs in assets/.
//
// `sharp` is not a runtime dependency of the app; it is only needed to
// regenerate these images. Install it once in the ui/ workspace:
//
//   cd ui && npm install --no-save sharp && cd ..
//
// Then regenerate from the repo root:
//
//   node assets/src/rasterize.mjs
//
// Output (all opaque PNGs, per the App Store publishing guide):
//   assets/icon.png               512x512   (square, opaque icon)
//   assets/hero.png               1200x675  (16:9 hero)
//   assets/hero-detail.png        1200x288  (25:6 detail banner)
//   assets/screenshot-reading.png 1200x750  (landscape screenshot)
import { createRequire } from "node:module";
import { fileURLToPath, pathToFileURL } from "node:url";
import { dirname, join } from "node:path";

const srcDir = dirname(fileURLToPath(import.meta.url));
const outDir = join(srcDir, "..");
const repoRoot = join(srcDir, "..", "..");

// Resolve sharp from ui/node_modules regardless of the current working dir.
const require = createRequire(pathToFileURL(join(repoRoot, "ui", "package.json")));
const sharp = require("sharp");

const jobs = [
  { in: "icon.svg", out: "icon.png", w: 512, h: 512 },
  { in: "hero.svg", out: "hero.png", w: 1200, h: 675 },
  { in: "hero-detail.svg", out: "hero-detail.png", w: 1200, h: 288 },
  { in: "screenshot-reading.svg", out: "screenshot-reading.png", w: 1200, h: 750 },
];

// Flatten onto an opaque background. The icon in particular MUST be opaque.
const OPAQUE_BG = { r: 0x0f, g: 0x0f, b: 0x2e, alpha: 1 };

for (const j of jobs) {
  await sharp(join(srcDir, j.in), { density: 384 })
    .resize(j.w, j.h, { fit: "fill" })
    .flatten({ background: OPAQUE_BG })
    .png()
    .toFile(join(outDir, j.out));
  const meta = await sharp(join(outDir, j.out)).metadata();
  console.log(`${j.out}: ${meta.width}x${meta.height} hasAlpha=${meta.hasAlpha}`);
}
console.log("done");
