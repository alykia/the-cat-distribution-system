/** What was saved is what comes back: compares the state before and after a reload (not the clock, the well or shown tips, which move on by themselves). */
import { openGame } from './lib.mjs';
const { b, p } = await openGame({});
const dump = () => p.evaluate(() => { const s = structuredClone(cats.game.state); delete s.well; delete s.countedAt; delete s.tips; const sort = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sort(v[k])])) : v); return sort(s); });
await p.evaluate(() => { const g = cats.game; g.state.coins = 1e6; for (let i = 0; i < 60; i++) g.find(i % 2 ? 'meadow' : 'manor', 'perfect'); g.unlock('manor'); g.upgrade('room'); g.upgrade('treats'); g.moveInBest(); g.buyDecor('tulips'); g.save(); });
const a = await dump();
await p.reload(); await p.waitForFunction(() => window.__ready);
const z = await dump();
let bad = 0;
for (const k of Object.keys({ ...a, ...z })) if (JSON.stringify(a[k]) !== JSON.stringify(z[k])) { bad++; console.log(k, JSON.stringify(a[k])?.slice(0, 500), '\n  ->', JSON.stringify(z[k])?.slice(0, 500)); }
console.log(bad ? 'DIFFERENT' : 'SAME', a.cats.length, 'cats');
await b.close();
process.exit(bad ? 1 : 0);
