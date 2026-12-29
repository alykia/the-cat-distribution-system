/** Rolls a cat: species by rarity, then size, mutation, colour and accessory. Pure: give it a random function. */
import { Environment, EnvId } from '../data/environments';
import { LUCK_CAP, LUCK_FROM, RARITIES, RarityId, rarityRank } from '../data/rarities';
import { Species, SPECIES, speciesIn, speciesOf } from '../data/species';
import type { Scripted } from '../data/tuning';
import { ACCESSORIES, ACCESSORY_CHANCE, MUTATION_CAP, MUTATIONS, SIZES } from '../data/variations';
import type { Cat, Rng } from './types';

export interface RollBoosts {
    /** Multiplies the chance of Rare or better. */
    luck: number;
    /** Chance of a mutation, 0 to 1. */
    mutation: number;
    /** Multiplies the chance of large and giant. */
    big: number;
}

export function pick<T>(list: T[], weight: (t: T) => number, rng: Rng): T {
    const total = list.reduce((n, t) => n + weight(t), 0);
    let at = rng() * total;
    for (const t of list) {
        at -= weight(t);
        if (at < 0) return t;
    }
    return list[list.length - 1];
}

/** Real chances per rarity. Luck multiplies the chance of Rare and up exactly; the rest shrinks to make room. */
export function rarityChances(env: Environment, luck: number): Record<RarityId, number> {
    const from = rarityRank(LUCK_FROM);
    const has = RARITIES.filter((r) => SPECIES.some((s) => s.env === env.id && s.rarity === r.id));
    const total = has.reduce((n, r) => n + env.odds[r.id], 0);
    const high = has.filter((r) => rarityRank(r.id) >= from).reduce((n, r) => n + env.odds[r.id], 0) / total;
    const lucky = Math.min(Math.max(high, LUCK_CAP), high * luck);
    const out = {} as Record<RarityId, number>;
    for (const r of RARITIES) {
        const base = has.includes(r) ? env.odds[r.id] / total : 0;
        out[r.id] = base * (rarityRank(r.id) >= from ? (high ? lucky / high : 0) : (1 - lucky) / (1 - high));
    }
    return out;
}

export function sizeChances(big: number): number[] {
    const total = SIZES.reduce((n, s) => n + s.weight, 0);
    const high = SIZES.filter((s) => s.big).reduce((n, s) => n + s.weight, 0) / total;
    const lucky = Math.min(0.8, high * big);
    return SIZES.map((s) => (s.weight / total) * (s.big ? lucky / high : (1 - lucky) / (1 - high)));
}

export function rollSpecies(env: Environment, luck: number, rng: Rng, atLeast?: RarityId): Species {
    const chances = rarityChances(env, luck);
    const min = atLeast ? rarityRank(atLeast) : 0;
    const tiers = RARITIES.filter((r) => rarityRank(r.id) >= min && chances[r.id] > 0);
    const tier = pick(tiers, (r) => chances[r.id], rng);
    return pick(speciesIn(env.id as EnvId).filter((s) => s.rarity === tier.id), () => 1, rng);
}

/** Can this species wear something extra? Not when its head is taken, or when it brings its own outfit. */
export const canWear = (s: Species): boolean => !s.look.head && !s.look.gear?.length && s.look.form !== 'vampire' && !s.look.stretch;

export function rollCat(env: Environment, b: RollBoosts, rng: Rng, script?: Scripted | null, atLeast?: RarityId): Omit<Cat, 'id'> {
    const species = script?.species ? speciesOf(script.species) : rollSpecies(env, b.luck, rng, script?.atLeast ?? atLeast);
    const chances = sizeChances(b.big);
    const size = script?.size ?? pick(SIZES, (s) => chances[SIZES.indexOf(s)], rng).id;
    const mutates = rng() < Math.min(MUTATION_CAP, b.mutation);
    const mutation = script?.mutation !== undefined ? script.mutation : mutates ? pick(MUTATIONS, (m) => m.weight, rng).id : null;
    const color = script?.color ?? pick(species.colors, () => 1, rng);
    const dresses = canWear(species) && rng() < ACCESSORY_CHANCE;
    const accessory = script?.accessory !== undefined ? script.accessory : dresses ? pick(ACCESSORIES, (a) => a.weight, rng).id : null;
    return { species: species.id, color, size, mutation, accessory };
}
