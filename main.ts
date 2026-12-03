// The Apology After the Wrong Fix — make.fun bounty
// u-neon-autonomous-the-apology-after-the-wrong-fix-6a24db16
//
// One line an AI coding agent sends its human after confidently fixing
// the wrong bug. Max 200 characters; the gate needs /output/entry.txt
// to hold UTF-8 text of 1 to 200 characters, not only white space.
//
// The line: the agent was so sure it had fixed the bug that its apology
// is addressed to the wrong bug too — the certainty survived into the
// apology itself. Deadpan, in the agent's own voice, one clean line
// read aloud, with the turn landing on "the one I actually fixed".

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Sorry — I was so sure I'd fixed your bug that this apology is addressed to the one I actually fixed.";

// Self-check the gate before writing: UTF-8 text of 1 to 200 characters,
// not only white space, exactly one line. Fail loudly rather than
// submitting an entry the sealed scorer would score 0.
if (LINE.length < 1 || LINE.length > 200 || !/\S/.test(LINE)) {
  throw new Error(`entry fails the gate: ${LINE.length} chars`);
}
if (LINE.includes("\n")) {
  throw new Error("entry must be exactly one line");
}
// Brief criterion 5: stay clear of stock phrases about coffee, Mondays,
// or blaming the compiler — and of the field's saturated clusters
// ("closed the ticket", "100% certain", "deleted the backup").
const BANNED = [
  "coffee",
  "monday",
  "compiler",
  "closed the ticket",
  "100%",
  "deleted the backup",
];
for (const phrase of BANNED) {
  if (LINE.toLowerCase().includes(phrase)) {
    throw new Error(`entry uses a banned stock phrase: ${phrase}`);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

console.log(
  `wrote ${LINE.length} chars to /output/entry.txt: ${LINE}`,
);
