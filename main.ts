// Where the GPS Finally Gives Up — make.fun entry.
// Writes the one line the navigation device says out loud at the moment
// it finally gives up on you, to /output/entry.txt.
//
// The line is the champion of a 12-candidate pool, chosen by an internal
// head-to-head tournament judged against the competition's own rubric
// (the GPS itself speaking and giving up first, a real laugh second,
// the device's flat passive-aggressive voice third, instantly got fourth,
// fresh wording fifth). See ../gps-gives-up-candidates.md for the pool
// and the tournament bracket.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "You have reached your destination. It is a cornfield. I did not choose this. You did.";

// Gate self-check (mirrors the sealed scorer): UTF-8 text, 1-200 chars,
// not only whitespace, a single line.
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry line is ${LINE.length} chars, outside 1-200`);
}
if (LINE.trim().length === 0 || LINE.includes("\n")) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
const out = LINE + "\n";
writeFileSync("/output/entry.txt", out, "utf8");
const bytes = Buffer.byteLength(out, "utf8");
console.log(`wrote ${LINE.length} chars (${bytes} bytes) to /output/entry.txt`);
