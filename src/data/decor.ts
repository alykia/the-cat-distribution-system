/** Decorations to buy or win and stand in the sanctuary. Each one placed makes it a little more popular. */
export interface DecorDef {
    id: string;
    name: string;
    file: string;
    part: string;
    /** Widest side (m). */
    size: number;
    /** 0 = can't be bought, only won. */
    price: number;
    tint?: string;
}
const d = (id: string, name: string, file: string, part: string, size: number, price: number, tint?: string): DecorDef => ({ id, name, file, part, size, price, tint });

/** Extra income for every decoration standing in the sanctuary, up to DECOR_MAX of them. */
export const DECOR_BONUS = 0.02;
export const DECOR_MAX = 24;

export const DECOR: DecorDef[] = [
    d('tulips', 'Tulips', 'garden-kit', 'prop_tulips', 0.6, 40),
    d('mushrooms', 'Mushrooms', 'garden-kit', 'prop_mushrooms', 0.6, 60),
    d('plant', 'Pot plant', 'workshop-kit', 'prop_plant', 0.6, 90),
    d('flowerbed', 'Flowerbed', 'garden-kit', 'prop_flowerbed', 1, 150),
    d('cushion', 'Cushion', 'bedtime-room', 'room_cushion', 0.75, 250),
    d('plush', 'Plush toy', 'bedtime-room', 'room_plush', 0.7, 400),
    d('parcels', 'Parcels', 'workshop-kit', 'prop_parcels', 0.9, 600),
    d('lamppost', 'Lamp post', 'winter-decor', 'lights_lamppost', 0.4, 900),
    d('tree', 'Tree', 'garden-kit', 'prop_tree', 1.5, 1400),
    d('banner', 'Banner', 'medieval-kit', 'prop_banner', 0.7, 2200),
    d('barrels', 'Barrels', 'medieval-castle', 'scn_barrels', 0.85, 3500),
    d('candelabra', 'Candelabra', 'gothic-kit', 'prop_candelabra', 0.65, 5000),
    d('snowman', 'Snowman', 'winter-kit', 'prop_snowman', 0.85, 8000),
    d('rocket', 'Rocket', 'space-kit', 'prop_rocket', 0.95, 20000),
    // won with the Catdex
    d('cart', 'Flower cart', 'medieval-castle', 'scn_cart', 1.05, 0),
    d('arch', 'Light arch', 'winter-decor', 'lights_arch', 1.25, 0),
    d('cauldron', 'Witch cauldron', 'gothic-hall', 'hall_cauldron', 0.9, 0),
    d('ghost', 'Friendly ghost', 'gothic-hall', 'hall_ghost', 0.8, 0),
    d('ufo', 'Crashed UFO', 'space-kit', 'dest_ufo', 1, 0, '#ffd36b'),
];
export const decorOf = (id: string): DecorDef | undefined => DECOR.find((x) => x.id === id);
