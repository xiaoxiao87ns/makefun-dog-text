import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "bad news: i chewed your charger. good news: i only chew things that smell like you. worse news: i've been alone with your passport for 20 minutes.";

const length = [...LINE].length;
if (length < 1 || length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE || LINE.includes("  ")) {
  throw new Error("entry must not have leading, trailing, or double whitespace");
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`wrote ${length} characters to ${outPath}`);
