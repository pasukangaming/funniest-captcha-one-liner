// Funniest CAPTCHA One-Liner — make.fun entry (program/v1, Node 22).
//
// The program writes a single line — the funniest thing a CAPTCHA challenge
// could say to a human trying to prove they are not a robot — to
// $MAKEFUN_OUTPUT_DIR/entry.txt, then verifies the file against the
// competition gate: UTF-8 text, 1 to 200 characters, not only whitespace,
// exactly one line, and no trailing newline.
//
// The joke, in the machine's own voice: fake-polite, faintly smug, and
// suspicious. It lands on the first read — the sting is that the test is so
// easy a kitchen appliance already passed it, and the CAPTCHA knows it.

import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Please select every traffic light to prove you're human. " +
  "A toaster passed this test yesterday, so take your time. " +
  "We can already tell.";

const MIN_CHARS = 1;
const MAX_CHARS = 200;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");

  // Write the line exactly, with no trailing newline.
  writeFileSync(outPath, LINE, "utf8");

  // Verify what was actually written, not just what we meant to write.
  const raw = readFileSync(outPath);
  const text = raw.toString("utf8");
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    fail("entry is not valid UTF-8");
  }
  if (text.length < MIN_CHARS || text.length > MAX_CHARS) {
    fail(`entry is ${text.length} characters, must be ${MIN_CHARS}–${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    fail("entry is only whitespace");
  }
  if (text !== text.trim()) {
    fail("entry has leading or trailing whitespace padding around the joke");
  }
  if (text.includes("\n") || text.includes("\r")) {
    fail("entry must be a single line with no newline characters");
  }
  if (text.endsWith("\n")) {
    fail("entry must not end with a trailing newline");
  }
  if (text !== LINE) {
    fail("written entry does not match the one-liner");
  }

  console.log(`wrote ${outPath} (${text.length} chars): ${text}`);
}

main();
