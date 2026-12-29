/** Plays the published game for a moment: node tools/live.mjs [url] */
import { openGame } from './lib.mjs';
const url = process.argv[2] ?? 'https://alykia.github.io/the-cat-distribution-system/';
const { b, p, errors, shot } = await openGame({ url: url + '?test' });
p.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
await p.evaluate(() => { const w = cats.world, s = w.spots.find((q) => q.def.id === 'start'); w.player.x = s.x; w.player.z = s.z + 1; });
await p.waitForSelector('.act'); await p.tap('.act');
await p.waitForFunction(() => cats.attraction.step === 'ring'); await p.waitForTimeout(400);
await p.touchscreen.tap(200, 700);
await p.waitForFunction(() => cats.attraction.step === 'show'); await p.waitForTimeout(700); await shot('live');
await p.waitForFunction(() => !cats.attraction.busy); await p.reload(); await p.waitForFunction(() => window.__ready);
const n = await p.evaluate(() => cats.game.state.cats.length);
console.log(n === 1 && !errors.length ? 'ALL OK' : `NOT OK ${n} ${errors}`);
await b.close();
