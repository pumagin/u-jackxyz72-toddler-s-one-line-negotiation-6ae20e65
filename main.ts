// A toddler's strongest argument is never about herself: she calls for
// Mama first, then outsources the emergency to a bear who missed his
// night-night and would be left awake in the book all by himself.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Mama, one more story, please — the bear didn't get his night-night, so he'll be awake in the book all by himself.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
} catch {
  mkdirSync("out", { recursive: true });
  writeFileSync(join("out", "entry.txt"), line + "\n", "utf8");
}
console.log(line);
console.log(`(${[...line].length} characters)`);
