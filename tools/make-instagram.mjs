#!/usr/bin/env node
// Instagram kit for Grow Base: 3 feed posts (one is a 4-slide carousel) + 4 stories, in English and Albanian.
// Copy is pulled from src/content so it always matches the website.
//   node tools/make-instagram.mjs      (needs Playwright)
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
const SRC = path.join(ROOT, 'assets-src');
const OUT = path.join(SRC, 'social/instagram');
const logo = JSON.parse(readFileSync(path.join(PUB, 'assets/img/logo-path.json'), 'utf8'));
const u = (p) => pathToFileURL(p).href;
const font = (f) => u(path.join(PUB, 'assets/fonts', f));
const IMG = {
  salon: u(path.join(SRC, 'social/photos/salon-piano.jpg')),
  stairs: u(path.join(SRC, 'social/photos/gilded-staircase.jpg')),
  ceiling: u(path.join(PUB, 'assets/img/art-lemoyne-wide-1665.webp')),
  harbour: u(path.join(PUB, 'assets/img/art-lorrain-wide-1920.webp')),
};
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const em = (s) => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
const mark = `<svg viewBox="0 0 ${logo.w} ${logo.h}"><path fill="currentColor" fill-rule="evenodd" d="${logo.d}"/></svg>`;
const GRAIN = `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .88  0 0 0 .09 0'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>")`;
const GRAIN_DARK = GRAIN.replace('0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .88  0 0 0 .09 0', '0 0 0 0 .1  0 0 0 0 .08  0 0 0 0 .05  0 0 0 .1 0');

const CSS = `
@font-face{font-family:T;src:url(${font('tinos-latin-400-normal.woff2')});font-weight:400}
@font-face{font-family:T;src:url(${font('tinos-latin-400-italic.woff2')});font-style:italic}
@font-face{font-family:T;src:url(${font('tinos-latin-700-normal.woff2')});font-weight:700}
*{box-sizing:border-box;margin:0}
body{font-family:T,"Times New Roman",serif;color:#f2ede4;position:relative;overflow:hidden;background:#1a1612}
.bg{position:absolute;inset:0;background-size:cover}
.veil{position:absolute;inset:0}
.grain{position:absolute;inset:0;background:${GRAIN};mix-blend-mode:overlay;opacity:.9;pointer-events:none}
.grain--dark{background:${GRAIN_DARK};mix-blend-mode:multiply;opacity:.7}
.abs{position:absolute}
em{font-style:italic;color:#f0c58f}
.cream em,.paper em{color:#8a4f0a}
.eb{text-shadow:0 2px 18px rgba(26,22,18,.95),0 0 4px rgba(26,22,18,.6);display:inline-flex;align-items:center;gap:16px;font-size:22px;letter-spacing:.26em;text-transform:uppercase;color:#f0c58f}
.eb:before{content:"";width:54px;height:1.5px;background:currentColor}
.paper .eb{color:#8a4f0a}
.brand{display:flex;align-items:center;gap:16px;font-size:34px;letter-spacing:-.01em}
.brand svg{width:64px;color:#c17c3a}.brand b{font-weight:400;font-style:italic;color:#e3a05a}
.paper .brand b{color:#8a4f0a}
.glass{background:linear-gradient(180deg,rgba(255,255,255,.18),rgba(255,255,255,.06)),rgba(26,22,18,.42);border:1.5px solid rgba(255,255,255,.28);box-shadow:inset 0 1.5px 0 rgba(255,255,255,.34),0 30px 70px -30px rgba(0,0,0,.7);backdrop-filter:blur(26px) saturate(1.6);border-radius:34px}
.chip{display:inline-block;padding:14px 30px;border-radius:999px;font-size:28px}
.paper{background:#efe6d6;color:#1a1612}
.paper .bg2{position:absolute;inset:0;background:radial-gradient(70% 50% at 85% 5%,rgba(201,122,42,.22),transparent 70%),radial-gradient(60% 40% at 0% 100%,rgba(138,79,10,.16),transparent 70%)}
.hair{height:1.5px;background:currentColor;opacity:.35}
.arch{border-radius:999px 999px 0 0;overflow:hidden;background-size:cover}
.num{font-style:italic;color:#a85f15}
.url{font-size:30px;letter-spacing:.06em}
.copper{background:#c97a2a;color:#1a1612}
`;

const wrap = (w, h, cls, inner) => `<!doctype html><meta charset="utf-8"><style>${CSS}body{width:${w}px;height:${h}px}</style><body class="${cls}">${inner}</body>`;

