/**
 * Every cat that can be discovered. A species is a look built from the shared cat bodies, a rarity,
 * a home and the colours it comes in. `code` is what a save stores: two letters, never reused.
 */
import type { EnvId } from './environments';
import type { RarityId } from './rarities';
import type { CatColor } from './variations';

export type Form = 'vampire' | 'ghost' | 'skeleton';
export type Gear = 'antenna' | 'wings' | 'cloak' | 'armour' | 'crown';
/** Things modelled for Purrcel Post that a cat can wear on its head, sit in, or hang from (view/catLooks.ts). */
export type HeadPiece = 'tulips' | 'mushrooms' | 'horn' | 'pumpkin' | 'candles';
export type Vehicle = 'box' | 'cloud' | 'balloons' | 'cauldron' | 'coffin';

export interface CatLook {
    form?: Form;
    fluffy?: boolean;
    gear?: Gear[];
    head?: HeadPiece;
    vehicle?: Vehicle;
    butterflies?: boolean;
    /** Looong. */
    stretch?: number;
}

export interface Species {
    id: string;
    code: string;
    name: string;
    kind: string;
    env: EnvId;
    rarity: RarityId;
    colors: CatColor[];
    look: CatLook;
    /** One short line for the Catdex. */
    note: string;
}

export const SPECIES: Species[] = [
    // The Meadow
    { id: 'moggy', code: 'mo', name: 'Moggy', kind: 'House cat', env: 'meadow', rarity: 'common', colors: ['orange', 'white', 'black', 'grey'], look: {}, note: 'Already thinks it lives with you.' },
    { id: 'dandelion', code: 'da', name: 'Dandelion', kind: 'Fluffy cat', env: 'meadow', rarity: 'common', colors: ['white', 'orange', 'grey'], look: { fluffy: true }, note: 'Do not blow on it.' },
    { id: 'tulip', code: 'tu', name: 'Tuliptoes', kind: 'Flower cat', env: 'meadow', rarity: 'uncommon', colors: ['pink', 'white', 'green'], look: { head: 'tulips' }, note: 'Needs watering twice a week.' },
    { id: 'shroom', code: 'sh', name: 'Shroomcap', kind: 'Mushroom cat', env: 'meadow', rarity: 'uncommon', colors: ['grey', 'red', 'white'], look: { head: 'mushrooms' }, note: 'A real fun guy.' },
    { id: 'boxy', code: 'bx', name: 'Boxworth', kind: 'Box cat', env: 'meadow', rarity: 'rare', colors: ['orange', 'black', 'white'], look: { vehicle: 'box' }, note: 'If it fits, it lives there now.' },
    { id: 'flutter', code: 'fl', name: 'Flutterpuff', kind: 'Butterfly cat', env: 'meadow', rarity: 'rare', colors: ['purple', 'blue', 'pink'], look: { fluffy: true, butterflies: true }, note: 'Never travels without its friends.' },
    { id: 'nimbus', code: 'ni', name: 'Nimbus', kind: 'Cloud cat', env: 'meadow', rarity: 'epic', colors: ['white', 'blue', 'pink'], look: { fluffy: true, vehicle: 'cloud' }, note: 'Partly cloudy, with a chance of naps.' },
    { id: 'unicat', code: 'un', name: 'Unipurrn', kind: 'Unicorn cat', env: 'meadow', rarity: 'legendary', colors: ['white', 'pink', 'purple'], look: { fluffy: true, head: 'horn' }, note: 'Insists it is a horse.' },
    { id: 'balloon', code: 'ba', name: 'Sir Floatsalot', kind: 'Balloon cat', env: 'meadow', rarity: 'mythical', colors: ['orange', 'grey', 'blue'], look: { vehicle: 'balloons', gear: ['crown'] }, note: 'Landing is a problem for later.' },
    { id: 'long', code: 'lo', name: 'Looong Cat', kind: 'Long cat', env: 'meadow', rarity: 'secret', colors: ['white', 'orange', 'black'], look: { stretch: 2.5 }, note: 'Nobody has ever seen all of it.' },
    // The Haunted Manor
    { id: 'bones', code: 'bo', name: 'Rattles', kind: 'Skeleton cat', env: 'manor', rarity: 'common', colors: ['white', 'red', 'purple'], look: { form: 'skeleton' }, note: 'Buries itself in the garden.' },
    { id: 'boo', code: 'gh', name: 'Boo', kind: 'Ghost cat', env: 'manor', rarity: 'common', colors: ['white', 'pink', 'blue'], look: { form: 'ghost' }, note: 'Walks through walls. Still waits at doors.' },
    { id: 'pumpkin', code: 'pu', name: 'Pumpkin Spice', kind: 'Pumpkin cat', env: 'manor', rarity: 'uncommon', colors: ['orange', 'black', 'green'], look: { head: 'pumpkin' }, note: 'In season all year.' },
    { id: 'count', code: 'co', name: 'Count Purrcula', kind: 'Vampire cat', env: 'manor', rarity: 'uncommon', colors: ['black', 'grey', 'red'], look: { form: 'vampire' }, note: 'I vant to nap in your lap.' },
    { id: 'bat', code: 'bt', name: 'Flitterfang', kind: 'Bat cat', env: 'manor', rarity: 'rare', colors: ['purple', 'black', 'red'], look: { gear: ['wings'] }, note: 'Sleeps upside down. Falls off a lot.' },
    { id: 'candle', code: 'ca', name: 'Wickers', kind: 'Candle cat', env: 'manor', rarity: 'rare', colors: ['white', 'grey', 'purple'], look: { fluffy: true, head: 'candles' }, note: 'Keep away from curtains.' },
    { id: 'brew', code: 'br', name: 'Bubbles', kind: 'Cauldron cat', env: 'manor', rarity: 'epic', colors: ['green', 'black', 'orange'], look: { vehicle: 'cauldron' }, note: 'Bath time went very wrong.' },
    { id: 'baron', code: 'bn', name: 'Baron von Floof', kind: 'Vampire lord', env: 'manor', rarity: 'legendary', colors: ['white', 'black', 'purple'], look: { form: 'vampire', fluffy: true, gear: ['wings', 'cloak'] }, note: 'Four hundred years old. Still knocks cups over.' },
    { id: 'queen', code: 'qu', name: 'Queen Marrow', kind: 'Skeleton queen', env: 'manor', rarity: 'mythical', colors: ['pink', 'blue', 'white'], look: { form: 'skeleton', gear: ['cloak', 'crown'] }, note: 'Rules from beyond the litter tray.' },
    { id: 'napper', code: 'na', name: 'The Eternal Napper', kind: 'Coffin cat', env: 'manor', rarity: 'secret', colors: ['black', 'purple', 'white'], look: { vehicle: 'coffin', form: 'vampire' }, note: 'Do not disturb until next century.' },
];

export const speciesOf = (id: string): Species => SPECIES.find((s) => s.id === id)!;
export const speciesIn = (env: EnvId): Species[] => SPECIES.filter((s) => s.env === env);
