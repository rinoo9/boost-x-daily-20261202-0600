// Boost-X entry program: copies POSTS.json to the output directory.
// Runs twice, exits 0 both times, and writes identical bytes each run.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
const src = join(botDir, "POSTS.json");

const posts = JSON.parse(readFileSync(src, "utf8"));
if (!Array.isArray(posts.posts) || posts.posts.length === 0) {
  throw new Error("POSTS.json must list at least one post");
}
const seen = new Set<string>();
for (const url of posts.posts) {
  if (typeof url !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X status URL: ${url}`);
  }
  if (seen.has(url)) {
    throw new Error(`duplicate post in POSTS.json: ${url}`);
  }
  seen.add(url);
}

mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "POSTS.json"));
