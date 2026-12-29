/** Rarity tiers, lowest first. Everything about a tier lives here: no cat knows its own odds or pay. */
export type RarityId = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary' | 'mythical' | 'secret';

export interface Rarity {
    id: RarityId;
    name: string;
    /** Label and glow colour, and a darker shade for text and button edges. */
    color: string;
    dark: string;
    /** Coins a second for a normal-sized cat with nothing special. */
    income: number;
    /** Coins paid on the spot the first time a species is found. */
    firstFind: number;
    /** How many colour steps the hiding place glows through before the cat jumps out. */
    buildUp: number;
    /** Seconds the reveal stays up before it can close by itself (0 = waits for a tap). */
    hold: number;
    /** Ask before rehoming. */
    guarded: boolean;
}

export const RARITIES: Rarity[] = [
    { id: 'common', name: 'Common', color: '#8fb3a4', dark: '#4f7566', income: 1, firstFind: 15, buildUp: 0, hold: 2.6, guarded: false },
    { id: 'uncommon', name: 'Uncommon', color: '#58c96b', dark: '#2f8a44', income: 3, firstFind: 30, buildUp: 1, hold: 2.8, guarded: false },
    { id: 'rare', name: 'Rare', color: '#4aa8ff', dark: '#1f6fc4', income: 8, firstFind: 80, buildUp: 2, hold: 0, guarded: false },
    { id: 'epic', name: 'Epic', color: '#b36bff', dark: '#7434c4', income: 24, firstFind: 300, buildUp: 3, hold: 0, guarded: true },
    { id: 'legendary', name: 'Legendary', color: '#ffb21f', dark: '#b87400', income: 80, firstFind: 1500, buildUp: 4, hold: 0, guarded: true },
    { id: 'mythical', name: 'Mythical', color: '#ff5d8f', dark: '#c02259', income: 280, firstFind: 8000, buildUp: 5, hold: 0, guarded: true },
    { id: 'secret', name: 'Secret', color: '#3b2b63', dark: '#1d1238', income: 1000, firstFind: 40000, buildUp: 6, hold: 0, guarded: true },
];

export const rarityOf = (id: RarityId): Rarity => RARITIES.find((r) => r.id === id)!;
export const rarityRank = (id: RarityId): number => RARITIES.findIndex((r) => r.id === id);
/** Luck multiplies the chance of this tier and everything above it. */
export const LUCK_FROM: RarityId = 'rare';
/** However lucky, this share of finds stays below LUCK_FROM. */
export const LUCK_CAP = 0.6;
