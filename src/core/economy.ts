/** What cats earn and what things are worth. */
import { DECOR_BONUS, DECOR_MAX } from '../data/decor';
import { UpgradeId, upgradeOf } from '../data/equipment';
import { rarityOf } from '../data/rarities';
import { speciesOf } from '../data/species';
import { FIND_SECONDS, REHOME_SECONDS } from '../data/tuning';
import { accessoryOf, mutationOf, sizeOf } from '../data/variations';
import type { Cat, GameState } from './types';

export type Looks = Omit<Cat, 'id'>;

/** Coins a second from this cat alone, before the sanctuary's own bonus. */
export function catIncome(c: Looks): number {
    const base = rarityOf(speciesOf(c.species).rarity).income;
    return round(base * sizeOf(c.size).income * (c.mutation ? mutationOf(c.mutation).income : 1) * (c.accessory ? accessoryOf(c.accessory).income : 1));
}
const round = (n: number) => Math.round(n * 10) / 10;

export const levelValue = (s: GameState, id: UpgradeId): number => upgradeOf(id).steps[s.levels[id]].value;
export const capacity = (s: GameState): number => levelValue(s, 'room');
/** Visitors and decorations: multiplies every cat's income. */
export const popularity = (s: GameState): number => levelValue(s, 'visitors') * (1 + DECOR_BONUS * Math.min(DECOR_MAX, s.placed.length));

export function sanctuaryIncome(s: GameState): number {
    const live = new Set(s.active);
    return s.cats.reduce((n, c) => n + (live.has(c.id) ? catIncome(c) : 0), 0) * popularity(s);
}
export const wellLimit = (s: GameState): number => sanctuaryIncome(s) * levelValue(s, 'well');

export const findReward = (c: Looks, isNew: boolean): number => Math.ceil(catIncome(c) * FIND_SECONDS + (isNew ? rarityOf(speciesOf(c.species).rarity).firstFind : 0));
export const rehomeValue = (c: Looks): number => Math.ceil(catIncome(c) * REHOME_SECONDS);
/** Ask first: the species is precious, or this particular cat is. */
export const isPrecious = (c: Looks): boolean => rarityOf(speciesOf(c.species).rarity).guarded || (!!c.mutation && mutationOf(c.mutation).income >= 4) || c.size === 'giant';

const UNITS = ['', 'K', 'M', 'B', 'T'];
/** 950, 1.2K, 34K, 5.6M. Never rounds a price or a purse up past what it is. */
export function short(n: number): string {
    if (n < 1000) return n < 10 && n % 1 ? n.toFixed(1) : String(Math.floor(n));
    let u = 0;
    while (n >= 1000 && u < UNITS.length - 1) {
        n /= 1000;
        u++;
    }
    return `${n < 10 ? Math.floor(n * 10) / 10 : Math.floor(n)}${UNITS[u]}`;
}
