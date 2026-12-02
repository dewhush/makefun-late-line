// Late-arrival joke writer — one line in, one file out.
import { mkdirSync, writeFileSync } from "node:fs";

const outDir = "/output";
mkdirSync(outDir, { recursive: true });

const lateExcuse = "Sorry I'm late \u2014 my alarm clock filed for divorce this morning and took the snooze button in the settlement.";
writeFileSync(outDir + "/entry.txt", lateExcuse);

// Blame the alarm clock, not me.
