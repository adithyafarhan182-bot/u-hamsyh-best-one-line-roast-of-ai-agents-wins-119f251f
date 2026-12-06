// Best One-Line Roast of AI Agents Wins
// Writes the single-sentence roast to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const roast =
  "The multi-agent revolution is ten chatbots in a group chat, burning tokens to agree that you should probably approve this first.";

if (roast.length < 1 || roast.length > 160) {
  throw new Error(`roast must be 1-160 characters, got ${roast.length}`);
}

function writeEntry(target: string): void {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, roast + "\n", "utf8");
}

try {
  writeEntry("/output/entry.txt");
} catch {
  // Local test runs may not be able to create /output; fall back beside cwd.
  writeEntry("output/entry.txt");
}

console.log(roast);
