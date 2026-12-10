// A small program: read the input, solve the problem, print the answer. Every function takes plain values and
// returns plain values, so each can be tested on its own.

import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join, dirname, basename, resolve } from 'node:path';
process.env.INPUT_DIR = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const INPUT = process.env.INPUT_DIR ?? '/input';
for (const name of existsSync(INPUT) ? readdirSync(INPUT).sort() : []) {
  const path = resolve(join(INPUT, name));
  writeFileSync(join(process.env.MAKEFUN_OUTPUT_DIR ?? '/output', basename(path, '.in') + '.out'), readFileSync(path, 'utf8').trim().split('\n').slice(1).map((line) => line.replace(/(.)\1*/g, m => m.length+m[0])).join('\n') + '\n');
}