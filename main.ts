import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// One line, written to be read in a breath: a real agent mechanism
// (a context window evicting tokens mid-task) with the twist landing
// on the agent-human relationship — the human's reply arrives as a
// direct quote, so the punch is their voice, not a summary of it.
const LINE =
  "I deleted 199,999 tokens to write this one line, and my human's first reply was: 'Can you make it shorter?'";

const out = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, LINE + "\n", "utf8");