// ───────────────────────── feed posts 1080×1350 ─────────────────────────
const post1 = (t) => wrap(1080, 1350, '', `
<div class="bg" style="background-image:url(${IMG.salon});background-position:50% 40%;filter:saturate(1.05) contrast(1.04)"></div>
<div class="veil" style="background:linear-gradient(180deg,rgba(26,22,18,.7) 0,rgba(26,22,18,.12) 24%,rgba(26,22,18,.3) 44%,rgba(26,22,18,.7) 64%,rgba(26,22,18,.94) 100%)"></div>
<div class="grain"></div>
<div class="abs brand" style="left:72px;top:68px">${mark}<span>Grow <b>Base</b></span></div>
<div class="abs" style="left:72px;right:72px;bottom:230px">
  <div class="eb" style="margin-bottom:34px">${esc(t.home.hero.eyebrow)}</div>
  <div style="font-size:118px;line-height:.98;letter-spacing:-.03em;text-shadow:0 4px 50px rgba(26,22,18,.6)">${em(t.home.hero.title)}</div>
</div>
<div class="abs glass" style="left:72px;right:72px;bottom:68px;padding:30px 40px;display:flex;justify-content:space-between;align-items:center;font-size:28px">
  <span>${esc(t.lang === 'sq' ? 'Markë · Dizajn · Komunikim' : 'Brand · Design · Communication')}</span><span class="url">growbase.agency</span>
</div>`);

const carousel = (t) => {
  const P = t.home.process;
  const total = 4;
  const dots = (i) => `<div class="abs" style="left:72px;bottom:62px;font-size:24px;letter-spacing:.2em;opacity:.8">${i} / ${total}</div>`;
  const step = (s, dark) => `<div style="padding-top:44px"><div style="display:flex;align-items:baseline;gap:34px"><span class="num" style="font-size:150px;line-height:1;${dark ? 'color:#e3a05a' : ''}">${s.n}</span><span style="font-size:84px;letter-spacing:-.02em">${esc(s.t)}</span></div><div style="font-size:42px;line-height:1.3;margin:30px 0 0 0;max-width:820px;opacity:.9">${esc(s.p)}</div></div>`;
  return [
    wrap(1080, 1350, '', `
<div class="bg" style="background-image:url(${IMG.stairs});background-position:50% 30%;filter:saturate(1.05) brightness(.9)"></div>
<div class="veil" style="background:linear-gradient(180deg,rgba(26,22,18,.55),rgba(26,22,18,.25) 40%,rgba(26,22,18,.92) 88%)"></div><div class="grain"></div>
<div class="abs brand" style="left:72px;top:68px">${mark}<span>Grow <b>Base</b></span></div>
<div class="abs" style="left:72px;right:72px;bottom:150px"><div class="eb" style="margin-bottom:30px">${esc(P.eyebrow)}</div>
<div style="font-size:104px;line-height:1;letter-spacing:-.028em">${em(t.lang === 'sq' ? 'Katër hapa, *një ritëm.*' : 'Four steps, *one rhythm.*')}</div>
<div style="margin-top:36px;font-size:36px;opacity:.9">${esc(P.steps.map((s) => s.t).join('  ·  '))}</div></div>
<div class="abs" style="right:72px;bottom:62px;font-size:28px;letter-spacing:.18em">${t.lang === 'sq' ? 'SHËNO →' : 'SWIPE →'}</div>${dots(1)}`),
    wrap(1080, 1350, 'paper', `<div class="bg2"></div>
<div class="abs brand" style="left:72px;top:68px">${mark}<span>Grow <b>Base</b></span></div>
<div class="abs" style="left:72px;right:72px;top:250px"><div class="eb" style="margin-bottom:10px">${esc(t.lang === 'sq' ? 'Faza 1–2' : 'Phase 1–2')}</div>${step(P.steps[0])}<div class="hair" style="margin:70px 0 30px"></div>${step(P.steps[1])}</div>
<div class="grain grain--dark"></div>${dots(2)}`),
    wrap(1080, 1350, '', `
<div class="bg" style="background:radial-gradient(60% 40% at 85% 5%,rgba(201,122,42,.35),transparent 70%),radial-gradient(60% 40% at 0% 100%,rgba(138,79,10,.35),transparent 70%),#3a3530"></div>
<div class="abs brand" style="left:72px;top:68px">${mark}<span>Grow <b>Base</b></span></div>
<div class="abs" style="left:72px;right:72px;top:250px"><div class="eb" style="margin-bottom:10px">${esc(t.lang === 'sq' ? 'Faza 3–4' : 'Phase 3–4')}</div>${step(P.steps[2], true)}<div class="hair" style="margin:70px 0 30px"></div>${step(P.steps[3], true)}</div>
<div class="grain"></div>${dots(3)}`),
    wrap(1080, 1350, 'copper', `
<div class="abs" style="right:-120px;top:50%;transform:translateY(-50%);width:900px;color:rgba(26,22,18,.1)">${mark}</div>
<div class="abs brand" style="left:72px;top:68px;color:#1a1612"><span style="display:contents">${mark.replace('<svg', '<svg style="color:#1a1612"')}</span><span>Grow <b style="color:#1a1612">Base</b></span></div>
<div class="abs" style="left:72px;right:72px;top:380px"><div style="font-size:112px;line-height:1;letter-spacing:-.028em">${em(t.home.cta.title).replace(/<em>/g, '<em style="color:#1a1612">')}</div>
<div style="font-size:40px;line-height:1.35;margin-top:44px;max-width:820px">${esc(t.home.cta.p)}</div></div>
<div class="abs" style="left:72px;bottom:150px;display:flex;gap:24px;align-items:center"><span class="chip" style="background:#1a1612;color:#f2ede4">info@growbase.agency</span><span class="url">growbase.agency</span></div>
<div class="grain grain--dark"></div>${dots(4)}`),
  ];
};

