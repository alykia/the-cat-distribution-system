/**
 * Opens the running dev server in Chrome and takes pictures.
 *   node tools/shot.mjs <url path> <out.png> [WxH] [script to run in the page before the picture]
 */
import { chromium } from 'playwright-core';
const [path, out, size = '390x844', js] = process.argv.slice(2);
const [width, height] = size.split('x').map(Number);
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=d3d11', '--ignore-gpu-blocklist'] });
const p = await b.newPage({ viewport: { width, height } });
p.on('pageerror', (e) => console.log('PAGE ERROR', e.message));
p.on('console', (m) => m.type() === 'error' && console.log('console:', m.text()));
await p.goto(`http://localhost:5190/${path}`);
await p.waitForFunction(() => document.title === 'ready' || window.__ready, null, { timeout: 30000 });
if (js) console.log(JSON.stringify(await p.evaluate(js)));
await p.screenshot({ path: out });
await b.close();
