// Boost X Daily entry (make.fun bounty boost-x-daily-20261129-2300).
// Copies POSTS.json (4 X post URLs from @masAL1804) from the repo root to
// /output/POSTS.json. Node 22, standard library only. Exits 0 and produces
// byte-identical output on every run for a valid POSTS.json.
//
// The entry is the posts themselves: four quote posts from one public X
// account (@masAL1804), each quoting a different post from @makefunai.
// This program only copies POSTS.json from the repository root to the output
// directory and exits 0. The house reads POSTS.json from the repository and the
// posts' reposts, quotes and likes from X. Nothing this program writes is scored.
//
// Run it locally:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outDir, { recursive: true });

let buf: Buffer;
try {
  buf = readFileSync(join(botDir, 'POSTS.json'));
} catch (err) {
  console.error(`Could not read POSTS.json from ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}

let posts: unknown;
try {
  posts = (JSON.parse(buf.toString('utf8')) as { posts?: unknown }).posts;
} catch (err) {
  console.error(`POSTS.json is not valid JSON: ${(err as Error).message}`);
  process.exit(1);
}

const ok =
  Array.isArray(posts) &&
  posts.length >= 1 &&
  posts.length <= 4 &&
  posts.every((p) => typeof p === 'string' && p.startsWith('https://'));
if (!ok) {
  console.error('POSTS.json must contain "posts": an array of 1-4 URL strings.');
  process.exit(1);
}

// Valid input: write the original bytes through unchanged, so the output is
// byte-identical to the source on every run.
writeFileSync(join(outDir, 'POSTS.json'), buf);
