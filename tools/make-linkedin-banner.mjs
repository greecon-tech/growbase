#!/usr/bin/env node
// LinkedIn banners (company page 1128×191, personal profile 1584×396), rendered at 2× with Playwright.
//   node tools/make-linkedin-banner.mjs
import { readFileSync, writeFileSync, mkdirSync, mkdtempSync } from 'node:fs';
import os from 'node:os';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import en from '../src/content/en.mjs';
import sq from '../src/content/sq.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUB = path.join(ROOT, 'src/public');
const OUT = path.join(ROOT, 'assets-src/social');
const logo = JSON.parse(readFileSync(path.join(PUB, 'assets/img/logo-path.json'), 'utf8'));
const font = (f) => pathToFileURL(path.join(PUB, 'assets/fonts', f)).href;
const art = pathToFileURL(path.join(PUB, 'assets/img/art-lorrain-wide-1920.webp')).href;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const em = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');

// LinkedIn's round logo overlaps the bottom-left, so text starts after `pad`.
const SIZES = {
  company: { w: 1128, h: 191, pad: 290, h1: 38, eb: 11.5, url: 13, brand: 0 },
  profile: { w: 1584, h: 396, pad: 460, h1: 62, eb: 15, url: 19, brand: 0 },
};

const html = (t, z) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:T;src:url(${font('tinos-latin-400-normal.woff2')});font-weight:400}
@font-face{font-family:T;src:url(${font('tinos-latin-400-italic.woff2')});font-style:italic}
*{box-sizing:border-box;margin:0}
body{width:${z.w}px;height:${z.h}px;background:#1a1612;color:#f2ede4;font-family:T,"Times New Roman",serif;position:relative;overflow:hidden}
.bg{position:absolute;inset:0;background:url(${art}) center 58%/cover;filter:saturate(1.08) brightness(1.08)}
.veil{position:absolute;inset:0;background:linear-gradient(90deg,rgba(26,22,18,.94) 0,rgba(26,22,18,.86) ${Math.round(z.pad * 0.9)}px,rgba(26,22,18,.5) 48%,rgba(26,22,18,.04) 100%),linear-gradient(180deg,rgba(26,22,18,.18),rgba(26,22,18,0) 40%,rgba(26,22,18,.26))}
.copy{position:absolute;left:${z.pad}px;top:0;bottom:0;display:flex;flex-direction:column;justify-content:center;gap:${z.h * 0.07}px;padding-bottom:${z.h * 0.04}px}
.eb{display:inline-flex;align-items:center;gap:${z.eb * 0.9}px;font-size:${z.eb}px;letter-spacing:.24em;text-transform:uppercase;color:#f3cf9f;text-shadow:0 1px 14px rgba(26,22,18,.9),0 0 3px rgba(26,22,18,.7)}
.eb:before{content:"";width:${z.eb * 2.6}px;height:1px;background:#e3a05a}
h1{font-weight:400;font-size:${z.h1}px;line-height:1.05;letter-spacing:-.02em;text-shadow:0 2px 24px rgba(26,22,18,.5)}
h1 em{color:#e3a05a}
.url{position:absolute;right:${z.w * 0.03}px;bottom:${z.h * 0.12}px;font-size:${z.url}px;letter-spacing:.06em;color:#f2ede4;padding:${z.url * 0.45}px ${z.url * 1.1}px;border-radius:999px;background:rgba(26,22,18,.45);border:1px solid rgba(255,255,255,.26)}
.mark{position:absolute;right:${z.w * 0.035}px;top:${z.h * 0.14}px;width:${z.h * 0.26}px;color:#c17c3a}
</style>
<div class="bg"></div><div class="veil"></div>
<div class="copy"><div class="eb">${esc(t.home.hero.eyebrow)}</div><h1>${em(t.home.hero.title)}</h1></div>
<svg class="mark" viewBox="0 0 ${logo.w} ${logo.h}"><path fill="currentColor" fill-rule="evenodd" d="${logo.d}"/></svg>
<div class="url">growbase.agency</div>`;

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const jobs = [['company', 'en', en], ['company', 'sq', sq], ['profile', 'en', en], ['profile', 'sq', sq]];
for (const [kind, lang, t] of jobs) {
  const z = SIZES[kind];
  const page = await browser.newPage({ viewport: { width: z.w, height: z.h }, deviceScaleFactor: 2 });
  const file = path.join(mkdtempSync(path.join(os.tmpdir(), 'li-')), 'b.html');
  writeFileSync(file, html(t, z));
  await page.goto(pathToFileURL(file).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  const name = `linkedin-${kind}-${lang}-${z.w}x${z.h}@2x.png`;
  await page.screenshot({ path: path.join(OUT, name), type: 'png' });
  console.log(name);
  await page.close();
}
await browser.close();
