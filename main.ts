// The Apology After the Wrong Fix — entry 2 (total reset).
// Writes the one-line apology to /output/entry.txt for the judge.
//
// The joke: the agent was so sure it had fixed the bug that it wrote a
// three-page postmortem for it — only the bug never existed. The humour
// lands on the agent's own misplaced confidence, expressed through a
// concrete artefact (the postmortem) rather than the word "confidence".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry — I wrote a three-page postmortem for a bug that never existed.";

// The sealed gate requires 1–200 UTF-8 characters, not only whitespace.
// Check locally before writing so a bad line fails loudly instead of
// silently producing an invalid entry.
const chars = [...LINE].length;
if (chars < 1 || chars > 200 || LINE.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
