// One Line: The Fridge at Midnight — make.fun entry.
// Writes exactly one sentence (max 280 characters) to entry.txt in
// /output, or in MAKEFUN_OUTPUT_DIR when that variable is set.
// Node 22, standard library only, deterministic, no network.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "At midnight I opened the fridge, ate my roommate's lasagna from the dish, smoothed the cheese over the hole, and went to bed convinced I'd committed the perfect crime.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

// Gate guard: 1-280 code points, not whitespace-only, one sentence.
const chars = [...LINE].length;
if (chars < 1 || chars > 280) fail(`line is ${chars} characters, gate is 1-280`);
if (!LINE.trim()) fail("line is only white space");
if (/[\r\n]/.test(LINE)) fail("line must not contain a newline");
const terminators = LINE.match(/[.!?]/g) ?? [];
if (terminators.length !== 1 || !/[.!?]$/.test(LINE)) {
  fail("line must be exactly one sentence ending in . ! or ?");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE, "utf-8");
} catch (err) {
  fail(`could not write entry.txt: ${(err as Error).message}`);
}
