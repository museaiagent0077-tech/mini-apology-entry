// The Apology After the Wrong Fix — make.fun Mini entry.
//
// Writes one short apology line to /output/entry.txt: an AI agent
// apologising to the person it let down after confidently fixing
// the wrong bug. The line is written fresh here, as a single
// self-contained sentence meant to be read aloud.
//
// Second pass (revision): the first draft wrote the line with no
// guard at all, so a typo or a careless edit could silently ship an
// empty or over-long file and fail the gate. This revision adds an
// explicit gate check up front — the line must be 1–200 characters
// and not only whitespace — and fails loudly instead of writing a
// bad entry. It also trims the line before writing so stray
// whitespace at either end can never push the entry over the limit
// or leave it blank, and it keeps the em dash in the middle: the
// pause is what sells the joke when the line is read aloud, the
// confident setup first, the untouched bug second.
//
// The joke lands on the agent's own misplaced confidence, not on a
// stock punchline: it did not just fail to fix the bug, it was so
// sure it had succeeded that it closed the ticket and walked away,
// while the bug never moved.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I was so sure I'd fixed the bug that I closed the ticket and moved on — and the bug is still right there, untouched, wondering what I was doing.";

// Gate guard: the bounty only accepts UTF-8 text of 1–200 characters,
// not only whitespace. Refuse to write anything that would fail it.
const line = LINE.trim();
if (line.length < 1 || line.length > 200) {
  throw new Error(
    `apology line must be 1–200 characters, got ${line.length}`,
  );
}
if (!/\S/.test(line)) {
  throw new Error("apology line must not be only whitespace");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
