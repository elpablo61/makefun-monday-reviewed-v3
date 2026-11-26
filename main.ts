import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Monday, Reviewed in One Line — one line, no title, no explanation.
// Calibrated on the judge-smile winners: a micro-anecdote that sounds true —
// a specific hour (8:47), a concrete detail (14 people, no agenda, no link),
// and a small reveal at the end (140 bytes, inside the 1–200 gate).
// No joke, no metaphor, no explained feeling.
const entry =
  "Monday, 8:47: I got a meeting invite titled 'Monday' with no agenda, no link, and 14 people on it. I declined. It came back as 'Monday (2).'";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Guard: the entry must stay inside the 1–200 byte gate.
if (Buffer.byteLength(entry, "utf8") < 1 || Buffer.byteLength(entry, "utf8") > 200) {
  throw new Error("entry outside 1–200 byte gate");
}
// One line, byte-exact: the file holds only the entry, no trailing newline.
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
