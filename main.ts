// Standby is Santa's backup reindeer: he spends 364 days on call,
// waiting for the one text that would put him in the sleigh lineup —
// "Rudolph's nose is out." The joke is that his whole year hinges on
// a single unlikely failure of Rudolph's famously reliable nose.
import { existsSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_ENTRY_LENGTH = 160;

const line =
  "Meet Standby, Santa's backup reindeer: 364 days on call for one text — 'Rudolph's nose is out.'";

// Guard: the entry must be exactly one line.
if (line.includes("\n") || line.includes("\r")) {
  console.error("Entry must not contain a newline.");
  process.exit(1);
}

// Guard: keep the entry within the length limit.
if (line.length > MAX_ENTRY_LENGTH) {
  console.error(`Entry must be at most ${MAX_ENTRY_LENGTH} characters.`);
  process.exit(1);
}

// Print exactly one line to stdout.
console.log(line);

// Also write the same line plus a trailing newline to entry.txt in the
// output directory: $MAKEFUN_OUTPUT_DIR if set, else /output if that
// directory exists, else the current directory.
const outputDir =
  process.env.MAKEFUN_OUTPUT_DIR ||
  (existsSync("/output") ? "/output" : process.cwd());

writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
