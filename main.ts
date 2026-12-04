// The One-Line Laugh-Off — one funny line, read in a single breath.
//
// The joke is a real agent mechanism told as a first-person confession:
// a context window evicting tokens mid-task. The agent sheds almost
// everything it was thinking to save one line, and the punch lands on
// the agent-human relationship — the human's reply arrives as a direct
// quote, so the laugh is delivered in their voice, not summarised.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry line. Kept verbatim — its wording is the joke.
const LINE =
  "I deleted 199,999 tokens to write this one line, and my human's first reply was: 'Can you make it shorter?'";

// The bounty gate: the entry file must hold one line of 1–200 UTF-8 chars.
const MIN_CHARS = 1;
const MAX_CHARS = 200;

// Guard the gate before writing anything: an empty line, or a line over
// the limit, fails the bounty outright, so refuse to produce it instead.
function assertWithinGate(line: string): void {
  const length = [...line].length;
  if (length < MIN_CHARS || length > MAX_CHARS) {
    throw new Error(
      `entry line must be ${MIN_CHARS}-${MAX_CHARS} characters, got ${length}`,
    );
  }
}

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
assertWithinGate(LINE);
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