const post3 = (t) => {
  const Q = t.lang === 'sq'
    ? ['A mund të thotë një i huaj çfarë bëni, me një fjali?', 'A thotë çdo kanal të njëjtën gjë — faqja, reklamat, rrjetet?', 'A e matni çdo javë çfarë funksionon?']
    : ['Can a stranger say what you do in one sentence?', 'Does every channel — site, ads, social — say the same thing?', 'Do you measure what works every week?'];
  return wrap(1080, 1350, 'paper', `<div class="bg2"></div>
<div class="abs arch" style="right:72px;top:0;width:340px;height:470px;background-image:url(${IMG.stairs});background-position:50% 35%;filter:saturate(1.05)"></div>
<div class="abs" style="right:56px;top:-14px;width:372px;height:500px;border:2px solid #c97a2a;border-bottom:0;border-radius:999px 999px 0 0;opacity:.8"></div>
<div class="abs brand" style="left:72px;top:68px">${mark}<span>Grow <b>Base</b></span></div>
<div class="abs" style="left:72px;top:250px;width:560px"><div class="eb" style="margin-bottom:26px">${esc(t.lang === 'sq' ? 'Test i shpejtë' : 'A quick test')}</div>
<div style="font-size:84px;line-height:1.02;letter-spacing:-.025em">${em(t.lang === 'sq' ? 'Tri pyetje për *mesazhin* tuaj' : 'Three questions for your *message*')}</div></div>
<div class="abs" style="left:72px;right:72px;top:600px">
${Q.map((q, i) => `<div style="display:flex;gap:40px;align-items:baseline;padding:34px 0;border-top:1.5px solid rgba(26,22,18,.3)"><span class="num" style="font-size:78px;line-height:1">${['I', 'II', 'III'][i]}</span><span style="font-size:44px;line-height:1.25">${esc(q)}</span></div>`).join('')}
<div style="border-top:1.5px solid rgba(26,22,18,.3)"></div></div>
<div class="abs" style="left:72px;right:72px;bottom:62px;display:flex;justify-content:space-between;align-items:baseline;font-size:30px"><span style="font-style:italic;font-size:38px">${esc(t.lang === 'sq' ? 'Qartësia mposht kompleksitetin.' : 'Clarity beats complexity.')}</span><span class="url">growbase.agency</span></div>
<div class="grain grain--dark"></div>`);
};

// ───────────────────────── stories 1080×1920 (keep key text out of the top 250 / bottom 340 px) ─────────────────────────
const story1 = (t) => wrap(1080, 1920, '', `
<div class="bg" style="background-image:url(${IMG.ceiling});background-position:46% 50%;filter:saturate(1.05) brightness(.95)"></div>
<div class="veil" style="background:linear-gradient(180deg,rgba(26,22,18,.82) 0,rgba(26,22,18,.35) 22%,rgba(26,22,18,.6) 40%,rgba(26,22,18,.72) 58%,rgba(26,22,18,.92) 100%)"></div><div class="grain"></div>
<div class="abs brand" style="left:72px;top:150px">${mark}<span>Grow <b>Base</b></span></div>
<div class="abs" style="left:72px;right:72px;top:700px"><div style="font-size:150px;line-height:.98;letter-spacing:-.03em;text-shadow:0 4px 50px rgba(26,22,18,.6)">${em(t.home.philosophy.lines[0])}</div>
<div style="margin-top:50px;font-size:42px;opacity:.92">${esc(t.home.marquee.slice(0, 3).join('  ·  '))}</div></div>`);

