import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line = "Boss, 'quick question' at 2:17am, 'final_FINAL_v9' by noon, and my Tuesday idea in your Friday deck — can I get a dictionary, or witness protection for my work?";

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
