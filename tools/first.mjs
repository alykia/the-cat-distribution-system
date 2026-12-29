/** The first minute as pictures: walk to the box, find a cat, collect. Time is stepped by hand. */
import { openGame } from './lib.mjs';
const { b, p, step, shot, errors } = await openGame({ size: (process.argv[2] ?? '390x844').split('x').map(Number) });
const n = process.argv[3] ?? 'a';
await step(1); await shot(`${n}1`);
const act = () => p.evaluate(() => { const x = cats; const s = x.world.spots.find((s) => s.def.id === 'start'); x.world.player.x = s.x; x.world.player.z = s.z + 0.95; x.step(0.4); });
await act(); await shot(`${n}2`);
await p.keyboard.press('Space');
for (let i = 3; i <= 5; i++) { await step(0.7); await shot(`${n}${i}`); }
console.log(await p.evaluate(() => cats.attraction.step));
await p.evaluate(() => { let n = 0; while (cats.attraction.step !== 'ring' && n++ < 200) cats.step(1 / 30); cats.step(0.4); });
await shot(`${n}6`);
await p.keyboard.press('Space'); await step(0.15); await shot(`${n}7`);
await step(0.7); await shot(`${n}8`);
await step(1.2); await shot(`${n}9`);
console.log(await p.evaluate(() => { let n = 0; while (cats.attraction.busy && n++ < 300) { cats.attraction.tap(); cats.step(1 / 30); } cats.step(1.5); return [n, cats.now(), cats.game.state.finds, cats.game.state.well]; }));
await shot(`${n}10`);
await step(5); await shot(`${n}11`);
await b.close();
if (errors.length) process.exit(1);
