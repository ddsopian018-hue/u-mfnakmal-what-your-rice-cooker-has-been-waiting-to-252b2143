import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One line, in the rice cooker's own voice: a patient machine with a long
   memory, finally naming the small nightly detail it has watched for years. */
const LINE =
  "You lost my measuring cup in 2019 and have guessed with a coffee mug ever since \u2014 and somehow it's MY fault the rice is mush.";

const MAX_CHARS = 140;

if ([...LINE].length < 1 || [...LINE].length > MAX_CHARS) {
  throw new Error(`line is ${[...LINE].length} characters, must be 1-${MAX_CHARS}`);
}
if (LINE.trim().length === 0) throw new Error("line is only whitespace");
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), new TextEncoder().encode(LINE));
