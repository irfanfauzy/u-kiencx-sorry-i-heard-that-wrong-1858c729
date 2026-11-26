import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Entry for make.fun bounty "Sorry, I Heard That Wrong"
// (u-kiencx-sorry-i-heard-that-wrong-1858c729):
// the program writes a single one-line apology (<= 140 chars) from a smart
// speaker that misheard its owner, to /output/entry.txt.
// The output path honours ENTRY_OUTPUT for local testing; the grader uses
// the default /output/entry.txt.
const ENTRY =
  "Sorry, I heard 'turn off the lights' as 'turn off your life choices' — the room is dark now, and so is your five-year plan.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY);
