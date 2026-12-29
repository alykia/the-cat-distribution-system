/**
 * The rules, in one place: every change to the player's progress goes through here. No drawing, no
 * browser. The view listens for events; storage and the clock are handed in (platform/).
 */
import { decorOf, DECOR_MAX } from '../data/decor';
import { EnvId, envOf, ENVIRONMENTS } from '../data/environments';
import { UpgradeId, upgradeOf } from '../data/equipment';
import { rarityRank } from '../data/rarities';
import { REWARDS, Reward } from '../data/rewards';
import { SPECIES, speciesOf } from '../data/species';
import { FIRST_FINDS, FIRST_WELL, PITY, Timing, TIMING_LUCK } from '../data/tuning';
import { capacity, catIncome, findReward, levelValue, rehomeValue, sanctuaryIncome, wellLimit } from './economy';
import { rollCat } from './generator';
import { decode, encode, freshState } from './save';
import type { Cat, GameState, PlacedDecor, Rng } from './types';

export interface SaveStore {
    read(): string | null;
    write(text: string): void;
    /** Keeps a save that could not be read, so it is never overwritten. */
    setAside(text: string): void;
}
export interface Find {
    cat: Cat;
    isNew: boolean;
    /** First time this species has this mutation. */
    newMutation: boolean;
    coins: number;
    income: number;
    /** It got a place in the sanctuary straight away. */
    settled: boolean;
}
export type GameEvent =
    | { type: 'coins' }
    | { type: 'found'; find: Find }
    | { type: 'residents' }
    | { type: 'upgraded'; id: UpgradeId; level: number }
    | { type: 'unlocked'; env: EnvId }
    | { type: 'decor' }
    | { type: 'dex' };

/** Outside things that change the odds for a while (weather, events). None yet: see docs/DESIGN.md. */
export interface Modifier {
    id: string;
    env?: EnvId;
    luck?: number;
    mutation?: number;
    big?: number;
    income?: number;
}

export class Game {
    state: GameState;
    modifiers: Modifier[] = [];
    private listeners: ((e: GameEvent) => void)[] = [];
    private dirty = false;

    constructor(private store: SaveStore, private now: () => number, private rng: Rng) {
        const text = store.read();
        const read = text ? decode(text, now()) : null;
        if (text && !read) store.setAside(text);
        this.state = read ?? freshState(now());
        this.tick();
    }

    on(f: (e: GameEvent) => void): void {
        this.listeners.push(f);
    }
    private emit(e: GameEvent): void {
        this.dirty = true;
        for (const f of this.listeners) f(e);
    }

    // ------------------------------------------------------------ income

    income(): number {
        return sanctuaryIncome(this.state) * this.boost('income');
    }
    /** Counts the well up to now. The same sum works for a frame and for a night away. */
    tick(): void {
        const s = this.state;
        const now = this.now();
        const secs = Math.max(0, (now - s.countedAt) / 1000);
        s.countedAt = now;
        const limit = wellLimit(s);
        if (s.well < limit) s.well = Math.min(limit, s.well + this.income() * secs);
    }
    wellFull(): boolean {
        const limit = wellLimit(this.state);
        return limit > 0 && this.state.well >= limit;
    }
    collect(): number {
        this.tick();
        const got = Math.floor(this.state.well);
        if (got < 1) return 0;
        this.state.well -= got;
        this.earn(got);
        return got;
    }
    private earn(n: number): void {
        this.state.coins += n;
        this.emit({ type: 'coins' });
    }
    private pay(price: number): boolean {
        if (this.state.coins < price) return false;
        this.state.coins -= price;
        this.emit({ type: 'coins' });
        return true;
    }

    // ------------------------------------------------------------ finding cats

