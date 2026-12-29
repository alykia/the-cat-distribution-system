/**
 * The built game as the hub shows it: in a sub-folder, inside an iframe, in real time, with real touches.
 *   npx vite build && node tools/built.mjs 390x844 name
 */
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { chromium } from 'playwright-core';
const [width, height] = (process.argv[2] ?? '390x844').split('x').map(Number);
const name = process.argv[3] ?? 'b';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.png': 'image/png', '.glb': 'model/gltf-binary', '.mp3': 'audio/mpeg', '.wav': 'audio/wav', '.woff2': 'font/woff2' };
const srv = createServer(async (q, r) => {
    const path = new URL(q.url, 'http://x').pathname;
    if (path === '/hub.html') return r.setHeader('content-type', 'text/html').end('<body style="margin:0"><iframe src="/games/cats/?test" style="border:0;width:100vw;height:100vh;display:block" allow="autoplay; fullscreen"></iframe>');
    if (!path.startsWith('/games/cats/')) { r.statusCode = 404; return r.end(); }
    try { const f = path.slice(12) || 'index.html'; const d = await readFile(`dist/${f}`); r.setHeader('content-type', types[extname(f)] ?? 'application/octet-stream').end(d); } catch { r.statusCode = 404; r.end(); }
}).listen(0);
const port = srv.address().port;
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });
const ctx = await b.newContext({ viewport: { width, height }, hasTouch: true, isMobile: true, deviceScaleFactor: 2 });
const p = await ctx.newPage();
let bad = 0;
const check = (ok, what) => { console.log(ok ? '  ok ' : '  NO ', what); if (!ok) bad++; };
p.on('pageerror', (e) => check(false, 'error: ' + e.message));
p.on('response', (r) => r.status() >= 400 && !r.url().includes('favicon.ico') && check(false, `${r.status()} ${r.url()}`));
const t0 = Date.now();
await p.goto(`http://localhost:${port}/hub.html`);
const f = p.frames()[1] ?? (await p.waitForEvent('frameattached'));
await f.waitForFunction(() => window.__ready, null, { timeout: 30000 });
const tReady = Date.now();
console.log('playable after', ((tReady - t0) / 1000).toFixed(1), 's');
const cdp = await ctx.newCDPSession(p);
const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
// thumb down on the grass, push towards the box until the button shows
const sx = width * 0.3, sy = height * 0.72;
await touch('touchStart', sx, sy);
const box = await f.evaluate(() => { const s = cats.world.spots.find((q) => q.def.id === 'start'), P = cats.world.player, a = cats.stage.toScreen(P.x, 0, P.z), z = cats.stage.toScreen(s.x, 0, s.z); return { dx: z.x - a.x, dy: z.y - a.y }; });
const n = Math.hypot(box.dx, box.dy);
await touch('touchMove', sx + (box.dx / n) * 50, sy + (box.dy / n) * 50);
await f.waitForSelector('.act', { timeout: 5000 }).catch(() => {});
await touch('touchEnd');
const act = f.locator('.act');
check(await act.count() === 1, 'walking with the thumb reaches the box');
await act.tap();
await f.waitForFunction(() => cats.attraction.step === 'ring', null, { timeout: 6000 });
await f.waitForFunction(() => cats.ring.judge() !== 'miss', null, { timeout: 6000, polling: 'raf' });
await touch('touchStart', width / 2, height * 0.8); await touch('touchEnd');
await f.waitForFunction(() => cats.attraction.step === 'show', null, { timeout: 6000 });
const first = (Date.now() - tReady) / 1000;
check(first < 10, `first cat ${first.toFixed(1)} s after the game shows`);
await p.waitForTimeout(700); await p.screenshot({ path: `shots/${name}-first.png` });
await f.waitForFunction(() => !cats.attraction.busy, null, { timeout: 8000 });
const fps = await f.evaluate(() => new Promise((r) => { let n = 0; const t = performance.now(); const go = () => (++n < 90 ? requestAnimationFrame(go) : r(n / ((performance.now() - t) / 1000))); requestAnimationFrame(go); }));
console.log('  frames per second here:', fps.toFixed(0));
const fit = await f.evaluate(() => ({ w: document.documentElement.scrollWidth <= innerWidth, h: document.documentElement.scrollHeight <= innerHeight }));
check(fit.w && fit.h, 'no scrolling');
const inside = async (when) => { const out = await f.evaluate(() => [...document.querySelectorAll('.hud button, .purse')].filter((e) => e.offsetParent).map((e) => [e.className, e.getBoundingClientRect()]).filter(([, r]) => r.left < 0 || r.top < 0 || r.right > innerWidth + 0.5 || r.bottom > innerHeight + 0.5 || (r.height < 44)).map(([c]) => c)); check(!out.length, `${when}: every button on screen and at least 44 px ${out}`); };
await inside('upright or wide');
await p.setViewportSize({ width: height, height: width }); await p.waitForTimeout(400); await inside('turned'); await p.screenshot({ path: `shots/${name}-turned.png` });
await p.setViewportSize({ width, height }); await p.waitForTimeout(400);
const mem = await f.evaluate(() => ({ audio: !!window.AudioContext, saved: localStorage.getItem('cat-distribution-system.v1')?.length }));
check(mem.saved > 0, 'progress saved');
await b.close(); srv.close();
console.log(bad ? 'NOT OK' : 'ALL OK');
process.exit(bad ? 1 : 0);
