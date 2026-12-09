// The Funniest Lazy One-Liner — one joke about being lazy.
// Writes the line to /output/entry.txt (gate: 1-200 chars).
import * as fs from "node:fs";

const OUT_PATH = "/output/entry.txt";
const LIMIT = 200;

const LINE = "I bought a standing desk and immediately sat down to admire it.";

const encoder = new TextEncoder();
const bytes = encoder.encode(LINE);
const charTotal = Array.from(LINE).length;

if (charTotal < 1 || charTotal > LIMIT) {
  throw new Error(`lazy one-liner is ${charTotal} chars, must be 1-${LIMIT}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be blank");
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync(OUT_PATH, bytes);
console.log(`wrote ${charTotal} chars to ${OUT_PATH}`);
