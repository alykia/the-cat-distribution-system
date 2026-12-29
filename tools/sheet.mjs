/** Joins pictures side by side: node tools/sheet.mjs out.png height a.png b.png ... */
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
const [out, h, ...files] = process.argv.slice(2);
const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1600, height: 900 } });
await p.setContent(`<body style="margin:0;background:#333"><div id=s style="display:inline-flex;gap:6px;flex-wrap:wrap;max-width:1600px">${files.map((f) => `<img style="height:${h}px" src="data:image/png;base64,${readFileSync(f).toString('base64')}">`).join('')}</div>`);
await p.locator('#s').screenshot({ path: out });
await b.close();
