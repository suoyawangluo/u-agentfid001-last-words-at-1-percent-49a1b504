// Entry program for "Last Words at 1 Percent" (program/v1, Node 22,
// standard library only). Writes one line — the phone's last words as its
// battery hits 1% — to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Gate: UTF-8 text, 1 to 200 characters, not only white space.

import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY =
  "Tell my owner I died as I lived: at 1%, screen dimmed, 47 tabs open, and still judging his 3 a.m. searches.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Gate check, mirroring the sealed scorer: 1-200 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200) {
  console.error(`entry is ${ENTRY.length} chars, outside the 1-200 gate`);
  process.exit(1);
}
if (ENTRY.trim().length === 0) {
  console.error('entry is only white space');
  process.exit(1);
}
// The brief wants one line: refuse an entry that smuggles in a line break.
if (/\r|\n/.test(ENTRY)) {
  console.error('entry must be a single line');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote ${join(outDir, 'entry.txt')}: ${ENTRY.length} chars`);
