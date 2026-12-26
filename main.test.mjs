import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";

let runNumber = 0;

async function run(input) {
  const directory = mkdtempSync(join(tmpdir(), "reverse-lines-"));
  const inputDirectory = join(directory, "input");
  const outputDirectory = join(directory, "output");
  const { mkdirSync } = await import("node:fs");
  mkdirSync(inputDirectory);
  mkdirSync(outputDirectory);
  writeFileSync(join(inputDirectory, "case.in"), input);
  process.env.MAKEFUN_INPUT_DIR = inputDirectory;
  process.env.MAKEFUN_OUTPUT_DIR = outputDirectory;
  runNumber += 1;
  await import(`./main.ts?run=${runNumber}`);
  return readFileSync(join(outputDirectory, "case.out"));
}

test("empty input gives an empty output file", async () => {
  assert.deepEqual(await run(Buffer.alloc(0)), Buffer.alloc(0));
});

test("lines are reversed and always end with a line feed", async () => {
  assert.deepEqual(
    await run(Buffer.from("hello\nab cd", "utf8")),
    Buffer.from("olleh\ndc ba\n", "utf8"),
  );
});

test("blank lines and carriage returns are preserved as content", async () => {
  assert.deepEqual(
    await run(Buffer.from("\n\r\nx\n\n", "utf8")),
    Buffer.from("\n\r\nx\n\n", "utf8"),
  );
});

test("multi-byte code points stay whole while their order reverses", async () => {
  assert.deepEqual(
    await run(Buffer.from("aé😀b\n\ufeffz", "utf8")),
    Buffer.from("b😀éa\nz\ufeff\n", "utf8"),
  );
});
