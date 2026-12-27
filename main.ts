import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "250g flour,2tsp baking powder,½tsp soda,salt; fold 300ml buttermilk,1 egg,30g melted butter,lumps ok; rest 10min; 80ml,180°C pan,flip bubbles pop/stay open (~2min),+1min; never press—steam keeps tall.";

const chars = [...entry].length;
if (chars < 1 || chars > 200 || entry.includes("\n")) {
  throw new Error(`entry gate failed: ${chars} chars`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars} chars to ${join(outDir, "entry.txt")}`);
