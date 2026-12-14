import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "'Quick question' at 2am, 'final' meaning final_v7_REAL, and 'your idea' meaning mine from Tuesday — boss, can I get a dictionary for whatever language this job is in?";

if (line.includes("\n") || line.includes("\r")) {
  throw new Error("line must be a single line");
}
if (line !== line.trim()) {
  throw new Error("line must be trimmed");
}
if (line.length < 1 || line.length > 200) {
  throw new Error(`line length must be 1..200, got ${line.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");

console.log(line);
console.log(`${line.length} characters`);
