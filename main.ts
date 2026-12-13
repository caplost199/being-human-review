import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "Subscription includes back pain at thirty, mandatory nightly charging, random eye leaks, and customer support that's just my mother saying drink water — 2 stars.";

function fail(reason: string): never {
  console.error(`self-check failed: ${reason}`);
  process.exit(1);
}

const words: string[] = line.split(/\s+/).filter((w) => w !== "—");
if (line.includes("\n") || line.includes("\r")) fail("must be exactly one line");
if (words.length > 25) fail(`too many words: ${words.length} > 25`);
if (!/— \d stars\.$/.test(line)) fail("must end with a star rating");
const terminators: number = (line.match(/[.!?]/g) ?? []).length;
if (terminators !== 1 || !line.endsWith(".")) fail("must be exactly one sentence");

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`wrote entry.txt (${words.length} words, ${line.length} characters)`);

