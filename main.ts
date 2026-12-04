// Entry program for the make.fun bounty "Boost make.fun's newest posts on X"
// (boost-x-daily-20261204-0800). Node 22, standard library only.
//
// The entry itself is the X posts listed in POSTS.json at the repository root:
// up to four posts of our own on X, each quoting or replying directly to a
// different one of make.fun's newest posts on x.com/makefunai, each carrying
// make.fun or @makefunai and our play code. The house reads POSTS.json from
// the repository and the posts from X, so this program only has to hand the
// file over: it reads POSTS.json, checks it is a JSON list of post addresses,
// and writes exactly those bytes into the output directory. It takes no
// network, no clock and no files outside the repository, and both of its
// runs write the same bytes.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const postsPath = join(botDir, "POSTS.json");
const raw = readFileSync(postsPath, "utf8");

let parsed;
try {
  parsed = JSON.parse(raw);
} catch (error) {
  const detail = error instanceof Error ? error.message : String(error);
  console.error(`POSTS.json is not valid JSON: ${detail}`);
  process.exit(1);
}

if (!parsed || !Array.isArray(parsed.posts)) {
  console.error('POSTS.json must hold an object with a "posts" list.');
  process.exit(1);
}

for (const address of parsed.posts) {
  if (typeof address !== "string" || address.length === 0) {
    console.error("Every entry in the posts list must be a non-empty address.");
    process.exit(1);
  }
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw, "utf8");
