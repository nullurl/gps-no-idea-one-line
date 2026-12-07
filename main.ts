// gps-no-idea-one-line — make.fun "The GPS Has No Idea Where You Are".
// One joke line, spoken by a GPS unit to a driver who is completely lost:
// the calm, chirpy voice stays cheerful while confidently sending the
// driver somewhere no road goes. Writes the line to /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "In 400 feet, turn left into the lake. I checked twice — the lake is the fastest route.";

// The gate wants UTF-8 text of 1 to 200 characters, a single line.
const problems: string[] = [];
if (LINE.length < 1 || LINE.length > 200) {
  problems.push(`line is ${LINE.length} characters, gate wants 1-200`);
}
if (!LINE.trim()) problems.push("line is only white space");
if (/[\r\n]/.test(LINE)) problems.push("line must be a single line");
// A spoken GPS line should end on its punchline, not trail off mid-word.
if (!/[.!?]$/.test(LINE)) problems.push("line should end with terminal punctuation");
if (problems.length > 0) {
  throw new Error(`entry line rejected: ${problems.join("; ")}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

if (readFileSync(outPath, "utf8") !== LINE + "\n") {
  throw new Error("entry.txt does not match the line");
}

console.log(`wrote ${LINE.length} characters to ${outPath}`);
