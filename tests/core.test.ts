import assert from 'node:assert/strict';
import test from 'node:test';
import { capacity, catIncome, isPrecious, rehomeValue, sanctuaryIncome, short, wellLimit } from '../src/core/economy';
import { Game, SaveStore } from '../src/core/game';
import { rarityChances, rollCat, sizeChances } from '../src/core/generator';
import { decode, encode, freshState } from '../src/core/save';
import { Ground } from '../src/core/walk';
import { DECOR, decorOf } from '../src/data/decor';
import { ENVIRONMENTS, envOf } from '../src/data/environments';
import { UPGRADES } from '../src/data/equipment';
import { RARITIES, rarityRank } from '../src/data/rarities';
import { REWARDS } from '../src/data/rewards';
import { SPECIES, speciesIn, speciesOf } from '../src/data/species';
import { FIRST_FINDS, FIRST_WELL, PITY } from '../src/data/tuning';
import { ACCESSORIES, COLORS, MUTATIONS, SIZES } from '../src/data/variations';

const seeded = (n: number) => () => {
    n = (n + 0x6d2b79f5) | 0;
    let t = Math.imul(n ^ (n >>> 15), 1 | n);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
function setup(seed = 1) {
    let text: string | null = null;
    const clock = { t: 1_700_000_000_000 };
    const store: SaveStore = { read: () => text, write: (s: string) => { text = s; }, setAside: () => {} } as SaveStore;
    const make = () => new Game(store, () => clock.t, seeded(seed));
    return { clock, store, make, game: make(), text: () => text, put: (s: string) => { text = s; } };
}
const plain = { mutation: 0.1, luck: 1, big: 1 };

test('data: ids and save codes are unique, every reference exists', () => {
    for (const list of [SPECIES, COLORS, SIZES, MUTATIONS, ACCESSORIES] as { id: string; code: string }[][]) {
        assert.equal(new Set(list.map((x) => x.id)).size, list.length);
        assert.equal(new Set(list.map((x) => x.code)).size, list.length);
    }
    assert.ok(SPECIES.length >= 10 && MUTATIONS.length >= 4);
    for (const s of SPECIES) for (const c of s.colors) assert.ok(COLORS.some((x) => x.id === c), `${s.id} ${c}`);
    for (const r of REWARDS) {
        assert.ok(!r.decor || decorOf(r.decor), r.id);
        assert.ok(r.need <= (r.scope === 'all' ? SPECIES.length : speciesIn(r.scope).length), r.id);
    }
    for (const d of DECOR) if (!d.price) assert.ok(REWARDS.some((r) => r.decor === d.id), `${d.id} can be won`);
    for (const u of UPGRADES) for (let i = 1; i < u.steps.length; i++) assert.ok(u.steps[i].price > u.steps[i - 1].price && u.steps[i].value > u.steps[i - 1].value, `${u.id} ${i}`);
    for (const e of ENVIRONMENTS) for (const r of RARITIES) assert.ok(speciesIn(e.id).some((s) => s.rarity === r.id), `${e.id} has a ${r.id}`);
});

test('odds: chances add up to 1 and luck multiplies rare cats by exactly what the shop says', () => {
    const high = (c: Record<string, number>) => RARITIES.filter((r) => rarityRank(r.id) >= rarityRank('rare')).reduce((n, r) => n + c[r.id], 0);
    for (const e of ENVIRONMENTS) {
        const base = rarityChances(e, 1);
        for (const luck of [1, 1.25, 1.5, 2.2]) {
            const c = rarityChances(e, luck);
            assert.ok(Math.abs(Object.values(c).reduce((a, b) => a + b, 0) - 1) < 1e-9);
            if (high(base) * luck < 0.6) assert.ok(Math.abs(high(c) / high(base) - luck) < 1e-9, `${e.id} ${luck}`);
        }
    }
    assert.ok(Math.abs(sizeChances(1.9).reduce((a, b) => a + b, 0) - 1) < 1e-9);
});

test('rolls: 40,000 cats match the odds and always belong to their environment', () => {
    const rng = seeded(7);
    for (const e of ENVIRONMENTS) {
        const seen: Record<string, number> = {};
        let mutants = 0;
        for (let i = 0; i < 20000; i++) {
            const c = rollCat(e, plain, rng);
            const s = speciesOf(c.species);
            assert.equal(s.env, e.id);
            assert.ok(s.colors.includes(c.color));
            seen[s.rarity] = (seen[s.rarity] ?? 0) + 1;
            if (c.mutation) mutants++;
        }
        const want = rarityChances(e, 1);
        for (const r of ['common', 'uncommon', 'rare', 'epic'] as const) assert.ok(Math.abs(seen[r] / 20000 - want[r]) < 0.015, `${e.id} ${r} ${seen[r]} ${want[r]}`);
        assert.ok(Math.abs(mutants / 20000 - 0.1) < 0.01, 'one in ten is mutated');
    }
});

test('start: the first finds are the planned ones and the first cat fills the well', () => {
    const { game } = setup();
    const f = game.find('meadow', 'miss');
    assert.ok(f.isNew && f.settled);
    assert.ok(game.state.well >= FIRST_WELL);
    assert.ok(game.collect() >= FIRST_WELL);
    for (let i = 1; i < FIRST_FINDS.length; i++) game.find('meadow', 'miss');
    assert.ok(game.foundIn('meadow') >= 4, `${game.foundIn('meadow')} species after ${FIRST_FINDS.length} finds`);
    assert.ok(game.state.cats.some((c) => c.mutation), 'a mutation early on');
});

test('pity: never more than the promised number of finds without a rare one', () => {
    const { game } = setup(5);
    let dry = 0;
    for (let i = 0; i < 3000; i++) {
        const f = game.find('meadow', 'miss');
        dry = rarityRank(speciesOf(f.cat.species).rarity) >= rarityRank('rare') ? 0 : dry + 1;
        assert.ok(dry <= PITY + 1, `${dry} at ${i}`);
    }
});

test('sanctuary: a full house stores new cats, nobody is lost, places can be swapped', () => {
    const { game } = setup();
    for (let i = 0; i < 20; i++) game.find('meadow', 'good');
    assert.equal(game.state.cats.length, 20);
    assert.equal(game.state.active.length, capacity(game.state));
    assert.equal(new Set(game.state.cats.map((c) => c.id)).size, 20);
    const out = game.state.active[0];
    const waiting = game.state.cats.find((c) => !game.isActive(c.id))!;
    assert.equal(game.moveIn(waiting.id), false);
    game.moveOut(out);
    assert.equal(game.moveIn(waiting.id), true);
    game.moveInBest();
    assert.ok(game.bestIsIn());
    const least = Math.min(...game.state.active.map((id) => catIncome(game.cat(id)!)));
    for (const c of game.state.cats) if (!game.isActive(c.id)) assert.ok(catIncome(c) <= least);
});

test('income: the well fills with time and stops at its limit, the same away as while playing', () => {
    const { game, clock, make } = setup();
    for (let i = 0; i < 6; i++) game.find('meadow', 'good');
    game.collect();
    const w0 = game.state.well;
    clock.t += 60_000;
    game.tick();
    assert.ok(Math.abs(game.state.well - w0 - sanctuaryIncome(game.state) * 60) < 1e-6);
    game.save();
    clock.t += 30 * 24 * 3600_000;
    const back = make();
    back.tick();
    assert.ok(Math.abs(back.state.well - wellLimit(back.state)) < 1, `${back.state.well} ${wellLimit(back.state)}`);
    clock.t -= 90 * 24 * 3600_000; // a clock set back must not take coins or give any
    const well = back.state.well;
    back.tick();
    assert.ok(back.state.well <= well && back.state.well >= 0);
});

test('shop: nothing without the coins, exact prices, effects apply, ladders end', () => {
    const { game } = setup();
    for (const u of UPGRADES) assert.equal(game.upgrade(u.id), false);
    game.state.coins = 60;
    assert.equal(game.upgrade('room'), true);
    assert.equal(game.state.coins, 0);
    assert.equal(capacity(game.state), 5);
    game.state.coins = 1e12;
    for (const u of UPGRADES) { let n = 0; while (game.upgrade(u.id)) n++; assert.equal(game.next(u.id), null); assert.ok(n > 0); }
    assert.equal(capacity(game.state), 15);
});

test('environments: locked until paid, once', () => {
    const { game } = setup();
    const price = envOf('manor').price;
    assert.equal(game.isOpen('manor'), false);
    game.state.coins = price - 1;
    assert.equal(game.unlock('manor'), false);
    game.state.coins = price;
    assert.equal(game.unlock('manor'), true);
    assert.equal(game.state.coins, 0);
    game.state.coins = price;
    assert.equal(game.unlock('manor'), false);
    assert.equal(game.state.coins, price);
});

test('rehome: pays, frees the place, keeps the Catdex, asks first for the special ones', () => {
    const { game } = setup();
    for (let i = 0; i < 4; i++) game.find('meadow', 'good');
    const c = game.cat(game.state.active[0])!;
    const coins = game.state.coins;
    const known = game.foundIn('all');
    game.rehome(c.id);
    assert.equal(game.state.coins, coins + rehomeValue(c));
    assert.equal(game.cat(c.id), undefined);
    assert.ok(!game.isActive(c.id));
    assert.equal(game.foundIn('all'), known);
    const base = { species: 'moggy', color: 'orange', size: 'normal', mutation: null, accessory: null } as const;
    assert.equal(isPrecious(base), false);
    for (const x of [{ species: 'unicat' }, { size: 'giant' as const }, { mutation: 'cosmic' as const }]) assert.equal(isPrecious({ ...base, ...x }), true);
});

test('Catdex rewards: once each, only when earned', () => {
    const { game } = setup();
    const first = REWARDS.find((r) => r.scope === 'meadow')!;
    assert.equal(game.claim(first.id), null);
    game.state.coins = 1e9;
    for (let i = 0; i < 4000 && game.foundIn('meadow') < 10; i++) game.find('meadow', 'perfect');
    assert.equal(game.foundIn('meadow'), 10, 'the whole meadow can be completed');
    for (const r of game.claimable()) assert.ok(game.claim(r.id));
    assert.equal(game.claim(first.id), null);
    assert.equal(game.claimable().length, 0);
});

test('decorations: place, move, store, and never more than owned', () => {
    const { game } = setup();
    game.state.coins = 1000;
    const before = sanctuaryIncome(game.state);
    assert.ok(game.buyDecor('tulips'));
    assert.equal(game.spare('tulips'), 1);
    const p = { decor: 'tulips', x: 1, z: 1, turn: 0 };
    assert.ok(game.placeDecor(p));
    assert.equal(game.placeDecor({ ...p, x: 2 }), false);
    assert.ok(sanctuaryIncome(game.state) >= before);
    game.storeDecor(game.state.placed[0]);
    assert.equal(game.spare('tulips'), 1);
});

test('saves: everything comes back, 800 cats fit in 10,000 characters', () => {
    const { game } = setup(9);
    game.state.coins = 1e12;
    game.unlock('manor');
    for (const u of UPGRADES) while (game.upgrade(u.id));
    for (let i = 0; i < 800; i++) game.find(i % 2 ? 'manor' : 'meadow', 'perfect');
    game.moveInBest();
    game.buyDecor('tree');
    game.placeDecor({ decor: 'tree', x: 1.25, z: -1.5, turn: 0.3 });
    const text = encode(game.state);
    assert.ok(text.length < 10_000, `${text.length} characters`);
    const back = decode(text, game.state.countedAt)!;
    assert.deepEqual({ ...back, well: 0, coins: 0 }, { ...structuredClone(game.state), well: 0, coins: 0 });
    assert.equal(back.coins, Math.floor(game.state.coins));
});

test('saves: damaged or foreign text never crashes and never gives nonsense', () => {
    const { game } = setup(3);
    for (let i = 0; i < 30; i++) game.find('meadow', 'good');
    const text = encode(game.state);
    for (const bad of ['', 'null', '[]', '{}', '{"v":1}', '{"v":1,"k":5,"a":{},"d":[1,[2]],"p":[[1]],"o":7}', text.slice(0, 200)]) assert.doesNotThrow(() => decode(bad, 0), bad);
    const rng = seeded(11);
    for (let i = 0; i < 400; i++) {
        const at = Math.floor(rng() * text.length);
        const s = decode(text.slice(0, at) + String.fromCharCode(33 + Math.floor(rng() * 90)) + text.slice(at + 1), 0);
        if (!s) continue;
        assert.ok(Number.isFinite(s.coins) && Number.isFinite(sanctuaryIncome(s)));
        for (const c of s.cats) assert.ok(speciesOf(c.species));
        assert.ok(s.active.length <= capacity(s));
        assert.equal(new Set(s.cats.map((c) => c.id)).size, s.cats.length);
        assert.ok(s.cats.every((c) => c.id < s.nextId), 'a new cat never takes an old number');
    }
    assert.equal(freshState(5).cats.length, 0);
});

test('walking: never off the edge, never inside something solid', () => {
    const g = new Ground();
    g.islands.push({ x: 0, z: 0, r: 4 }, { x: 9, z: 0, r: 4 });
    g.bridges.push({ x1: 3.5, z1: 0, x2: 5.5, z2: 0, half: 0.5 });
    g.solids.push({ key: 'a', x: 1, z: 1, r: 0.5 });
    const rng = seeded(2);
    let p = { x: 0, z: 0 };
    let a = 0;
    for (let i = 0; i < 20000; i++) {
        a += (rng() - 0.5) * 0.8;
        p = g.step(p.x, p.z, Math.sin(a) * 0.12, Math.cos(a) * 0.12);
        assert.ok(g.inside(p.x, p.z) || Math.min(Math.hypot(p.x, p.z), Math.hypot(p.x - 9, p.z)) < 4.01, `${p.x} ${p.z}`);
        assert.ok(Math.hypot(p.x - 1, p.z - 1) > 0.7);
    }
});

test('numbers read short', () => {
    assert.equal(short(0), '0');
    assert.equal(short(999), '999');
    assert.equal(short(18000), '18K');
    assert.equal(short(1_500_000), '1.5M');
});
