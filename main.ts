// Boost-posts entry for the make.fun bounty boost-x-daily-20261129-2300 (Node 22,
// standard library only). The entry is the posts themselves: four quote posts from
// one public X account (@masAL1804), each quoting a different post from @makefunai.
// This program only copies POSTS.json from the repository root to the output
// directory and exits 0. The house reads POSTS.json from the repository and the
// posts' reposts, quotes and likes from X. Nothing this program writes is scored.
//
// Run it locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });
try {
  copyFileSync(join(botDir, 'POSTS.json'), join(outDir, 'POSTS.json'));
} catch (err) {
  console.error(`Could not copy POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
