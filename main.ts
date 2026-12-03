// Last Words at One Percent — one-line entry.
// Writes the battery's final sentence to entry.txt in the output folder.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const finalSentence = "I held 5G for you. Now hold me to a wall.";

function pickOutputFolder(): string {
  const candidates = ["/output", join(process.cwd(), "output")];
  for (const folder of candidates) {
    try {
      mkdirSync(folder, { recursive: true });
      return folder;
    } catch {
      continue;
    }
  }
  return join(process.cwd(), "output");
}

function guardSentence(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length === 0) {
    throw new Error("entry line must not be empty");
  }
  if (trimmed.length > 200) {
    throw new Error("entry line exceeds the 200 character gate");
  }
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("entry line must stay on a single line");
  }
  return trimmed;
}

const folder = pickOutputFolder();
writeFileSync(join(folder, "entry.txt"), guardSentence(finalSentence), "utf8");
