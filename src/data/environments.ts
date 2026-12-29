/**
 * The places cats are found. Each is a small island: where it floats, what it costs, its odds, its
 * light, and where its hiding places and scenery stand. Adding an environment is adding an entry here
 * and its species: see docs/DESIGN.md for the five that are planned.
 */
import type { RarityId } from './rarities';

export type EnvId = 'meadow' | 'manor';
export type PlaceId = 'home' | EnvId;
export type SpotKind = 'box' | 'bush' | 'stump' | 'basket' | 'pumpkin' | 'coffin' | 'cauldron' | 'organ';

export interface Light {
    sky: string;
    fog: string;
    hemi: string;
    ground: string;
    hemiPower: number;
    sun: string;
    sunPower: number;
}
export interface SpotDef {
    id: string;
    kind: SpotKind;
    /** From the island's middle (m). */
    x: number;
    z: number;
    turn?: number;
    /** Only there once this level of "Extra hiding places" is bought. */
    needs?: number;
}
export interface Prop {
    file: string;
    part: string;
    x: number;
    z: number;
    /** Widest side (m). */
    size: number;
    turn?: number;
    /** Walked around, not through: radius (m). */
    solid?: number;
    tint?: string;
}
export interface Place {
    id: PlaceId;
    name: string;
    x: number;
    z: number;
    r: number;
    top: string;
    side: string;
    light: Light;
    scenery: Prop[];
}
export interface Environment extends Place {
    id: EnvId;
    /** 0 = open from the start. */
    price: number;
    odds: Record<RarityId, number>;
    spots: SpotDef[];
}

const p = (file: string, part: string, x: number, z: number, size: number, turn = 0, solid?: number): Prop => ({ file, part, x, z, size, turn, solid });

const DAY: Light = { sky: '#a9def5', fog: '#c9ecf7', hemi: '#fff8ee', ground: '#b9c98a', hemiPower: 1.9, sun: '#fff0d2', sunPower: 2.3 };

export const HOME: Place = {
    id: 'home', name: 'Your sanctuary', x: 0, z: 0, r: 4.7, top: '#bfe695', side: '#c98a5a', light: DAY,
    scenery: [
        p('garden-kit', 'prop_tree', -4, 1.6, 1.6, 0.4, 0.4),
        p('garden-kit', 'prop_tulips', 4.2, -0.2, 0.5),
        p('garden-kit', 'prop_flowerbed', -3, 3.2, 0.95, 0.6, 0.35),
        p('garden-kit', 'prop_mushrooms', 4, 1.9, 0.45, 0.2),
    ],
};
/** What stands in the sanctuary, and where. */
export const HOME_SPOTS = {
    start: { x: -0.2, z: 1.5 },
    well: { x: -1.75, z: -1.7, r: 0.5 },
    bench: { x: 3, z: -1.7, r: 0.6, turn: -0.75 },
    bowl: { x: 1.9, z: 1.9, r: 0.42 },
    /** One more with every level of "Room for cats". `seat`: how high a cat sleeps in it (-1: it doesn't). */
    houses: [
        { file: 'workshop-kit', part: 'dest_box', size: 0.95, x: -2.5, z: 0.5, turn: 0.5, r: 0.42, seat: 0.05, tint: '#ff8fae' },
        { file: 'garden-kit', part: 'dest_basket', size: 0.95, x: -1.4, z: 3.3, turn: 0.2, r: 0.42, seat: 0.08, tint: '#8ec5ff' },
        { file: 'bedtime-kit', part: 'dest_bed', size: 1.05, x: 0.35, z: 3.9, turn: 0, r: 0.45, seat: 0.12, tint: '#9be29b' },
        { file: 'medieval-kit', part: 'prop_tent', size: 1.35, x: -3.9, z: -0.7, turn: 0.9, r: 0.62, seat: -1, tint: '' },
        { file: 'medieval-kit', part: 'dest_cushion', size: 1, x: 2.2, z: 3.4, turn: -0.4, r: 0.42, seat: 0.12, tint: '#ffd36b' },
        { file: 'bedtime-kit', part: 'prop_toybox', size: 1, x: 3.7, z: 0.8, turn: -0.9, r: 0.45, seat: -1, tint: '' },
        { file: 'medieval-castle', part: 'castle_mini', size: 1.75, x: -0.7, z: -3.6, turn: 0.2, r: 0.75, seat: -1, tint: '' },
    ],
};

