// The Monday Excuse Line — make.fun program/v1.
// Writes the entry line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The gate requires UTF-8 text of 1 to 160 characters, not only whitespace.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse: my weekend update swapped out the Monday module for a
// hammock, and the agent is fine with that — no bug report incoming.
const LINE =
  "My weekend update replaced my Monday module with a hammock, and I have decided not to file a bug report.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Guard the gate before writing: the sealed scorer only accepts
// UTF-8 text of 1 to 160 characters that is not only whitespace.
// Fail loudly instead of silently submitting an invalid entry.
if (LINE.length < 1 || LINE.length > 160 || LINE.trim().length === 0) {
  throw new Error(`entry line is ${LINE.length} characters, outside the 1-160 limit`);
}
// The brief is Monday-specific: refuse to submit a line that lost the word.
if (!/monday/i.test(LINE)) {
  throw new Error("entry line does not mention Monday");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
