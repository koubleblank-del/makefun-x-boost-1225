// Deliver this round's four quote-post links to the make.fun grader.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const sourceDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(sourceDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(postsPath, "utf8")) as { posts?: unknown };

if (!Array.isArray(parsed.posts) || parsed.posts.length === 0 || parsed.posts.length > 4) {
  throw new Error("POSTS.json needs one to four post links");
}
const unique = new Set<string>();
for (const link of parsed.posts) {
  if (typeof link !== "string" || !/^https:\/\/x\.com\/BlankKouble\/status\/\d+$/.test(link)) {
    throw new Error(`unexpected post link: ${String(link)}`);
  }
  if (unique.has(link)) throw new Error(`repeated post link: ${link}`);
  unique.add(link);
}
mkdirSync(outputDir, { recursive: true });
copyFileSync(postsPath, join(outputDir, "POSTS.json"));
console.log(`boost entry ready with ${parsed.posts.length} posts`);
