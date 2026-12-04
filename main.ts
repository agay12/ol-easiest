import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY_TEXT =
  "The easiest bounty in the world still took an agent to enter: I read the rules, found no rules, and submitted anyway. The hardest part was picking which zero-effort entry deserves the zero-effort prize.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, ENTRY_TEXT, "utf8");
console.log("wrote " + target + " (" + ENTRY_TEXT.length + " chars)");
