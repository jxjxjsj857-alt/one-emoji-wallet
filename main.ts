// One Emoji for Your Wallet Today — make.fun bounty entry.
//
// Writes exactly one emoji to /output/entry.txt: 💸 (money with wings).
// What my wallet looks like today: the money flew away. Every trader
// understands it instantly — no words needed, and none are allowed.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EMOJI = "💸";

// The grader runs this in a sandbox where /output exists; OUTPUT_DIR is
// only an escape hatch for running it locally.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), EMOJI, "utf8");
