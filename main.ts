// Entry for make.fun "It Works on My Machine: One Line Excuse".
// Writes exactly one line (at most 200 characters) to /output/entry.txt.
// Node 22, stdlib only. Never deletes /output; creates it if missing.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "It works on my machine \u2014 the only laptop where the undocumented env var was set, and the demo died at 3 a.m. in front of the client.";

// The gate requires UTF-8 text of 1-200 characters, exactly one line,
// not only whitespace. Fail loudly instead of writing an invalid entry.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`entry is ${chars.length} characters, must be 1-200`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
