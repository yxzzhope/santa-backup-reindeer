// Entry: one printed line, nothing else.
// Santa's Backup Reindeer: The One-Line Naming Contest (make.fun)
// The whole entry is the single line printed below (capped at 160 characters).
//
// Why "Standby" works: it is both a name and a job description. Standby
// never leads the sleigh — he waits, ready, for 364 days of the year, on
// call for the one night he might actually be needed. That patient,
// slightly comic readiness is the joke and the character in a single word:
// not the star, but the reindeer Santa can text when the star goes dark.

const line =
  "Meet Standby, Santa's backup reindeer: 364 days on call for one text — 'Rudolph's nose is out.'";

if (line.includes("\n")) {
  console.error("Entry must be exactly one line.");
  process.exit(1);
}
if (line.length > 160) {
  console.error(`Entry is ${line.length} characters; the cap is 160.`);
  process.exit(1);
}

console.log(line);
