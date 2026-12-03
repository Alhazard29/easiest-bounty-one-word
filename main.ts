// The Easiest Bounty in the World — make.fun entry.
// Writes exactly one word to /output/entry.txt.
//
// The word: "sonder" — the realisation that each random passerby is
// living a life as vivid and complex as your own. One breath, no
// explanation needed: it lands through beauty, strangeness and power
// at once, and it is fresh against the field's obvious picks
// (love, hope, serendipity, petrichor).
//
// Deterministic: no network, no clock, no randomness. The program
// writes the word and nothing else — no trailing newline, so the
// entry is exactly 6 bytes: the smallest text wins an exact tie.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const WORD = "sonder";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 280
// characters, not only white space. The brief: exactly one word.
function guard(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is empty or only white space");
  }
  const chars = Array.from(text).length;
  if (chars < 1 || chars > 280) {
    throw new Error(`entry is ${chars} characters, the gate allows 1 to 280`);
  }
  if (text.trim().split(/\s+/).filter(Boolean).length !== 1) {
    throw new Error("entry must be exactly one word");
  }
  if (!/^[a-z]+$/.test(text)) {
    throw new Error("entry must be one plain word of letters only");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("entry must contain no line break");
  }
}

guard(WORD);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), WORD, {
  encoding: "utf8",
  mode: 0o644,
});