export const ENVIRONMENTS: Environment[] = [
    {
        id: 'meadow', name: 'The Meadow', x: 3.4, z: -10.6, r: 5, top: '#a5db7c', side: '#b07a4e', light: DAY, price: 0,
        odds: { common: 57, uncommon: 29, rare: 10, epic: 3, legendary: 0.8, mythical: 0.17, secret: 0.03 },
        spots: [
            { id: 'm1', kind: 'bush', x: -1.9, z: 1.5 },
            { id: 'm2', kind: 'stump', x: 1.9, z: 0.9, turn: 0.4 },
            { id: 'm3', kind: 'bush', x: 0.1, z: -1.7, turn: 1.2 },
            { id: 'm4', kind: 'box', x: 3.1, z: -1.7, turn: -0.4, needs: 1 },
            { id: 'm5', kind: 'basket', x: -2.9, z: -1.2, turn: 0.5, needs: 2 },
        ],
        scenery: [
            p('garden-kit', 'prop_tree', -3.7, -2.7, 1.9, 0, 0.42),
            p('garden-kit', 'prop_tree', 3.3, -3.4, 2.1, 1.3, 0.45),
            p('garden-kit', 'prop_tree', -1.3, -4.1, 1.7, 2.2, 0.4),
            p('garden-kit', 'prop_flowerbed', 1.5, -3.9, 1.1, 0.1, 0.4),
            p('garden-kit', 'prop_flowerbed', 4.1, 0.6, 1, -1.2, 0.38),
            p('garden-kit', 'prop_mushrooms', -4.1, 0.3, 0.65, 0.4),
            p('garden-kit', 'prop_mushrooms', 1.2, 2.9, 0.45, 1.4),
            p('garden-kit', 'prop_tulips', -3.2, 2.6, 0.55, 0.6),
            p('garden-kit', 'prop_tulips', 3.4, 2.4, 0.55, 0.2),
            p('garden-kit', 'prop_tulips', 0.2, 0.2, 0.42, 1.2),
        ],
    },
    {
        id: 'manor', name: 'The Haunted Manor', x: -8.3, z: -7.6, r: 5, top: '#8d7fb8', side: '#5a4274', price: 18000,
        light: { sky: '#4a3a7c', fog: '#6a559c', hemi: '#cdbcff', ground: '#5a4080', hemiPower: 1.75, sun: '#ffd2b8', sunPower: 1.5 },
        odds: { common: 45, uncommon: 31, rare: 16, epic: 5.6, legendary: 1.8, mythical: 0.5, secret: 0.1 },
        spots: [
            { id: 'h1', kind: 'pumpkin', x: 1.9, z: 1.6 },
            { id: 'h2', kind: 'coffin', x: -1.8, z: 1.5, turn: 0.5 },
            { id: 'h3', kind: 'cauldron', x: 0.2, z: -0.7 },
            { id: 'h4', kind: 'organ', x: 3.2, z: -1.2, turn: -0.7, needs: 1 },
            { id: 'h5', kind: 'coffin', x: -3.3, z: -0.8, turn: 1, needs: 2 },
        ],
        scenery: [
            p('gothic-hall', 'hall_back', 0, -3.55, 6.2, 0, undefined),
            p('gothic-hall', 'hall_carpet', 0, 2.6, 1.7, 0),
            p('gothic-kit', 'prop_candelabra', -1.7, -2.3, 0.62, 0, 0.3),
            p('gothic-kit', 'prop_candelabra', 1.7, -2.3, 0.62, 0, 0.3),
            p('gothic-hall', 'hall_pumpkins', 3.7, 1.7, 0.95, -0.5, 0.42),
            p('gothic-hall', 'hall_ghost', -3.9, 1.4, 0.75, 0.6, 0.3),
            p('gothic-hall', 'hall_books', -2.4, 3.3, 0.7, 0.5, 0.3),
            p('gothic-kit', 'prop_pumpkin', -3.2, 2.7, 0.6, -0.2, 0.3),
        ],
    },
];

export const envOf = (id: EnvId): Environment => ENVIRONMENTS.find((e) => e.id === id)!;
export const PLACES: Place[] = [HOME, ...ENVIRONMENTS];
export const placeOf = (id: PlaceId): Place => PLACES.find((e) => e.id === id)!;
/** The box beside the player at the very start. It finds meadow cats. */
export const HOME_SPOT: SpotDef = { id: 'start', kind: 'box', x: 0.75, z: -0.35, turn: 0.1 };
/** Which islands are joined, and by which one you get in. */
export const BRIDGES: { from: PlaceId; to: EnvId }[] = [{ from: 'home', to: 'meadow' }, { from: 'home', to: 'manor' }];
