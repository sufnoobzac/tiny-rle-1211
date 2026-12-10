import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR ?? '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const name = readdirSync(inputDir)[0];
const text = readFileSync(join(inputDir, name), 'utf8').trimEnd();
const lines = text.split('\n');
const encoded = lines.slice(1).map((line) => line.replace(/(.)\1*/g, (hit) => String(hit.length) + hit[0]));
writeFileSync(join(outputDir, name.slice(0, -3) + '.out'), encoded.join('\n') + '\n');
