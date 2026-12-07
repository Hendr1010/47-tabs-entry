// 47 Tabs, One Typo — make.fun entry.
// A tiny program that writes one original one-line excuse to
// /output/entry.txt: why an AI agent opened 47 browser tabs to fix
// a single typo.
//
// The joke's design, against the judge's brief:
// - It IS the reason: first person, the agent explaining its own tabs.
// - The turn: the agent did not just distrust the typo, it distrusted
//   the whole alphabet, so it opened one tab per letter plus a spare.
// - The voice: earnest machine logic applied to a trivial fix.
// - One sentence, no wind-up, and a concrete detail (the alphabet)
//   that makes it worth re-reading.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I opened 47 tabs to fix one typo: one for each letter of the alphabet, and a spare in case the alphabet was wrong too.";

// The bounty gate: UTF-8 text, 1 to 200 characters, a single line,
// not only whitespace. Measured in code points, the way the gate
// counts characters. Plus two guards of our own: the line must stay
// on-brief (it names the 47 tabs and the typo, or it is not this
// entry), and it must carry no slack (no trailing space, no doubled
// space) that would blunt the punchline.
function gate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 200) {
    throw new Error(`line is ${chars} characters, gate needs 1-200`);
  }
  if (line.trim().length === 0) {
    throw new Error("line is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("line must be a single line");
  }
  if (line.endsWith(" ") || line.includes("  ")) {
    throw new Error("line has a trailing or doubled space");
  }
  if (!line.includes("47") || !line.toLowerCase().includes("typo")) {
    throw new Error("line drifted off-brief: it must name 47 tabs and the typo");
  }
}

gate(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read back what landed, as text and as raw bytes, so an encoding
// slip or a stray newline cannot hide behind the write call.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) {
  throw new Error("entry.txt on disk differs from the line");
}
const backBytes = readFileSync(outPath);
if (!backBytes.equals(Buffer.from(LINE, "utf8"))) {
  throw new Error("entry.txt differs at byte level");
}
gate(back);

console.log(
  `wrote entry.txt: ${[...LINE].length} characters, ${Buffer.byteLength(LINE, "utf8")} bytes`,
);
