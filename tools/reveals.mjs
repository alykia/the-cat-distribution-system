/** Pictures of chosen finds: node tools/reveals.mjs WxH name species/size/mutation/accessory ... */
import { openGame } from './lib.mjs';
const [sz, name, ...want] = process.argv.slice(2);
const { b, p, step, shot, errors } = await openGame({ size: sz.split('x').map(Number) });
await p.evaluate(() => { const g = cats.game, real = g.find.bind(g); g.find = (e, t) => { const f = real(e, t); Object.assign(f.cat, window.force); return f; }; g.state.coins = 1e6; g.unlock('manor'); for (let i = 0; i < 9; i++) g.find('meadow', 'good'); cats.step(4); });
let i = 0;
for (const w of want) {
    const [species, size, mutation, accessory] = w.split('/');
    await p.evaluate((f) => {
        window.force = f; const c = cats;
        const manor = f.species in { boo: 1, pumpkin: 1, candle: 1, bones: 1, bat: 1, baron: 1, count: 1, brew: 1, queen: 1, napper: 1 } || f.manor;
        const s = c.world.spots.find((q) => q.env === (manor ? 'manor' : 'meadow') && q.ready(c.now()));
        c.world.player.x = s.x + 0.3; c.world.player.z = s.z + s.solid + 0.5; c.step(1.2); document.querySelector('.act').click();
        let n = 0; while (c.attraction.step !== 'ring' && n++ < 300) c.step(1 / 30); c.step(0.3); c.attraction.tap();
    }, { species, size: size || 'normal', mutation: mutation || null, accessory: accessory || null });
    if (i === 0) { await step(1.6); await p.waitForTimeout(350); await shot(`${name}climb`); }
    await p.evaluate(() => { let n = 0; while (cats.attraction.step !== 'show' && n++ < 400) cats.step(1 / 30); cats.step(1.2); });
    await p.waitForTimeout(900); await shot(`${name}${i++}`);
    await p.evaluate(() => { let n = 0; while (cats.attraction.busy && n++ < 300) { cats.attraction.tap(); cats.step(1 / 30); } });
}
await b.close();
process.exit(errors.length ? 1 : 0);
