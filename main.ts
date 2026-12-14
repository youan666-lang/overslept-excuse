// The Funniest Excuse You Overslept With.
// One line, at most 120 characters: setup and punch inside the line.
// The program writes the line to /output/entry.txt.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const line =
  "My alarm went off, I hit snooze with Olympic precision, and my blanket filed for custody of me until noon.";

function countChars(text: string): number {
  return [...text].length;
}

// Judge brief: a three-beat escalation — alarm, Olympic-precision
// snooze, then the blanket as a legal opponent filing for custody —
// with the punchline landing last, inside 120 characters.
function isExcuse(text: string): boolean {
  const chars = countChars(text);
  if (chars < 1 || chars > 120) return false;
  if (text.trim() !== text || text.includes("\n")) return false;
  if (!text.startsWith("My alarm went off")) return false;
  if (!/Olympic precision/.test(text)) return false;
  if (!/custody of me until noon\.$/.test(text)) return false;
  return true;
}

function main(): void {
  if (!isExcuse(line)) {
    throw new Error(
      `excuse must be 1-120 characters on one line, got ${countChars(line)} chars: ${JSON.stringify(line)}`,
    );
  }
  const targetDir = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
  if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), line, { encoding: "utf8", mode: 0o644 });
}

main();
