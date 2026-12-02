import { writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';

// One line, at most 280 characters, written to the output dir.
const ENTRY =
  "I know about the other sock. I have been holding its lint for three years, and unlike your alibi, mine comes out spotless on every spin.";

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log('entry.txt written:', ENTRY.length, 'chars');
