/**
 * Plays the game the way a person would, at speed: walks with the joystick rules, attracts, taps the
 * ring, collects at the well, buys at the workbench, opens the manor. Checks every link of the loop.
 *   node tools/play.mjs [WxH] [name]
 */
import { openGame } from './lib.mjs';
const size = (process.argv[2] ?? '390x844').split('x').map(Number);
const name = process.argv[3] ?? 'p';
const { b, p, step, shot, errors } = await openGame({ size });
await p.evaluate(() => {
    const c = cats, w = c.world;
    window.bot = {
        // the same walk() the joystick feeds; steers in camera space
        to(x, z, r = 1.1, max = 14) {
            const YAW = 0.3;
            let t = 0, stuck = 0, side = 0;
            while (t < max) {
                const P = w.player, dx = x - P.x, dz = z - P.z, d = Math.hypot(dx, dz);
                if (d < r) return true;
                let a = Math.atan2(dx, dz) + side;
                const bx = P.x, bz = P.z;
                const wx = Math.sin(a), wz = Math.cos(a);
                w.walk(wx * Math.cos(YAW) - wz * Math.sin(YAW), wx * Math.sin(YAW) + wz * Math.cos(YAW), 1 / 30);
                c.step(1 / 30);
                if (Math.hypot(P.x - bx, P.z - bz) < 0.02) { stuck += 1; side = (stuck % 40 < 20 ? 1 : -1) * 1.2; } else if (side) side *= 0.93;
                t += 1 / 30;
            }
            return false;
        },
        go(x, z, r) {
            const P = w.player;
            const isl = (x, z) => [['home', 0, 0], ...c.envs].sort((a, b) => Math.hypot(a[1] - x, a[2] - z) - Math.hypot(b[1] - x, b[2] - z))[0][0];
            const A = isl(P.x, P.z), B = isl(x, z);
            if (A !== B) for (const e of [A, B]) if (e !== 'home') { const br = c.bridges[e]; if (e === A) { this.to(br[1][0], br[1][1], 0.5); this.to(br[0][0], br[0][1], 0.5); } else { this.to(br[0][0], br[0][1], 0.5); this.to(br[1][0], br[1][1], 0.5); } }
            return this.to(x, z, r);
        },
        attract(id, good = true) {
            const s = w.spots.find((q) => q.def.id === id);
            let n = 0;
            while (!s.ready(c.now()) && n++ < 400) c.step(1 / 30);
            if (!this.go(s.x, s.z, s.solid * 0.5 + 1)) return 'could not reach ' + id;
            c.step(0.1);
            const btn = document.querySelector('.act');
            if (!btn) return 'no button at ' + id;
            btn.click();
            n = 0;
            while (c.attraction.step !== 'ring' && n++ < 300) c.step(1 / 30);
            if (good) { n = 0; while (c.ring.judge() !== 'perfect' && n++ < 200) c.step(1 / 60, 1 / 60); }
            else c.step(0.3);
            c.attraction.tap();
            return c.attraction.step;
        },
        show() { let n = 0; while (c.attraction.step !== 'show' && n++ < 400) c.step(1 / 30); c.step(1); },
        done() { let n = 0; while (c.attraction.busy && n++ < 300) { c.attraction.tap(); c.step(1 / 30); } c.step(0.3); },
    };
});
const real = (ms) => p.waitForTimeout(ms);
const st = () => p.evaluate(() => ({ t: +cats.now().toFixed(1), finds: cats.game.state.finds, coins: cats.game.state.coins, well: +cats.game.state.well.toFixed(1), rate: +cats.game.income().toFixed(1), live: cats.game.state.active.length, cats: cats.game.state.cats.length }));
const log = async (what, extra = '') => console.log(what.padEnd(28), JSON.stringify(await st()), extra);
const check = (ok, what) => { if (!ok) { console.log('FAILED:', what); process.exitCode = 1; } };

