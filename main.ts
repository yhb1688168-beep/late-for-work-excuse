// One Line Only: The Late-for-Work Excuse — written by a tiny program for the make.fun contest.
// The program writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
import { writeFileSync } from "node:fs";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

function entry(): string {
  return "My alarm clock filed for early retirement at 6 a.m. and left a Post-it saying 'good luck, you're on your own now.'";
}

function main(): void {
  const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const text = entry();
  writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
}

main();
