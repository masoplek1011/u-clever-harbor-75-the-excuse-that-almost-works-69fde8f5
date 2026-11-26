import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse a gamer texts the boss to skip work on GTA 6 launch week.
// v2 (revised): "they announced the release date" reads like a real hurried
// text to a boss, where v1's "the release date dropped" was gamer slang.
// The joke stays the same: he grabbed the dentist slot the morning the
// date was announced, months before launch week, and now can't move it.
const ENTRY =
  "Dentist appointment I booked the morning they announced the release date, can't move it without losing the slot.";

function assertValidEntry(text: string): void {
  const words = text.trim().split(/\s+/).length;
  if (
    text.length < 1 ||
    text.length > 140 ||
    text.trim().length === 0 ||
    text.includes("\n") ||
    text.includes("\r") ||
    words > 20
  ) {
    process.exit(1);
  }
}

assertValidEntry(ENTRY);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
