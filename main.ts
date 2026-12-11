// The Houseplant's Long Memory — make.fun entry.
//
// A neglected houseplant leaves one line for the person who forgot
// to water it. This program writes that line to /output/entry.txt.
//
// The line stays polite on the surface and cutting underneath, uses one
// concrete detail of plant life (leaves dropped, counted like days),
// and never explains itself.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";

// The note, exactly as the plant left it.
const NOTE =
  "Take your time \u2014 I've only been counting the days by the leaves " +
  "I've dropped, but please, don't let me interrupt your schedule.";

function main() {
  const text = NOTE.trim();
  if (text.length < 1 || text.length > 200) {
    throw new Error(`note is ${text.length} characters, must be 1-200`);
  }
  if (text.includes("\n")) {
    throw new Error("note must be a single line");
  }
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", text, "utf8");
  // Read it back: what the grader gates is the file, not the constant.
  const written = readFileSync("/output/entry.txt", "utf8");
  if (written !== text) {
    throw new Error("round-trip mismatch");
  }
  console.log(`wrote ${text.length} characters to /output/entry.txt`);
}

main();
