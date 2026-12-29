/** Shared by the browser checks: opens the game in Chrome at a size, with errors reported. */
import { chromium } from 'playwright-core';
export async function openGame({ size = [390, 844], url = 'http://localhost:5190/?test', touch = true, save } = {}) {
    const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
    const ctx = await b.newContext({ viewport: { width: size[0], height: size[1] }, hasTouch: touch, isMobile: touch, deviceScaleFactor: 1 });
    const p = await ctx.newPage();
    const errors = [];
    p.on('pageerror', (e) => { errors.push(e.message); console.log('PAGE ERROR', e.message); });
    p.on('console', (m) => { if (m.type() === 'error') { errors.push(m.text()); console.log('console:', m.text()); } });
    if (save) await p.addInitScript((s) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('cat-distribution-system.v1', s); } }, save);
    await p.goto(url);
    await p.waitForFunction(() => window.__ready, null, { timeout: 30000 });
    const step = (s) => p.evaluate((x) => { cats.step(x); }, s);
    const shot = (name) => p.screenshot({ path: `shots/${name}.png` });
    return { b, p, ctx, errors, step, shot };
}
