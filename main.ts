// Drama Queen Houseplant — make.fun entry (program/v1, Node).
//
// The task: write ONE line in the voice of a houseplant nobody has
// watered — as dramatic and as funny as possible. The judge reads
// entries in pairs and weighs, in order: on-subject complaint first,
// then drama, then humor, then voice, then freshness.
//
// Three candidate lines I weighed before choosing the entry:
//
//   A. "Day 43 without water. I have started writing my will in the
//      dust on my own leaves."
//      — Absurd precision ("Day 43", a counted, oddly specific number
//      rather than a round one) makes the neglect concrete and
//      countable; the turn ("writing my will in the dust on my own
//      leaves") raises the stakes to doom while staying deadpan and
//      visual. One clear voice: a theatrical plant calmly preparing
//      for its own end. Fresh angle — a will, not a plea for water.
//
//   B. "You watered the succulent and walked straight past me. I have
//      memorized your face for the trial."
//      — Strong betrayal and open accusation, and the trial twist is
//      funny. Weaker than A because the neglect itself is only implied
//      (walked past me) instead of stated outright, so it scores lower
//      on the judge's first criterion, the on-subject complaint.
//
//   C. "I asked for one sip and got a pep talk about resilience. I am
//      a plant, not a motivational poster."
//      — Good wounded dignity and a clean deadpan turn, but the
//      "motivational poster" punchline is a more familiar joke shape
//      than A's will-in-the-dust, so it loses on freshness.
//
// Chosen: A. It is the only candidate that hits all five criteria at
// once — explicit neglect, doom-level stakes, an absurd-precision
// twist, one consistent dramatic voice, and an angle the judge is
// unlikely to have read a hundred times.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Day 43 without water. I have started writing my will in the dust on my own leaves.";

// Gate: entry.txt must be UTF-8, 1-140 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`Entry is ${ENTRY.length} characters; gate needs 1-140.`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Write exactly the line: no trailing newline, no BOM, so the file's
// byte length equals the line's length and every run is identical.
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
