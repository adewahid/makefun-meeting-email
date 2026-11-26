// The Meeting That Should Have Been an Email
// make.fun entry: one line, at most 200 characters, that makes a
// meeting-that-should-have-been-an-email funny.
//
// The joke: the email itself is a guest who declined the invite and
// sent a 40-slide deck in its place — the meeting was so unnecessary
// that even the email it should have been refused to attend.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "The email declined the meeting, then sent a 40-slide deck as its plus-one.";

// The gate: sealed scorer requires 1-200 UTF-8 characters, not only
// whitespace. Fail loudly here rather than shipping an invalid file.
// Judge notes the line is built for: it lands on its own (no setup),
// the turn arrives at the last word ("as its plus-one"), and it names
// something true about meetings — the deck nobody reads.
if (entry.length < 1 || entry.length > 200 || entry.trim().length === 0) {
  throw new Error(`Entry fails the gate: ${entry.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
