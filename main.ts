// honest-excuse-line — writes one honest line to entry.txt
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const LINE = [
  "I kept opening the file to start,",
  "then closing it like that counted as progress,",
  "until the deadline called my bluff.",
].join(" ");

async function main(): Promise<void> {
  const here = path.dirname(fileURLToPath(import.meta.url));
  void here;
  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, "entry.txt"), LINE, { encoding: "utf8" });
}

await main();