    private boost(key: 'luck' | 'mutation' | 'big' | 'income', env?: EnvId): number {
        return this.modifiers.reduce((n, m) => (m[key] !== undefined && (!m.env || m.env === env) ? n * m[key]! : n), 1);
    }
    boosts(env: EnvId, timing: Timing) {
        const s = this.state;
        return {
            luck: levelValue(s, 'treats') * TIMING_LUCK[timing] * this.boost('luck', env),
            mutation: levelValue(s, 'catnip') * this.boost('mutation', env),
            big: levelValue(s, 'bowl') * this.boost('big', env),
        };
    }
    speed(): number {
        return levelValue(this.state, 'toy');
    }

    /** A cat comes out. It is safe in the collection from this moment, whatever happens on screen. */
    find(env: EnvId, timing: Timing): Find {
        const s = this.state;
        this.tick();
        const script = FIRST_FINDS[s.finds] ?? null;
        const looks = rollCat(envOf(env), this.boosts(env, timing), this.rng, script, s.dry >= PITY ? 'rare' : undefined);
        const cat: Cat = { id: s.nextId++, ...looks };
        const sp = speciesOf(cat.species);
        const isNew = !s.dex[cat.species];
        const newMutation = !!cat.mutation && !s.dex[cat.species]?.mutations.includes(cat.mutation);
        this.record(cat);
        s.cats.push(cat);
        s.finds++;
        s.dry = rarityRank(sp.rarity) >= rarityRank('rare') ? 0 : s.dry + 1;
        const settled = s.active.length < capacity(s);
        if (settled) s.active.push(cat.id);
        // the first cat brings its first visitors along, so there is something to collect at once
        if (s.finds === 1) s.well += FIRST_WELL;
        const coins = findReward(cat, isNew);
        const find: Find = { cat, isNew, newMutation, coins, income: catIncome(cat), settled };
        s.coins += coins;
        this.emit({ type: 'found', find });
        if (settled) this.emit({ type: 'residents' });
        this.emit({ type: 'coins' });
        this.save();
        return find;
    }
    private record(c: Cat): void {
        const d = this.state.dex;
        const e = (d[c.species] ??= { found: 0, colors: [], sizes: [], mutations: [] });
        if (!e.found) this.state.unseen.push(c.species);
        e.found++;
        if (!e.colors.includes(c.color)) e.colors.push(c.color);
        if (!e.sizes.includes(c.size)) e.sizes.push(c.size);
        if (c.mutation && !e.mutations.includes(c.mutation)) e.mutations.push(c.mutation);
    }

    // ------------------------------------------------------------ the sanctuary and storage

    cat(id: number): Cat | undefined {
        return this.state.cats.find((c) => c.id === id);
    }
    isActive(id: number): boolean {
        return this.state.active.includes(id);
    }
    /** Cats, best earner first. */
    sorted(): Cat[] {
        return [...this.state.cats].sort((a, b) => catIncome(b) - catIncome(a) || b.id - a.id);
    }
    /** Moves a cat in. False when it is full: the player chooses who makes room, never the game. */
    moveIn(id: number): boolean {
        const s = this.state;
        if (!this.cat(id) || this.isActive(id)) return false;
        if (s.active.length >= capacity(s)) return false;
        this.tick();
        s.active.push(id);
        this.emit({ type: 'residents' });
        return true;
    }
    moveOut(id: number): void {
        this.tick();
        this.state.active = this.state.active.filter((x) => x !== id);
        this.emit({ type: 'residents' });
    }
    /** The best earners move in; everyone else goes to storage. */
    moveInBest(): void {
        this.tick();
        this.state.active = this.sorted().slice(0, capacity(this.state)).map((c) => c.id);
        this.emit({ type: 'residents' });
    }
    bestIsIn(): boolean {
        const total = (ids: number[]) => ids.reduce((n, id) => n + catIncome(this.cat(id)!), 0);
        const best = this.sorted().slice(0, capacity(this.state)).map((c) => c.id);
        return total(best) <= total(this.state.active) + 1e-6;
    }
    rehome(id: number): number {
        const c = this.cat(id);
        if (!c || this.state.cats.length <= 1) return 0;
        this.tick();
        const was = this.isActive(id);
        this.state.cats = this.state.cats.filter((x) => x.id !== id);
        this.state.active = this.state.active.filter((x) => x !== id);
        const coins = rehomeValue(c);
        if (was) this.emit({ type: 'residents' });
        this.earn(coins);
        this.save();
        return coins;
    }

