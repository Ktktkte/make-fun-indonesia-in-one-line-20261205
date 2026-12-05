import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Paths are anchored to this script file, never to process.cwd().
// Output goes only to $MAKEFUN_OUTPUT_DIR (or /output); never into this dir.
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

const line =
  "At dawn, sulphur steam lifts off a crater lake and gamelan drifts through the mist — then breakfast: rendang still smoking on a wooden table, one morning shared by 17,000 islands. Book the flight; the steam won't wait.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
