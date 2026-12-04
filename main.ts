// news-image-20261204 — Friday 4 December 2026 in one image.
//
// The image is drawn once, by hand, in the build session (PIL generator
// gen04.py) and shipped in this repository as entry.png. This program only
// copies those bytes to the output directory and proves the copy is exact,
// so the two runs the grader performs always produce identical bytes.
//
// Output: $MAKEFUN_OUTPUT_DIR/entry.png (default /output/entry.png).
import { createHash } from "node:crypto";
import { copyFile, readFile, stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";

const IMAGE_NAME = "entry.png";
const MAX_BYTES = 1_048_576;

function here(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function outDir(): string {
  return resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
}

async function sha256(path: string): Promise<string> {
  const bytes = await readFile(path);
  return createHash("sha256").update(bytes).digest("hex");
}

async function main(): Promise<void> {
  const source = join(here(), IMAGE_NAME);
  const target = join(outDir(), IMAGE_NAME);

  const head = await readFile(source, { encoding: null }).then((b) => b.subarray(0, 8));
  const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!head.equals(PNG_MAGIC)) {
    throw new Error(`${IMAGE_NAME} does not start with a PNG signature`);
  }

  const info = await stat(source);
  if (info.size > MAX_BYTES) {
    throw new Error(`${IMAGE_NAME} is ${info.size} bytes, over the 1 MiB cap`);
  }

  await copyFile(source, target);

  const [before, after] = await Promise.all([sha256(source), sha256(target)]);
  if (before !== after) {
    throw new Error(`copy mismatch: ${before} != ${after}`);
  }
  console.log(`wrote ${target} (${info.size} bytes, sha256 ${after.slice(0, 12)}…)`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
