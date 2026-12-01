// Funniest One-Line Programmer Horoscope entry program.
// Writes one fixed horoscope line to /output/entry.txt.
// It is the complete entry for the horoscope competition.
//
// The line (140 chars): reads like a real horoscope — Venus transit,
// this-week forecast, second person — until the last four words land
// the joke: the approval came from someone who never read the code.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY_LINE =
  "Venus enters your code review this week: you will get kind comments, tiny suggestions, and an approval from someone who never read the code.";
const OUTPUT_PATH = process.env.OUTPUT ?? "/output/entry.txt";

function main(): void {
  // Gate self-check: the entry must be UTF-8 text of 1-159 characters,
  // not only white space, in a single line. Refuse to write otherwise.
  if (
    ENTRY_LINE.length < 1 ||
    ENTRY_LINE.length > 159 ||
    ENTRY_LINE.trim().length === 0 ||
    ENTRY_LINE.includes("\n")
  ) {
    throw new Error(
      `entry line fails the gate: ${ENTRY_LINE.length} chars`,
    );
  }
  // Make sure the output directory exists before writing.
  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  // Write exactly the horoscope line, adding no trailing newline.
  writeFileSync(OUTPUT_PATH, ENTRY_LINE, "utf8");
}

main();
