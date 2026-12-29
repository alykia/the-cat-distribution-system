/**
 * The save, as one short piece of text. Horizon keeps at most 10,000 characters in a player variable,
 * so each cat is 9 letters (id, species, colour, size, mutation, accessory) instead of an object.
 */
import { DECOR } from '../data/decor';
import { ENVIRONMENTS, EnvId } from '../data/environments';
import { UPGRADES, UpgradeId } from '../data/equipment';
import { SPECIES, speciesOf } from '../data/species';
import { ACCESSORIES, accessoryOf, COLORS, colorOf, MUTATIONS, mutationOf, SIZES, sizeOf } from '../data/variations';
import { capacity } from './economy';
import type { Cat, DexEntry, GameState } from './types';

export const SAVE_VERSION = 1;

export function freshState(now: number): GameState {
    return {
        coins: 0, well: 0, countedAt: now, cats: [], nextId: 1, active: [],
        levels: Object.fromEntries(UPGRADES.map((u) => [u.id, 0])) as Record<UpgradeId, number>,
        envs: ENVIRONMENTS.filter((e) => e.price === 0).map((e) => e.id),
        dex: {}, unseen: [], claimed: [], decor: {}, placed: [], finds: 0, dry: 0, tips: [], muted: false,
    };
}

const num36 = (n: number, len: number) => n.toString(36).padStart(len, '0');
const packCat = (c: Cat): string =>
    num36(c.id, 3) + speciesOf(c.species).code + colorOf(c.color).code + sizeOf(c.size).code + (c.mutation ? mutationOf(c.mutation).code : '-') + (c.accessory ? accessoryOf(c.accessory).code : '-');

function unpackCat(t: string): Cat | null {
    const id = parseInt(t.slice(0, 3), 36);
    const species = SPECIES.find((s) => s.code === t.slice(3, 5));
    const color = COLORS.find((c) => c.code === t[5]);
    const size = SIZES.find((s) => s.code === t[6]);
    if (!species || !color || !size || !(id > 0)) return null;
    return { id, species: species.id, color: color.id, size: size.id, mutation: MUTATIONS.find((m) => m.code === t[7])?.id ?? null, accessory: ACCESSORIES.find((a) => a.code === t[8])?.id ?? null };
}
const CAT_LEN = 9;

export function encode(s: GameState): string {
    const codes = (list: { id: string; code: string }[], ids: string[]) => ids.map((id) => list.find((x) => x.id === id)!.code).join('');
    return JSON.stringify({
        v: SAVE_VERSION,
        c: Math.floor(s.coins), w: Math.round(s.well), t: s.countedAt, n: s.nextId,
        k: s.cats.map(packCat).join(''),
        a: s.active.map((id) => num36(id, 3)).join(''),
        l: s.levels, e: s.envs,
        d: Object.entries(s.dex).map(([id, x]) => [speciesOf(id).code, x.found, codes(COLORS, x.colors), codes(SIZES, x.sizes), codes(MUTATIONS, x.mutations)]),
        u: s.unseen, r: s.claimed, o: s.decor,
        p: s.placed.map((p) => [p.decor, +p.x.toFixed(2), +p.z.toFixed(2), +p.turn.toFixed(2)]),
        f: s.finds, y: s.dry, i: s.tips, m: s.muted ? 1 : 0,
    });
}

const n0 = (v: unknown, fallback = 0): number => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : fallback);
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);

/** Reads a save back. Anything unknown or damaged is dropped piece by piece; null only when it isn't a save at all. */
export function decode(text: string, now: number): GameState | null {
    let j: Record<string, unknown>;
    try {
        j = JSON.parse(text);
    } catch {
        return null;
    }
    if (!j || typeof j !== 'object' || n0(j.v) < 1) return null;
    const s = freshState(now);
    s.coins = n0(j.c);
    s.well = n0(j.w);
    // a clock set back must not freeze the well
    s.countedAt = Math.min(now, n0(j.t, now));
    const cats = typeof j.k === 'string' ? j.k : '';
    const seen = new Set<number>();
    for (let i = 0; i + CAT_LEN <= cats.length; i += CAT_LEN) {
        const c = unpackCat(cats.slice(i, i + CAT_LEN));
        if (c && !seen.has(c.id)) {
            seen.add(c.id);
            s.cats.push(c);
        }
    }
    s.nextId = Math.max(n0(j.n, 1), 1, ...s.cats.map((c) => c.id + 1));
    const levels = (j.l ?? {}) as Record<string, unknown>;
    for (const u of UPGRADES) s.levels[u.id] = Math.min(u.steps.length - 1, Math.floor(n0(levels[u.id])));
    for (const e of ENVIRONMENTS) if (list(j.e).includes(e.id) && !s.envs.includes(e.id)) s.envs.push(e.id as EnvId);
    const active = typeof j.a === 'string' ? j.a : '';
    for (let i = 0; i + 3 <= active.length; i += 3) {
        const id = parseInt(active.slice(i, i + 3), 36);
        if (seen.has(id) && !s.active.includes(id) && s.active.length < capacity(s)) s.active.push(id);
    }
    for (const row of list(j.d)) {
        const [code, found, colors, sizes, mutations] = list(row);
        const sp = SPECIES.find((x) => x.code === code);
        if (!sp) continue;
        const ids = <T extends string>(all: { id: T; code: string }[], t: unknown): T[] =>
            // in the order they were found: the first one is the Catdex picture
            typeof t === 'string' ? [...new Set([...t].flatMap((c) => all.filter((x) => x.code === c).map((x) => x.id)))] : [];
        s.dex[sp.id] = { found: n0(found), colors: ids(COLORS, colors), sizes: ids(SIZES, sizes), mutations: ids(MUTATIONS, mutations) } as DexEntry;
    }
    const strings = (v: unknown) => list(v).filter((x): x is string => typeof x === 'string');
    s.unseen = strings(j.u).filter((x) => s.dex[x]);
    s.claimed = strings(j.r);
    s.tips = strings(j.i);
    const decor = (j.o ?? {}) as Record<string, unknown>;
    for (const d of DECOR) if (n0(decor[d.id]) > 0) s.decor[d.id] = Math.floor(n0(decor[d.id]));
    for (const row of list(j.p)) {
        const [id, x, z, turn] = list(row);
        const placed = s.placed.filter((p) => p.decor === id).length;
        if (typeof id === 'string' && (s.decor[id] ?? 0) > placed && [x, z, turn].every((v) => typeof v === 'number' && Number.isFinite(v))) s.placed.push({ decor: id, x: x as number, z: z as number, turn: turn as number });
    }
    s.finds = n0(j.f);
    s.dry = n0(j.y);
    s.muted = j.m === 1;
    return s;
}
