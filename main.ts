import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Mom just joined the group and read everything. Nobody type. Nobody.";

const MAX_WORDS = 25;
const MAX_CHARS = 280;

function check(text: string): void {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  if (words < 1 || words > MAX_WORDS) throw new Error(`bad word count: ${words}`);
  if (text.length < 1 || text.length > MAX_CHARS) throw new Error(`bad length: ${text.length}`);
}

check(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE + "\n", "utf8");
