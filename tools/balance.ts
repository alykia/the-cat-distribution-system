/**
 * Plays the real rules with a simple bot and prints when things happen.
 *   npm run balance            40 players, 60 minutes each
 */
import { Game } from '../src/core/game';
import { catIncome, capacity, short } from '../src/core/economy';
import { ENVIRONMENTS } from '../src/data/environments';
import { UPGRADES, UpgradeId } from '../src/data/equipment';
import { rarityOf, RARITIES } from '../src/data/rarities';
import { speciesOf } from '../src/data/species';
import { ATTRACT, Timing } from '../src/data/tuning';

const seeded = (seed: number) => () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const PLAYERS = 40;
const MINUTES = 60;
/** Walking, the ring, the reveal: what a find costs besides the lure. */
const OTHER = 8.5;

const marks: Record<string, number[]> = {};
const mark = (k: string, t: number) => (marks[k] ??= []).push(t);
const at: Record<number, { coins: number[]; income: number[]; species: number[] }> = {};
const tiers: Record<string, number> = {};
let finds = 0;
let longest: number[] = [];

for (let p = 0; p < PLAYERS; p++) {
    let clock = 0;
    const rng = seeded(p * 977 + 5);
    const g = new Game({ read: () => null, write: () => {}, setAside: () => {} }, () => clock * 1000, rng);
    let lastBuy = 0;
    let gap = 0;
    let next = 5;
    while (clock < MINUTES * 60) {
        clock += next;
        const env = g.isOpen('manor') && (g.foundIn('meadow') >= 7 || rng() < 0.7) ? 'manor' : 'meadow';
        const roll = rng();
        const t: Timing = roll < 0.3 ? 'perfect' : roll < 0.8 ? 'good' : 'miss';
        const f = g.find(env, t);
        finds++;
        tiers[speciesOf(f.cat.species).rarity] = (tiers[speciesOf(f.cat.species).rarity] ?? 0) + 1;
        next = OTHER + ATTRACT.lure / g.speed();
        if (g.state.finds % 3 === 0) g.collect();
        if (!g.bestIsIn()) g.moveInBest();
        for (const r of g.claimable()) g.claim(r.id);
        // sells the worst when storage is large
        if (g.state.cats.length > capacity(g.state) + 6) {
            const worst = g.sorted().filter((c) => !g.isActive(c.id)).pop();
            if (worst) g.rehome(worst.id);
        }
        // buys: saves for the next island once it is within reach, otherwise the cheapest thing
        for (;;) {
            const env2 = g.nextEnv();
            if (env2 && g.state.coins >= env2.price) {
                g.unlock(env2.id);
                mark(`open ${env2.name}`, clock);
                gap = Math.max(gap, clock - lastBuy);
                lastBuy = clock;
                continue;
            }
            const cheap = UPGRADES.map((u) => ({ u, step: g.next(u.id as UpgradeId) })).filter((x) => x.step).sort((a, b) => a.step!.price - b.step!.price)[0];
            if (!cheap || g.state.coins < cheap.step!.price || (env2 && cheap.step!.price > env2.price * 0.35)) break;
            g.upgrade(cheap.u.id);
            gap = Math.max(gap, clock - lastBuy);
            lastBuy = clock;
            mark(`buy #${UPGRADES.reduce((n, u) => n + g.state.levels[u.id], 0)}`, clock);
        }
        if (g.state.cats.some((c) => catIncome(c) > 0 && rarityOf(speciesOf(c.species).rarity).id === 'legendary') && !marks[`leg${p}`]) {
            marks[`leg${p}`] = [];
            mark('first legendary', clock);
        }
        for (const m of [2, 5, 10, 20, 40, 60]) if (clock >= m * 60 && clock - next < m * 60 + 0.001) {
            const a = (at[m] ??= { coins: [], income: [], species: [] });
            if (a.coins.length <= p) { a.coins.push(g.state.coins); a.income.push(g.income()); a.species.push(g.foundIn('all')); }
        }
    }
    longest.push(gap);
}
const med = (a: number[]) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
const mmss = (t: number) => `${Math.floor(t / 60)}:${String(Math.round(t % 60)).padStart(2, '0')}`;
console.log('median time (players who got there)');
for (const [k, v] of Object.entries(marks)) if (!k.startsWith('leg')) console.log(`  ${k.padEnd(26)} ${mmss(med(v)).padStart(6)}  ${v.length}/${PLAYERS}`);
console.log('min  coins   income/s  species');
for (const [m, a] of Object.entries(at)) console.log(`  ${m.padStart(3)}  ${short(med(a.coins)).padStart(6)}  ${short(med(a.income)).padStart(6)}   ${med(a.species)}`);
console.log('finds by rarity:', RARITIES.map((r) => `${r.name} ${(((tiers[r.id] ?? 0) / finds) * 100).toFixed(2)}%`).join(', '));
console.log('longest wait between purchases, median:', mmss(med(longest)));
console.log('manor price', short(ENVIRONMENTS[1].price));
