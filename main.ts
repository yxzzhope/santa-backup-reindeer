// Santa's Backup Reindeer: The One-Line Naming Contest (make.fun)
// The whole entry is the single line printed below (capped at 160 characters).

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
