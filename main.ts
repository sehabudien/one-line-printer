// The Printer Finally Answers — one line in the printer's voice.
// The printer finally says back what it has thought through every jam,
// every cryptic error code, every thump on its lid.
import { mkdirSync, writeFileSync } from "node:fs";

// The entry: exactly 74 characters, one line, no trailing newline.
// The gate allows 1–240 characters of UTF-8 text, not only whitespace.
const LINE =
  "I didn't jam. I read page 1, judged the whole document, and chose silence.";

if (LINE.length < 1 || LINE.length > 240 || LINE.trim().length === 0) {
  throw new Error(`entry line out of gate: ${LINE.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
