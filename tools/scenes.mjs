/** A well-grown sanctuary: many cats, decorations, every upgrade. Pictures, draw calls and frame time. */
import { openGame } from './lib.mjs';
const [sz = '390x844', name = 'h'] = process.argv.slice(2);
const { b, p, step, shot, errors } = await openGame({ size: sz.split('x').map(Number) });
await p.evaluate(() => {
    const g = cats.game; g.state.coins = 1e12; g.unlock('manor'); cats.step(4);
    for (let i = 0; i < 70; i++) g.find(i % 2 ? 'meadow' : 'manor', 'perfect');
    for (const u of ['treats', 'toy', 'catnip', 'bowl', 'room', 'visitors', 'well', 'spots']) while (g.next(u)) g.upgrade(u);
    g.moveInBest(); cats.step(1);
});
const tryDecor = ['plant', 'snowman', 'tulips', 'mushrooms', 'tree', 'lamppost', 'flowerbed', 'cushion', 'banner', 'barrels'];
console.log(await p.evaluate((ids) => {
    const w = cats.world, g = cats.game, out = [];
    let k = 0;
    for (const id of ids) {
        if (!g.buyDecor(id)) { out.push('no ' + id); continue; }
        for (; k < 200; k++) { const a = k * 2.4, r = 1.5 + (k % 7) * 0.42, x = Math.cos(a) * r, z = Math.sin(a) * r; if (w.fits(x, z, 0.7)) { g.placeDecor({ decor: id, x, z, turn: a }); break; } }
    }
    return [out, g.state.placed.length];
}, tryDecor));
await step(12); await p.waitForTimeout(300); await shot(`${name}1`);
await p.evaluate(() => { cats.game.buyDecor('plush'); cats.panels.show('cats', 'decor'); }); await step(1.5); await p.waitForTimeout(300); await shot(`${name}2`);
const place = p.locator('.decorTile .btn.go').first();
if (await place.count()) { await place.click(); await step(0.6); await p.waitForTimeout(300); await shot(`${name}3`); await p.locator('.btn.side').last().click(); await step(0.3);
    // walk until it fits, then put it down
    const n0 = await p.evaluate(() => cats.game.state.placed.length);
    for (let i = 0; i < 40; i++) { if (await p.evaluate(() => { for (let i = 0; i < 6; i++) { cats.world.walk(Math.cos(cats.now()), Math.sin(cats.now()), 1 / 30); cats.step(1 / 30); } return !document.querySelector('.act').classList.contains('off'); })) break; }
    await p.click('.act'); await step(0.5);
    console.log('placed by hand:', await p.evaluate(() => cats.game.state.placed.length) - n0);
}
await p.evaluate(() => { cats.world.player.x = 5; cats.world.player.z = -7; }); await step(2.5); await p.waitForTimeout(300); await shot(`${name}4`);
await p.evaluate(() => { cats.world.player.x = 0; cats.world.player.z = 0.8; }); await step(2);
const info = await p.evaluate(() => ({ calls: cats.stage.renderer.info.render.calls, tris: cats.stage.renderer.info.render.triangles, geo: cats.stage.renderer.info.memory.geometries, tex: cats.stage.renderer.info.memory.textures }));
const ms = await p.evaluate(() => { const t = performance.now(); cats.step(3); const gl = cats.stage.renderer.getContext(); gl.finish(); return (performance.now() - t) / 90; });
console.log('home with', await p.evaluate(() => cats.world.residents.list.length), 'cats', JSON.stringify(info), 'ms per frame', ms.toFixed(2));
await b.close();
process.exit(errors.length ? 1 : 0);