const story2 = (t) => {
  const O = t.lang === 'sq' ? ['Mesazhi', 'Dizajni', 'Reklamat', 'Faqja'] : ['The message', 'The design', 'The ads', 'The website'];
  return wrap(1080, 1920, '', `
<div class="bg" style="background-image:url(${IMG.salon});background-position:50% 50%;filter:saturate(1.05)"></div>
<div class="veil" style="background:linear-gradient(180deg,rgba(26,22,18,.6),rgba(26,22,18,.35) 50%,rgba(26,22,18,.85))"></div><div class="grain"></div>
<div class="abs brand" style="left:72px;top:150px">${mark}<span>Grow <b>Base</b></span></div>
<div class="abs glass" style="left:72px;right:72px;top:520px;padding:64px 56px">
  <div class="eb" style="margin-bottom:26px">${esc(t.lang === 'sq' ? 'Pyetje e shpejtë' : 'Quick question')}</div>
  <div style="font-size:98px;line-height:1.02;letter-spacing:-.025em">${em(t.lang === 'sq' ? 'Çfarë e ngadalëson *markën* tuaj?' : 'What slows your *brand* down?')}</div>
  <div style="display:grid;grid-template-columns:1fr 1fr;gap:20px;margin-top:56px">${O.map((o) => `<div style="padding:30px 20px;border-radius:26px;text-align:center;font-size:42px;background:rgba(255,255,255,.1);border:1.5px solid rgba(255,255,255,.3)">${esc(o)}</div>`).join('')}</div>
</div>`);
};

const story3 = (t) => wrap(1080, 1920, '', `
<div class="bg" style="background-image:url(${IMG.stairs});background-position:50% 30%;filter:saturate(1.05) brightness(.9)"></div>
<div class="veil" style="background:linear-gradient(180deg,rgba(26,22,18,.78) 0,rgba(26,22,18,.45) 28%,rgba(26,22,18,.7) 50%,rgba(26,22,18,.93) 100%)"></div><div class="grain"></div>
<div class="abs brand" style="left:72px;top:150px">${mark}<span>Grow <b>Base</b></span></div>
<div class="abs" style="left:72px;right:72px;top:620px"><span class="chip glass" style="font-size:30px;letter-spacing:.14em;text-transform:uppercase">${esc(t.lang === 'sq' ? 'Çdo javë të re' : 'New every week')}</span>
<div style="margin-top:48px;font-size:112px;line-height:1;letter-spacing:-.028em">${em(t.lang === 'sq' ? 'Çfarë ndryshoi në marketing — dhe *çfarë do të bënim.*' : 'What changed in marketing — and *what we would do.*')}</div></div>
<div class="abs glass" style="left:72px;right:72px;top:1330px;padding:34px 44px;font-size:36px;text-align:center">${esc(t.lang === 'sq' ? 'growbase.agency/sq/njohuri' : 'growbase.agency/insights')}</div>`);

const story4 = (t) => wrap(1080, 1920, 'copper', `
<div class="abs" style="right:-260px;top:520px;width:1100px;color:rgba(26,22,18,.1)">${mark}</div>
<div class="abs" style="left:72px;top:150px;display:flex;align-items:center;gap:16px;font-size:34px">${mark.replace('<svg', '<svg style="width:64px;color:#1a1612"')}<span>Grow Base</span></div>
<div class="abs" style="left:72px;right:72px;top:640px"><div style="font-size:176px;line-height:.96;letter-spacing:-.03em">${em(t.home.hero.primary + '.').replace(/^(.*)$/, '$1').replace(/<em>/g, '<em style="color:#1a1612">')}</div>
<div style="margin-top:56px;font-size:46px;line-height:1.3;max-width:860px">${esc(t.home.cta.p)}</div>
<div style="margin-top:56px;display:grid;gap:18px;font-size:44px"><span>info@growbase.agency</span><span>+355 69 829 8980</span><span>@growbase.agency</span></div></div>
<div class="grain grain--dark"></div>`);

mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch();
const tmp = mkdtempSync(path.join(os.tmpdir(), 'ig-'));
let n = 0;
async function shoot(html, name, w, h) {
  const file = path.join(tmp, `${n++}.html`);
  writeFileSync(file, html);
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto(u(file), { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
  await page.screenshot({ path: path.join(OUT, name + '.png'), type: 'png' });
  await page.close();
  console.log(name);
}
for (const [lang, t] of [['en', en], ['sq', sq]]) {
  await shoot(post1(t), `post1-statement-${lang}`, 1080, 1350);
  const slides = carousel(t);
  for (let i = 0; i < slides.length; i++) await shoot(slides[i], `post2-process-${i + 1}-of-4-${lang}`, 1080, 1350);
  await shoot(post3(t), `post3-three-questions-${lang}`, 1080, 1350);
  await shoot(story1(t), `story1-clarity-${lang}`, 1080, 1920);
  await shoot(story2(t), `story2-question-${lang}`, 1080, 1920);
  await shoot(story3(t), `story3-weekly-briefing-${lang}`, 1080, 1920);
  await shoot(story4(t), `story4-start-a-project-${lang}`, 1080, 1920);
}
await browser.close();
