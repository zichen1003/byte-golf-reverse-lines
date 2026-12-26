import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const fileName = readdirSync(inputDirectory)[0];
const input = readFileSync(inputDirectory + "/" + fileName);
const output = Buffer.alloc(input.length + 1);
let outputIndex = 0;
let lineStart = 0;

for (let index = 0; index <= input.length; index++) {
  if (index === input.length || input[index] === 10) {
    if (index === input.length && lineStart === index) {
      break;
    }
    let end = index;
    while (end > lineStart) {
      if (input[end - 1] < 0x80) {
        output[outputIndex++] = input[--end];
        continue;
      }
      let start = end - 1;
      while (start > lineStart && (input[start] & 0xc0) === 0x80) {
        start--;
      }
      for (let position = start; position < end; position++) {
        output[outputIndex++] = input[position];
      }
      end = start;
    }
    output[outputIndex++] = 10;
    lineStart = index + 1;
  }
}

writeFileSync(
  outputDirectory + "/" + fileName.replace(/\.in$/, ".out"),
  output.subarray(0, outputIndex),
);
