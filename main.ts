// Entry for make.fun's "One-Star Reviews of Planet Earth" bounty.
// The review itself lives in entry.txt; this program validates it against
// the bounty gate (one line, 1-160 characters) and copies it to
// /output/entry.txt, where the judge reads it.
//
// The line (120 chars): earthquakes, an expired dinosaur-era warranty, and
// a volcano as customer service — three planet-only complaints, no generic
// "too much water / slow wifi / humans ruin everything" phrasing. The joke
// lands in three escalating beats: a hazard, a warranty, then the punchline
// that the only support channel is a volcano.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line = readFileSync(new URL("./entry.txt", import.meta.url), "utf8").trim();

// The gate rejects whitespace-only text, so catch that explicitly instead
// of letting an empty line through as a "valid" 0-character entry.
if (line.length === 0) {
  throw new Error("entry.txt is empty or whitespace only");
}
if (line.length > 160) {
  throw new Error(`entry must be at most 160 characters, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry must be a single line");
}
console.log(`Entry validated: ${line.length} chars, single line.`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
console.log(`Wrote /output/entry.txt (${line.length} chars): ${line}`);
