/** Pace of the core loop and the hand-held start. Seconds and multipliers only. */
import type { AccessoryId, CatColor, MutationId, SizeId } from './variations';

export const ATTRACT = {
    /** Treat lands, then the hiding place stirs for this long (divided by the toy's speed). */
    lure: 1.5,
    /** A hiding place rests this long after a cat has left it (divided by the toy's speed). */
    rest: 10,
    /** The timing ring: seconds for one lap, laps before it gives up waiting, and the two zones (share of a lap). */
    lap: 1.5,
    laps: 2,
    good: 0.24,
    perfect: 0.085,
};
export type Timing = 'perfect' | 'good' | 'miss';
/** Good timing makes rare cats this much more likely. A miss costs nothing. */
export const TIMING_LUCK: Record<Timing, number> = { perfect: 1.5, good: 1.2, miss: 1 };

/** Coins for each find, in seconds of that cat's income; and for rehoming one. */
export const FIND_SECONDS = 5;
export const REHOME_SECONDS = 25;

export interface Scripted {
    species?: string;
    color?: CatColor;
    size?: SizeId;
    mutation?: MutationId | null;
    accessory?: AccessoryId | null;
    /** At least this rarity (used when no species is named). */
    atLeast?: 'uncommon' | 'rare';
}
/** The first finds are arranged, so everyone meets the good stuff early. After these, only the odds decide. */
export const FIRST_FINDS: (Scripted | null)[] = [
    { species: 'moggy', color: 'orange', size: 'normal', mutation: null, accessory: null },
    { species: 'dandelion', color: 'white', size: 'small', mutation: null, accessory: null },
    { atLeast: 'uncommon', mutation: null },
    { species: 'moggy', color: 'grey', mutation: 'shiny', accessory: null },
    null,
    { atLeast: 'rare' },
    null,
    { mutation: 'golden' },
];
/** This many finds in a row below Rare, and the next one is Rare or better. */
export const PITY = 12;
/** Coins already in the wishing well after the very first find. */
export const FIRST_WELL = 12;
