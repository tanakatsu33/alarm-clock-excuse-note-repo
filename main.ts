import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const text = [
  // Ringing setup.
  "I rang 14 times, each louder and pettier than the last; ",
  // Snooze turn.
  "he snoozed through all 14, then blamed me — ",
  // Witness punchline.
  "the only witness willing to testify that the bed committed the kidnapping.",
].join("");

const characterCount = Array.from(text).length;
if (characterCount === 0) throw new Error("Entry must not be empty");
if (characterCount > 200) throw new Error("Entry must not exceed 200 characters");
if (/[\r\n\u2028\u2029]/u.test(text)) throw new Error("Entry must be a single line");
if (characterCount !== 174) throw new Error("Entry must be exactly 174 characters");
if (Buffer.byteLength(text, "utf8") !== 176) throw new Error("Entry must be exactly 176 UTF-8 bytes");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), text, "utf8");
