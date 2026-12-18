import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const formula =
  "Saw {specific shipped thing}: it leaves {friction} for {who} — {small fix}, {minutes} to test?";
const example =
  "Saw Fernway's checkout-redesign launch: it leaves two taps for guest-checkout buyers on mobile Safari — single-tap guest-checkout, twenty minutes to test?";
const entry = `Formula: ${formula}\nExample: ${example}`;

const words = entry.split(/\s+/).filter(Boolean).length;
const slots = formula.match(/\{[^}]+\}/g) ?? [];
const sharedMarks = ["Saw ", ": it leaves ", " for ", " — ", ", ", " to test?"];
const followsFormula = sharedMarks.every(
  (mark) => formula.includes(mark) && example.includes(mark),
);

if (words >= 40) throw new Error(`entry has ${words} words, must be under 40`);
if (entry.length < 1 || entry.length > 280) {
  throw new Error(`entry has ${entry.length} characters, must be 1-280`);
}
if (slots.length !== 5) throw new Error(`formula has ${slots.length} slots, want 5`);
if (!followsFormula || /[{}]/.test(example)) throw new Error("example must fill every slot, brace-free");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
console.log(entry);
console.log(`words=${words} chars=${entry.length} slots=${slots.length}`);
