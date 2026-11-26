import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse a gamer texts the boss to skip work on GTA 6 launch week.
// v3 (revised): v2's "the morning they announced the release date" winked
// at the launch and read like a confession, not an excuse a tired manager
// would almost believe. v3 drops the wink entirely: a dentist appointment
// today that ran long and left half his face numb, so he can't talk
// properly on calls. A real, specific, boring detail — the excuse almost
// works because nothing about it mentions the game.
const ENTRY =
  "Dentist appointment ran long, half my face is numb so I can't talk properly on calls today.";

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
