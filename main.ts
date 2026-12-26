// Standby is the reindeer nobody puts on a Christmas card.
// His whole job is waiting by the phone for almost the entire year,
// just in case the famous glowing nose has an off night and Santa
// needs a substitute at the front of the sleigh. One short text is
// all it would take to turn 364 quiet days into his big moment.

const MAX_LINE_LENGTH = 160;

const line =
  "Meet Standby, Santa's backup reindeer: 364 days on call for one text — 'Rudolph's nose is out.'";

if (line.includes("\n")) {
  process.exit(1);
}

if (line.length > MAX_LINE_LENGTH) {
  process.exit(1);
}

console.log(line);
