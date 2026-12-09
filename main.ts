import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { entryLine } from './src/entry-line.ts';

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'entry.txt'), entryLine, 'utf8');