    // ------------------------------------------------------------ spending

    next(id: UpgradeId) {
        return upgradeOf(id).steps[this.state.levels[id] + 1] ?? null;
    }
    upgrade(id: UpgradeId): boolean {
        const step = this.next(id);
        if (!step) return false;
        this.tick();
        if (!this.pay(step.price)) return false;
        this.state.levels[id]++;
        this.emit({ type: 'upgraded', id, level: this.state.levels[id] });
        this.save();
        return true;
    }
    isOpen(env: EnvId): boolean {
        return this.state.envs.includes(env);
    }
    unlock(env: EnvId): boolean {
        if (this.isOpen(env) || !this.pay(envOf(env).price)) return false;
        this.state.envs.push(env);
        this.emit({ type: 'unlocked', env });
        this.save();
        return true;
    }

    // ------------------------------------------------------------ decorations

    spare(decor: string): number {
        return (this.state.decor[decor] ?? 0) - this.state.placed.filter((p) => p.decor === decor).length;
    }
    buyDecor(id: string): boolean {
        const d = decorOf(id);
        if (!d || !d.price || !this.pay(d.price)) return false;
        this.state.decor[id] = (this.state.decor[id] ?? 0) + 1;
        this.emit({ type: 'decor' });
        this.save();
        return true;
    }
    placeDecor(p: PlacedDecor): boolean {
        if (this.spare(p.decor) < 1 || this.state.placed.length >= DECOR_MAX) return false;
        this.tick();
        this.state.placed.push(p);
        this.emit({ type: 'decor' });
        this.save();
        return true;
    }
    storeDecor(p: PlacedDecor): void {
        this.tick();
        this.state.placed = this.state.placed.filter((x) => x !== p);
        this.emit({ type: 'decor' });
        this.save();
    }

    // ------------------------------------------------------------ the Catdex

    foundIn(scope: EnvId | 'all'): number {
        return SPECIES.filter((s) => (scope === 'all' || s.env === scope) && this.state.dex[s.id]).length;
    }
    canClaim(r: Reward): boolean {
        return !this.state.claimed.includes(r.id) && this.foundIn(r.scope) >= r.need;
    }
    claimable(): Reward[] {
        return REWARDS.filter((r) => this.canClaim(r));
    }
    claim(id: string): Reward | null {
        const r = REWARDS.find((x) => x.id === id);
        if (!r || !this.canClaim(r)) return null;
        this.state.claimed.push(id);
        if (r.decor) {
            this.state.decor[r.decor] = (this.state.decor[r.decor] ?? 0) + 1;
            this.emit({ type: 'decor' });
        }
        if (r.coins) this.earn(r.coins);
        this.emit({ type: 'dex' });
        this.save();
        return r;
    }
    seeSpecies(id: string): void {
        if (!this.state.unseen.includes(id)) return;
        this.state.unseen = this.state.unseen.filter((x) => x !== id);
        this.emit({ type: 'dex' });
    }

    // ------------------------------------------------------------ goals, tips, saving

    /** The next closed environment, if any. */
    nextEnv() {
        return ENVIRONMENTS.find((e) => !this.isOpen(e.id)) ?? null;
    }
    /** True the first time only. */
    tip(id: string): boolean {
        if (this.state.tips.includes(id)) return false;
        this.state.tips.push(id);
        this.dirty = true;
        return true;
    }
    knows(id: string): boolean {
        return this.state.tips.includes(id);
    }
    setMuted(m: boolean): void {
        this.state.muted = m;
        this.dirty = true;
    }
    save(): void {
        this.tick();
        this.store.write(encode(this.state));
        this.dirty = false;
    }
    /** Saves if anything changed since the last time. */
    saveIfNeeded(): void {
        if (this.dirty) this.save();
    }
    reset(): void {
        const muted = this.state.muted;
        this.state = { ...freshState(this.now()), muted };
        this.save();
    }
}
