// Release Notes From Real Life — make.fun entry
// Writes one brutally honest changelog line to /output/entry.txt.
// Node 22, stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Fixed BUG-87: open tabs cut from 87 to 86. The closed tab was reopened in 40 seconds. Memory leak confirmed in the user.";

// Mirror the platform gate locally: 1-160 chars, one line, not whitespace-only.
// Fail loudly here instead of shipping an entry the scorer would refuse.
if (ENTRY.length < 1 || ENTRY.length > 160) {
  throw new Error(`entry is ${ENTRY.length} chars, gate allows 1-160`);
}
if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
  throw new Error("entry must be a single non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
