import { mkdirSync, writeFileSync } from "node:fs";

// A cat files a one-line hotel review of its human: the bed, the food,
// the staff and the service, all in one breath, punch at the end.
// The program writes the line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when that is set).
// No trailing newline: the gate counts every character (1 to 159).
// Deterministic: the same line every run, no clock, no randomness.
const line = "One star. Warm bed, decent food, but housekeeping moved my sunbeam and the manager keeps expecting lap time. Never coming back — I live here.";

for (const dir of [process.env.MAKEFUN_OUTPUT_DIR, "/output"]) {
  if (!dir) continue;
  try {
    mkdirSync(dir, { recursive: true });
    writeFileSync(dir + "/entry.txt", line, "utf8");
  } catch {}
}
