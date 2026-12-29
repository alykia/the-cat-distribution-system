import type { AccessoryId, CatColor, MutationId, SizeId } from '../data/variations';
import type { EnvId } from '../data/environments';
import type { UpgradeId } from '../data/equipment';

/** One collected cat. `id` is its own forever: two cats that look the same are still two cats. */
export interface Cat {
    id: number;
    species: string;
    color: CatColor;
    size: SizeId;
    mutation: MutationId | null;
    accessory: AccessoryId | null;
}
/** What the Catdex remembers about a species, even after the cats themselves are rehomed. */
export interface DexEntry {
    found: number;
    colors: CatColor[];
    sizes: SizeId[];
    mutations: MutationId[];
}
export interface PlacedDecor {
    decor: string;
    x: number;
    z: number;
    turn: number;
}
export interface GameState {
    coins: number;
    /** Coins waiting in the wishing well, and when they were last counted (ms). */
    well: number;
    countedAt: number;
    cats: Cat[];
    nextId: number;
    /** Ids of the cats living in the sanctuary. */
    active: number[];
    levels: Record<UpgradeId, number>;
    envs: EnvId[];
    dex: Record<string, DexEntry>;
    /** Species found but not yet looked at in the Catdex. */
    unseen: string[];
    claimed: string[];
    /** Decorations owned in total (placed ones included). */
    decor: Record<string, number>;
    placed: PlacedDecor[];
    finds: number;
    /** Finds in a row below Rare. */
    dry: number;
    /** One-time tips already shown. */
    tips: string[];
    muted: boolean;
}
export type Rng = () => number;
