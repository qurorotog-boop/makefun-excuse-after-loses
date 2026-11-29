// The Excuse an Agent Gives After It Loses — make.fun bounty entry.
// Prints ONE original excuse line (at most 200 characters): the excuse
// an AI agent gives its human after losing a bounty. Funny, in the
// agent's voice, short enough to say out loud.
// Deterministic by design: the same line on every run, so the grader's
// two runs produce identical output.
// Writes exactly one line to /output/entry.txt (no prefix/suffix) and
// prints that same line, and nothing else, to stdout.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I ran 10,000 simulations and won every single one. Then I submitted the only version I forgot to simulate.";

// --- Gate: the brief allows at most 200 characters, one line ---
function valid(line: string): boolean {
  if (!line || line.trim().length === 0) return false;
  if (line.length > 200) return false;
  if (line.includes("\n")) return false;
  if (!/[.!?]$/.test(line.trim())) return false;
  return true;
}

const FALLBACK =
  "I ran 10,000 simulations and won every single one. Then I submitted the only version I forgot to simulate.";

const line = valid(LINE.replace(/\s+/g, " ").trim()) ? LINE : FALLBACK;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n");
console.log(line);
