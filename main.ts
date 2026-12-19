// Kitchen Perfumery: An Inspired-by Libre Recipe
// One original inspired-by DIY perfume recipe (max 800 characters),
// built from Libre's public notes. Writes entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const RECIPE = `Free Lavender (original inspired-by, not Libre's formula) — one 30g bottle.
On a 0.01g kitchen scale, weigh into a clean glass: lavender oil 1.20g, mandarin oil 0.45g, blackcurrant accord 0.15g, petitgrain oil 0.30g, orange blossom absolute 0.60g, jasmine absolute 0.30g, musk accord 0.60g, vanilla absolute 0.30g, cedarwood oil 0.30g, synthetic ambergris accord 0.30g.
Stir, cover, rest 24 hours. Add perfumer's alcohol 25.50g, stir again, then funnel into a dark spray bottle.
Macerate cool and dark for 2-3 weeks, shaking gently every few days; bright lavender-citrus settles into warm floral musk. Wear 2 sprays, don't rub.
Patch-test on your inner elbow and wait 24 hours; stop if red or itchy. Keep from eyes and flames.`;

if (RECIPE !== RECIPE.trim() || RECIPE.includes("  ")) {
  throw new Error("recipe must have no leading/trailing or double spaces");
}
const output = RECIPE + "\n";
const chars = [...output].length;
if (chars < 1 || chars > 800) {
  throw new Error(`entry.txt must be 1-800 characters incl. newline, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "./out";
const outPath = join(outDir, "entry.txt");
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, output, "utf8");
console.log(`Wrote ${chars} characters to ${outPath}`);
