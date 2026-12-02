// Divorce Settlement — entrypoint that writes the one-liner to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — my alarm clock filed for divorce this morning and took the snooze button in the settlement.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${[...line].length} chars`);
