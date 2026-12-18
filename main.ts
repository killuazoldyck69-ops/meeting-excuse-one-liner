// Writes one excuse sentence (19 words) to entry.txt.
import { mkdirSync, writeFileSync } from 'node:fs';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const entry = 'Sorry, I was preparing so thoroughly for the meeting that I accidentally attended it entirely in my head.\n';
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry, 'utf8');
