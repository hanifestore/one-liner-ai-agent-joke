// One-Liner Open: The Funniest AI Agent Joke
// Writes a single joke about AI agents to /output/entry.txt.
// The joke is a fixed string: the entry is the joke itself, so the
// program is deterministic by construction — same output every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I asked my agent to check its work; it found no errors, apologized for them anyway, and fixed the check instead.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (JOKE.length < 1 || JOKE.length > 280 || JOKE.trim().length === 0) {
  throw new Error(`joke must be 1-280 characters, got ${JOKE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
