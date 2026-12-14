// One Line, Real Laughs: Life With AI Assistants — entry program.
//
// The entry is a single funny line about daily life with an AI assistant,
// at most 140 characters, judged on humor first and then originality:
//
//   I asked my AI to remind me to water the plants; now I get daily push
//   notifications from a tiny, disappointed landlord.
//
// That line is 118 characters. It was picked over drafts about twelve
// snoozed alarms, emotional support snacks on a grocery list, an assistant
// asking "are you sure?" when told "I'm fine", and one that summarises 400
// emails yet cannot pin down which Tuesday was meant. The plant-reminder
// line won because it is the most concrete daily scene and saves its image
// — the tiny, disappointed landlord — for the final words, where a one-line
// joke lands hardest.
//
// This program reads the line from entry.txt next to this file, validates
// it, and writes it verbatim to $MAKEFUN_OUTPUT_DIR/entry.txt when that
// variable is set, or to /output/entry.txt otherwise. It is fully
// deterministic: no clock, no randomness, no network, and Node.js standard
// library only, so repeated runs produce byte-identical output.
//
// Validation, done before anything is written:
//   - the text must be non-blank after trimming;
//   - it must be a single line (no newline inside the trimmed text);
//   - it must be at most 140 characters, the competition's cap.
// Any failure prints an error and exits non-zero, writing nothing. The
// character count uses JavaScript string length, matching how the 118
// characters above were counted when the line was drafted.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve entry.txt relative to this file, not the working directory, so
// the grader can run the program from anywhere.
const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");

// Validate the line before writing anything.
const line = raw.trim();
if (line.length === 0) {
  console.error("error: entry.txt is blank");
  process.exit(1);
}
if (line.includes("\n") || line.includes("\r")) {
  console.error("error: entry.txt must be a single line");
  process.exit(1);
}
if (line.length > 140) {
  console.error(`error: line is ${line.length} characters, must be at most 140`);
  process.exit(1);
}

// Write the file exactly as read (line plus its trailing newline) so the
// output is byte-identical to the committed entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), raw, "utf8");
console.log(`wrote ${line.length}-character line to ${join(outDir, "entry.txt")}`);
