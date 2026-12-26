import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const WORKSPACE_ROOT = path.resolve(__dirname, "../../..");
const DESIGN_MD_PKG = path.join(WORKSPACE_ROOT, "packages/design-md");
const SOURCE = path.join(DESIGN_MD_PKG, "DESIGN.md");
const DEST_DIR = path.join(__dirname, "../registry/default/design-md");
const DEST = path.join(DEST_DIR, "DESIGN.md");
const ROOT_DESIGN = path.join(WORKSPACE_ROOT, "DESIGN.md");
const WWW_DESIGN_MD_DIR = path.join(WORKSPACE_ROOT, "apps/www/public/design-md");

function syncFlavorsToWww() {
  const catalogSrc = path.join(DESIGN_MD_PKG, "designs.json");
  if (!fs.existsSync(catalogSrc)) return;

  fs.mkdirSync(WWW_DESIGN_MD_DIR, { recursive: true });
  fs.copyFileSync(catalogSrc, path.join(WWW_DESIGN_MD_DIR, "designs.json"));

  const designsSrc = path.join(DESIGN_MD_PKG, "designs");
  if (!fs.existsSync(designsSrc)) return;

  const designsDest = path.join(WWW_DESIGN_MD_DIR, "designs");
  let copied = 0;
  for (const entry of fs.readdirSync(designsSrc, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const flavorDesign = path.join(designsSrc, entry.name, "DESIGN.md");
    if (!fs.existsSync(flavorDesign)) continue;
    const targetDir = path.join(designsDest, entry.name);
    fs.mkdirSync(targetDir, { recursive: true });
    fs.copyFileSync(flavorDesign, path.join(targetDir, "DESIGN.md"));
    copied += 1;
  }
  console.log(`[sync-design-md] Synced designs.json + ${copied} flavor DESIGN.md files -> ${WWW_DESIGN_MD_DIR}`);
}

function syncDesignMd() {
  if (!fs.existsSync(SOURCE)) {
    console.error(`[sync-design-md] Source not found: ${SOURCE}`);
    process.exit(1);
  }

  if (!fs.existsSync(DEST_DIR)) {
    fs.mkdirSync(DEST_DIR, { recursive: true });
  }

  fs.copyFileSync(SOURCE, DEST);
  fs.copyFileSync(SOURCE, ROOT_DESIGN);
  console.log(`[sync-design-md] ${SOURCE} -> ${DEST}`);
  console.log(`[sync-design-md] ${SOURCE} -> ${ROOT_DESIGN}`);
  syncFlavorsToWww();
  console.log("");
}

syncDesignMd();
