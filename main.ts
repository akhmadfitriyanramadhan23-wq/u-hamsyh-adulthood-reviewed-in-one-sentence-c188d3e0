// Adulthood, Reviewed in One Sentence — make.fun entry
// u-hamsyh-adulthood-reviewed-in-one-sentence-c188d3e0
//
// One-line store review of being an adult. Joke structure (playbook:
// rule -> literal violation -> flat consequence):
//   rule:      adulthood promises freedom
//   violation: it auto-renews into rent, bills, and a 6 a.m. alarm
//              that rings even on Sundays
//   flat end:  no refunds, no unsubscribe button
// The line is one sentence pair in review voice ("One star"),
// 154 characters, 25 words — inside the 1-160 char gate and the
// judge's 25-word cap. Deterministic: same bytes on every run.
//
// The gate is checked here before writing, so a future edit that
// pushes the line past 160 characters (or onto a second line) fails
// loudly instead of shipping an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "One star: adulthood promised freedom, then auto-renewed into rent, " +
  "bills, and a 6 a.m. alarm that rings on Sundays too. " +
  "No refunds, no unsubscribe button.";

if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} chars, gate is 1-160`);
}
if (entry.includes("\n") || entry.trim() !== entry) {
  throw new Error("entry must be a single line with no surrounding whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
