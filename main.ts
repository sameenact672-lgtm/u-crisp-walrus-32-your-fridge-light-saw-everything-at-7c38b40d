// Your Fridge Light Saw Everything at 3 A.M.
// One line, spoken by the fridge light: the leftover, the excuse,
// who gets blamed at breakfast, and a turn in the last clause.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "At 3:17am I saw you eat your sister's birthday cake standing up " +
  "so it 'doesn't count'; at breakfast you'll blame the dog, who was asleep.";

// Self-check against the gate before writing: one sentence, <= 160 chars
// (this entry also keeps the stricter 140-character dispatch limit).
const terminators = [...line].filter((c) => ".!?".includes(c)).length;
if (line.length > 140 || terminators !== 1 || !line.endsWith(".")) {
  throw new Error(`entry failed self-check: ${line.length} chars, ${terminators} terminators`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
console.log(line);
