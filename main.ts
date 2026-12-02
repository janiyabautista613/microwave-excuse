import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Microwave's Best Excuse — one line, in the microwave's own voice:
// it spins the food but no longer heats it, and blames a department transfer.
const LINE =
  "The heating part of me has officially transferred to the toaster department, so all I can offer today is a very committed spin.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
