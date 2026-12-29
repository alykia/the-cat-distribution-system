/** Presses every kind of button in the menus and checks that the game really changed. */
import { openGame } from './lib.mjs';
const { b, p, step, errors, shot } = await openGame({ size: [375, 667] });
p.setDefaultTimeout(4000);
let bad = 0;
const check = (ok, what) => { console.log(ok ? '  ok ' : '  NO ', what); if (!ok) bad++; };
const S = (f) => p.evaluate(f);
const close = async () => { await p.locator('.sheetHead .round').click(); await step(0.2); };
await S(() => { const g = cats.game, real = g.find.bind(g); for (let i = 0; i < 9; i++) real('meadow', 'good'); for (const c of g.state.cats) if (c.species === 'unicat') c.species = 'moggy'; Object.assign(g.state.cats[8], { species: 'unicat', color: 'white', size: 'giant', mutation: null }); g.state.coins = 500; g.collect(); cats.world.residents.sync(g.state.active.map((i) => g.cat(i)), 0); cats.step(1); });
await p.click('.t-cats'); await step(1.5);
check(await S(() => cats.game.bestIsIn()) === false && await p.locator('.btn.wide').count() === 1, 'offers to move in the best earners');
// swap: open a stored cat, choose who makes room
const stored = await S(() => cats.game.state.cats.length - cats.game.state.active.length);
await p.locator('.grid').nth(1).locator('.catTile').first().click(); await p.waitForTimeout(250);
await p.getByText('Swap in').click(); await p.waitForTimeout(250); await shot('m1');
await p.locator('.pop .catTile').first().click(); await step(0.3);
check(await S(() => cats.game.state.active.length) === 3 && await S(() => cats.game.state.cats.length - cats.game.state.active.length) === stored, 'swap keeps everyone');
check(await S(() => cats.game.isActive(cats.game.state.cats[8].id)), 'the chosen cat lives here now');
check(await S(() => cats.world.residents.list.some((r) => r.cat.species === 'unicat')), 'and walks around outside');
await p.locator('.btn.wide').click().catch(() => {}); await step(0.3);
check(await S(() => cats.game.bestIsIn()), 'best earners move in');
// rehoming: an ordinary cat at once, a special one asks first
let n = await S(() => cats.game.state.cats.length);
await p.locator('.grid').nth(1).locator('.catTile').last().click(); await p.waitForTimeout(250);
await p.locator('.pop .btn', { hasText: 'Rehome' }).click(); await step(0.2);
check(await S(() => cats.game.state.cats.length) === n - 1, 'an ordinary cat is rehomed');
n--;
await p.locator('.catTile.r-legendary').first().click(); await p.waitForTimeout(250);
await p.locator('.pop .btn', { hasText: 'Rehome' }).click(); await p.waitForTimeout(250); await shot('m2');
check(await S(() => cats.game.state.cats.length) === n, 'a legendary one asks first');
await p.getByText('Keep it').click(); await p.waitForTimeout(250);
check(await S(() => cats.game.state.cats.length) === n, 'keeping it keeps it');
await p.getByText('Put in collection').click(); await step(0.2);
check(await S(() => !cats.game.isActive(cats.game.state.cats.find((c) => c.species === 'unicat').id)), 'put in collection');
await p.locator('.popClose').click(); await close();
// Catdex prize
await p.click('.t-dex'); await step(1);
const coins = await S(() => cats.game.state.coins);
await p.locator('.reward.can').first().click({ force: true }); await step(0.2);
check(await S(() => cats.game.state.coins) === coins + 50, 'a Catdex prize pays 50'); await close();
// decorations: buy, place by walking, move and cancel
await p.click('.t-cats'); await p.getByText('Decorations').click(); await step(1);
await p.locator('.decorTile .btn.gold').first().click(); await step(0.2);
await p.locator('.btn.go', { hasText: 'Place' }).click(); await step(0.5); await p.waitForTimeout(250); await shot('m3');
for (let i = 0; i < 60 && await S(() => document.querySelector('.act').classList.contains('off')); i++) await S(() => { for (let i = 0; i < 5; i++) { cats.world.walk(Math.cos(cats.now() * 0.7), Math.sin(cats.now() * 0.7), 1 / 30); cats.step(1 / 30); } });
await p.click('.act', { force: true }); await step(0.4);
const at = await S(() => cats.game.state.placed.map((q) => [q.x, q.z]));
check(at.length === 1, 'a decoration is placed');
await p.click('.t-cats'); await p.waitForTimeout(100); await p.locator('.decorTile .btn', { hasText: 'Move' }).click(); await step(0.3);
check(await S(() => cats.game.state.placed.length) === 0, 'moving picks it up');
await p.locator('.btn.side', { hasText: 'Cancel' }).click(); await step(0.3);
check(JSON.stringify(await S(() => cats.game.state.placed.map((q) => [q.x, q.z]))) === JSON.stringify(at), 'cancel puts it back where it was');
// a purchase you can't afford
await S(() => { cats.game.state.coins = 1; }); await p.click('.t-upgrades', { force: true }); await step(0.6);
await p.locator('.buy.off').first().click();
check(await S(() => cats.game.state.coins) === 1, 'no coins, no sale'); await close();
// settings
await p.click('.gearBtn'); await p.waitForTimeout(300); await shot('m4');
await p.getByText('Sound: on').click();
check(await S(() => cats.game.state.muted) && await p.getByText('Sound: off').count() === 1, 'sound off');
await p.reload(); await p.waitForFunction(() => window.__ready);
check(await S(() => cats.game.state.muted && cats.game.state.cats.some((c) => c.species === 'unicat')), 'remembered after a reload');
await step(0.2); await p.click('.gearBtn'); await p.waitForTimeout(100); await p.getByText('Start over').click(); await p.waitForTimeout(100);
await p.getByText('Erase it all').click(); await p.waitForTimeout(500); await p.waitForFunction(() => window.__ready);
check(await S(() => cats.game.state.cats.length === 0 && cats.game.state.coins === 0), 'starting over starts over');
await b.close();
console.log(bad || errors.length ? 'NOT OK' : 'ALL OK'); process.exit(bad || errors.length ? 1 : 0);
