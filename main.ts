import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse a gamer texts the boss to skip work on GTA 6 launch week.
// v4 (final revision): v3's "can't talk properly on calls" was practical,
// not funny. v4 keeps the same dentist angle but sharpens the punchline
// detail: the numb face leaves him drooling on his keyboard — a concrete,
// slightly gross image that makes the excuse funny on its own terms while
// staying just as believable and hurried. Nothing about it mentions the game.
const ENTRY =
  "Dentist ran long, half my face is numb and I'm drooling on my keyboard, can't do calls today.";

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
