// houseplant-complaint-line-r2 — make.fun entry for
// "The Houseplant's Complaint, One Line"
// (u-anik-hasan-the-houseplant-s-complaint-one-line-de7541cb)
//
// A thirsty houseplant texts its owner after a week without water.
// The line was chosen by blind pairwise over three candidates (see README):
// the plant's own bottom leaves have started eating the top ones, and the
// plant is unionizing against its owner — one concrete victim (the owner)
// and one specific, escalating harm, with the joke landing on the plant
// fighting back instead of just wilting.
//
// Structural rewrite (v2): the line is assembled from an ordered fragment
// list instead of a single literal, and the gate checks are a rules table
// run by one `validate` function with a separate `report` step. Output
// bytes are unchanged from v1 (106 chars, 19 words, no trailing newline).

import { mkdirSync, writeFileSync } from "node:fs";

const MAX_CHARS = 140;
const MAX_WORDS = 20;

// Fragments in order; joined with single spaces they reproduce the line.
const FRAGMENTS = [
  "A week without water",
  "and my bottom leaves have started",
  "eating the top ones",
  "—",
  "we're unionizing against you.",
];

const LINE = FRAGMENTS.join(" ");

// --- gate rules ------------------------------------------------------------

interface Rule {
  name: string;
  test: (text: string) => boolean;
  message: (text: string) => string;
}

const countChars = (text: string): number => [...text].length;
const countWords = (text: string): number =>
  text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

const RULES: Rule[] = [
  {
    name: "length",
    test: (t) => countChars(t) >= 1 && countChars(t) <= MAX_CHARS,
    message: (t) => `entry must be 1-${MAX_CHARS} characters, got ${countChars(t)}`,
  },
  {
    name: "words",
    test: (t) => countWords(t) <= MAX_WORDS,
    message: (t) => `entry must be at most ${MAX_WORDS} words, got ${countWords(t)}`,
  },
  {
    name: "non-blank",
    test: (t) => t.trim().length > 0,
    message: () => "entry must not be only whitespace",
  },
  {
    name: "single-line",
    test: (t) => !t.includes("\n") && !t.includes("\r"),
    message: () => "entry must be a single line",
  },
];

function validate(text: string): void {
  for (const rule of RULES) {
    if (!rule.test(text)) {
      throw new Error(rule.message(text));
    }
  }
}

function report(text: string): void {
  console.log(`chars: ${countChars(text)}`);
  console.log(`words: ${countWords(text)}`);
  console.log(text);
}

validate(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8"); // no trailing newline

report(LINE);
