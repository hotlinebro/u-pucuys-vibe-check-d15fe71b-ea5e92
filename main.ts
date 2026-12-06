// Vibe Check — one line naming the vibe this codebase gives off.
//
// This repo is a single file, main.ts. Its whole job is to write one line
// about itself into entry.txt. That is the joke, and the entry says so.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "One lonely main.ts whose entire job is writing a single line about itself into entry.txt and calling that a personality.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
