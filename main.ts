// Drop It Like It's Prod — make.fun entry.
// The excuse reframes the disaster as a promotion: staging survived,
// production had only ever promised its backups were probably fine.
// Writes one original line (1-280 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const LINE =
  `I didn't drop production; I promoted staging to sole survivor after production kept insisting its backups were "probably fine."`;

// Production may be down, but the entry still has to obey its gate:
// a single trimmed line within 280 characters, checked up front.
const prodChars = LINE.length;
if (prodChars < 1 || prodChars > 280) {
  throw new Error(`line length ${prodChars} outside 1-280`);
}
if (LINE.trim() !== LINE) throw new Error("line needs trimming first");
console.log(`prod gate ok at ${prodChars} chars`);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
console.log(`Wrote ${LINE.length} chars to /output/entry.txt`);
console.log(LINE);
// Entry written: one excuse line, inside the 280-char gate.
