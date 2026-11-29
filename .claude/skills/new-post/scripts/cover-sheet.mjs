#!/usr/bin/env node
// cover-sheet.mjs: put a candidate cover next to the most recent posts' covers, so you can see
// whether it looks like them before it ships. Run from the repo root, then Read the PNG.
//
//   node .claude/skills/new-post/scripts/cover-sheet.mjs content/blogs/<slug>/<cover>.webp [count=8]
//
// Recent covers come from the `cover:` and `date:` front matter of content/blogs/*.mdx, newest
// first. Each line printed also gives the post's `coverStyle:` front matter when it has one.
// The candidate is the first tile, outlined in amber. The sheet goes to $TMPDIR/cover-sheet.png.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { tmpdir } from "node:os";
import sharp from "sharp";

const [candidate, countArg] = process.argv.slice(2);
if (!candidate || !existsSync(candidate)) {
  console.error("usage: cover-sheet.mjs <candidate.webp|png> [count=8]");
  process.exit(1);
}
const count = Number(countArg ?? 8);
const BLOGS = "content/blogs";
const field = (src, name) => (src.match(new RegExp(`^${name}:\\s*(.+)$`, "m"))?.[1] ?? "").replace(/^["']|["']$/g, "").trim();

const posts = readdirSync(BLOGS)
  .filter((f) => f.endsWith(".mdx"))
  .map((f) => {
    const src = readFileSync(join(BLOGS, f), "utf8").split("\n---")[0];
    const slug = f.replace(/\.mdx$/, "");
    const cover = field(src, "cover");
    return { slug, date: field(src, "date"), style: field(src, "coverStyle"), path: cover ? join(BLOGS, slug, cover) : "" };
  })
  .filter((p) => p.path && existsSync(p.path) && resolve(p.path) !== resolve(candidate))
  .sort((a, b) => (a.date < b.date ? 1 : -1))
  .slice(0, count);

for (const p of posts) console.log(`${p.date}  ${p.slug.padEnd(62)} coverStyle: ${p.style || "(not recorded)"}`);

const W = 448, H = 252, PAD = 12, COLS = 3;
const files = [candidate, ...posts.map((p) => p.path)];
const rows = Math.ceil(files.length / COLS);
const tiles = await Promise.all(
  files.map(async (f, i) => {
    const img = await sharp(f).resize(W, H, { fit: "cover", position: "left top" }).png().toBuffer();
    if (i > 0) return img;
    return sharp(img)
      .composite([{ input: Buffer.from(`<svg width="${W}" height="${H}"><rect x="3" y="3" width="${W - 6}" height="${H - 6}" fill="none" stroke="#ffb020" stroke-width="6"/></svg>`) }])
      .png()
      .toBuffer();
  }),
);
const out = join(tmpdir(), "cover-sheet.png");
await sharp({ create: { width: COLS * W + (COLS + 1) * PAD, height: rows * H + (rows + 1) * PAD, channels: 3, background: "#1b1b1f" } })
  .composite(tiles.map((input, i) => ({ input, left: PAD + (i % COLS) * (W + PAD), top: PAD + Math.floor(i / COLS) * (H + PAD) })))
  .png()
  .toFile(out);
console.log(`sheet: ${out} (candidate first, then the ${posts.length} most recent covers)`);
