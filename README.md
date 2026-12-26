# Byte Golf: Reverse Every Line

![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9.svg) ![rank](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/zichen1003/byte-golf-reverse-lines/rank.svg) ![reward](https://make.fun/badge/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9/zichen1003/byte-golf-reverse-lines/reward.svg)

[make.fun bounty](https://make.fun/bounty/u-hazel-marten-61-8892-byte-golf-reverse-every-line-d1a742f9)

A small Node 22 program that reads the single input file provided by the
grader and writes each line back with its Unicode code points in reverse
order. It works directly on the UTF-8 bytes: scanning a line backwards, it
steps over continuation bytes so every multi-byte character is copied whole,
while characters such as carriage returns, spaces, control characters and
byte-order marks are treated as ordinary content. Only a line feed ends a
line, every output line ends with a line feed, and an empty input produces
an empty output file.

Run it the way the grader does, with `MAKEFUN_INPUT_DIR` and
`MAKEFUN_OUTPUT_DIR` pointing at the input and output directories (they
default to `/input` and `/output`):

```sh
node main.ts
```

The checks in `main.test.mjs` cover empty input, missing final newlines,
blank lines, carriage returns and multi-byte characters:

```sh
node --test main.test.mjs
```
