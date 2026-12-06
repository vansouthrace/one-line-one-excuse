import { mkdirSync, writeFileSync } from "node:fs";

// One funny sentence excusing why a game studio delayed its biggest game again.
const ENTRY = `We delayed the game because the loading screen tips got so good that playtesters refused to leave the loading screen.`;

const MIN_CHARS = 1;
const MAX_CHARS = 200;

const length = [...ENTRY].length;
if (length < MIN_CHARS || length > MAX_CHARS) {
  throw new Error(`entry is ${length} chars, must be ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
// The entry must be a single sentence: exactly one terminal period, at the end.
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`wrote /output/entry.txt (${length} chars)`);