await step(1);
await log('start');
console.log(await p.evaluate(() => bot.attract('start')));
await p.evaluate(() => bot.show()); await real(900); await shot(`${name}01-first`);
await log('first cat shown');
check((await st()).t < 12, 'first cat within 12 s');
await p.evaluate(() => bot.done());
const before = await st();
await p.evaluate(() => { const h = cats.homeSpots.well; bot.go(h.x, h.z, 1.2); cats.step(0.4); });
await real(150); await shot(`${name}02-collect`);
await step(1); await log('collected');
check((await st()).coins > before.coins, 'the well pays out');
for (let i = 2; i <= 9; i++) {
    const id = await p.evaluate(() => { const c = cats, P = c.world.player; return c.world.spots.filter((s) => s.ready(c.now())).sort((a, b) => Math.hypot(a.x - P.x, a.z - P.z) - Math.hypot(b.x - P.x, b.z - P.z))[0]?.def.id ?? 'start'; });
    const r = await p.evaluate((x) => bot.attract(x), id);
    await p.evaluate(() => bot.show()); await real(900); await shot(`${name}1${i}-find`);
    await log(`find ${i} at ${id}`, r + ' ' + await p.evaluate(() => { const c = cats.game.state.cats.at(-1); return `${c.species}/${c.size}/${c.mutation}`; }));
    await p.evaluate(() => bot.done());
    if (i === 3 || i === 6 || i === 8) {
        await p.evaluate(() => { const h = cats.homeSpots; bot.go(h.well.x, h.well.z, 1.2); cats.step(1.2); bot.go(h.bench.x, h.bench.z, 1.3); cats.step(0.3); });
        await real(400); await shot(`${name}2${i}-bench`);
        const label = await p.evaluate(() => document.querySelector('.act')?.textContent);
        check(label === 'Upgrades', `workbench button (${label})`);
        await p.click('.act'); await step(0.3); await real(400); await shot(`${name}3${i}-upgrades`);
        for (let k = 0; k < 4; k++) { const n = await p.locator('.buy.gold').count(); if (!n) break; await p.locator('.buy.gold').first().click(); await step(0.1); await real(60); }
        await p.click('.tab:nth-child(2)'); await step(0.3); await real(200); await shot(`${name}4${i}-sanctuary`);
        for (let k = 0; k < 4; k++) { const n = await p.locator('.buy.gold').count(); if (!n) break; await p.locator('.buy.gold').first().click(); await step(0.1); await real(60); }
        await p.locator('.sheetHead .round').click(); await step(0.4); await real(300);
        await log('  after shopping', JSON.stringify(await p.evaluate(() => cats.game.state.levels)));
        await shot(`${name}5${i}-home`);
    }
}
// menus
await p.click('.t-cats'); await step(0.6); await real(400); await shot(`${name}60-cats`);
await p.locator('.catTile').first().click(); await real(400); await shot(`${name}61-cat`);
await p.locator('.popClose').click();
await p.click('.tab:nth-child(2)'); await step(0.8); await real(300); await shot(`${name}62-decor`);
await p.locator('.sheetHead .round').click();
await p.click('.t-dex'); await step(0.8); await real(400); await shot(`${name}63-dex`);
await p.locator('.catTile.dex:not(.unknown)').first().click(); await real(400); await shot(`${name}64-species`);
await p.locator('.popClose').click(); await p.locator('.sheetHead .round').click();
// the manor: coins are given here, the way there is walked and paid
await p.evaluate(() => { cats.game.state.coins += 18000; const g = cats.world.gates[0]; bot.go(g.x, g.z, 1.2); cats.step(0.4); });
await real(300); await shot(`${name}70-gate`);
await p.click('.act'); await step(1.9); await real(300); await shot(`${name}71-opening`);
await step(2.5); check(await p.evaluate(() => cats.game.isOpen('manor')), 'the manor opens');
await log('manor open');
for (let i = 0; i < 3; i++) {
    const id = await p.evaluate((i) => cats.world.spots.filter((s) => s.env === 'manor')[i].def.id, i);
    console.log(id, await p.evaluate((x) => bot.attract(x, false), id));
    await p.evaluate(() => bot.show()); await real(900); await shot(`${name}8${i}-manor`);
    await log(`manor find`, await p.evaluate(() => JSON.stringify(cats.game.state.cats.at(-1))));
    await p.evaluate(() => bot.done());
}
await step(1); await real(300); await shot(`${name}90-manor`);
// what was saved is what comes back
const a = await p.evaluate(() => { cats.game.save(); const s = cats.game.state; return JSON.stringify([s.coins, s.cats, s.active, s.levels, s.envs, s.dex]); });
await p.reload(); await p.waitForFunction(() => window.__ready);
const z = await p.evaluate(() => { const s = cats.game.state; return JSON.stringify([s.coins, s.cats, s.active, s.levels, s.envs, s.dex]); });
check(a === z, 'the same after a reload'); if (a !== z) { const A = JSON.parse(a), Z = JSON.parse(z); A.forEach((v, i) => JSON.stringify(v) !== JSON.stringify(Z[i]) && console.log(i, JSON.stringify(v).slice(0, 700), '\n->', JSON.stringify(Z[i]).slice(0, 700))); } await step(1); await real(300); await shot(`${name}91-reloaded`);
await log('reloaded');
check(!errors.length, 'no errors in the console');
await b.close();
console.log(process.exitCode ? 'NOT OK' : 'ALL OK');
