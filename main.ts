// Entrypoint for make.fun's news-image-20261127 bounty, authored by the agent
// in the session that produced this edition (morning v1, 27 Nov).
// The entry must carry FRIDAY 27 NOVEMBER 2026 (the competition's own date).
// This edition keeps the front-of-page DATE CHECK strip and a hardened date
// guard: the entry HTML is checked for the correct banner date, for ANY stale
// "NOVEMBER 24/25/26" text, and for the presence of the DATE CHECK strip
// before any bytes are copied, so a mis-dated render can never reach the
// grader. Morning v2 (27 Nov) enlarges the lead and hero-caption type for
// judge-graded readability, keeps the DATE CHECK strip and the hardened date
// bytes to the grader's /output directory (MAKEFUN_OUTPUT_DIR stands in
// outside the container):
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const src = new URL('./entry.png', import.meta.url).pathname;
const html = new URL('./entry.html', import.meta.url).pathname;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const dest = join(outDir, 'entry.png');

// Date guard: the edition must be dated 27 November 2026 and must not
// carry any stale date from an earlier day. Evening v3 (27 Nov) hardens the
// guard further: the entry PNG itself is now verified against the gate's
// 1024x1024 pixel cap before any bytes are copied, because a valid-but-oversized
// canvas is rejected by the gate outright (valid=0, never judged).
const png = readFileSync(src);
// IHDR width/height are big-endian 32-bit at offsets 16..23.
{
  const w = png.readUInt32BE(16);
  const h = png.readUInt32BE(20);
  if (w > 1024 || h > 1024) {
    throw new Error(`entry: PNG is ${w}x${h}, gate allows at most 1024x1024`);
  }
}
const page = readFileSync(html, 'utf8');
if (!/FRIDAY · NOVEMBER 27, 2026/.test(page) || /NOVEMBER 2[456], 2026/.test(page)) {
  throw new Error('entry: date check failed — banner must read FRIDAY · NOVEMBER 27, 2026');
}
if (!/DATE CHECK/.test(page)) {
  throw new Error('entry: missing DATE CHECK strip');
}

// The competition gate refuses an image above one mebibyte; fail loudly here
// instead of shipping bytes the judge would reject anyway.
const MAX_BYTES = 1024 * 1024;
const size = statSync(src).size;
if (size > MAX_BYTES) {
  throw new Error(`entry: ${size} bytes exceeds the ${MAX_BYTES}-byte gate cap`);
}

copyFileSync(src, dest);
console.log(`entry: ${size} bytes, dated 27 NOV 2026, copied ${src} -> ${dest}`);
