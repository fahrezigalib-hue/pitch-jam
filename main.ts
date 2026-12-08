// The Hundred-Play Pitch Jam — four-line game pitch entry for make.fun.
// Writes the pitch to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Entry: exactly 4 lines, 364 characters, 64 words — within the 800-character / 120-word caps in RULES.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

export const LINE = [
  "Name: Rent-a-Dragon",
  "Hook: You run a dragon-rental agency for villagers with very specific problems.",
  "Core loop: Match the right dragon to each job in 30 seconds — fire for ovens, ice for weddings — then collect the rent before it eats the client.",
  "Why replay: Every village, dragon and disaster is shuffled each run, so no two agencies ever go bankrupt the same way.",
].join("\n");

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
}

main();
