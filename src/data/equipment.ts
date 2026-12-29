/** The two upgrade ladders: gear (what you attract cats with) and sanctuary. Level 0 is what everyone starts with. */
export type GearId = 'treats' | 'toy' | 'catnip' | 'bowl';
export type HomeId = 'room' | 'visitors' | 'well' | 'spots';
export type UpgradeId = GearId | HomeId;

export interface Step {
    name: string;
    price: number;
    value: number;
}
export interface UpgradeDef {
    id: UpgradeId;
    group: 'gear' | 'home';
    title: string;
    /** What it does, in one line, with the number: "Rare or better cats: x2". */
    effect: (value: number) => string;
    steps: Step[];
}

const s = (name: string, price: number, value: number): Step => ({ name, price, value });
const pct = (v: number) => `${Math.round(v * 100)}%`;
export const wait = (seconds: number): string => (seconds < 3600 ? `${Math.round(seconds / 60)} min` : `${+(seconds / 3600).toFixed(1)} h`);

export const UPGRADES: UpgradeDef[] = [
    {
        id: 'treats', group: 'gear', title: 'Treats', effect: (v) => (v === 1 ? 'Rare cats: normal chance' : `Rare or better cats: ×${v}`),
        steps: [s('Basic treats', 0, 1), s('Tasty tuna', 90, 1.25), s('Salmon bites', 1400, 1.5), s('Creamy treats', 16000, 1.8), s('Moonlight milk', 220000, 2.2), s('Cosmic kibble', 3000000, 2.7)],
    },
    {
        id: 'toy', group: 'gear', title: 'Toys', effect: (v) => (v === 1 ? 'Cats arrive: normal speed' : `Cats arrive ${pct(v - 1)} faster`),
        steps: [s('Bit of string', 0, 1), s('Feather wand', 160, 1.25), s('Squeaky mouse', 2400, 1.5), s('Laser dot', 34000, 1.8), s('Magic wand', 500000, 2.2)],
    },
    {
        id: 'catnip', group: 'gear', title: 'Catnip', effect: (v) => `Mutation chance: ${pct(v)}`,
        steps: [s('No catnip', 0, 0.1), s('Catnip pinch', 420, 0.13), s('Catnip pouch', 6000, 0.17), s('Wild catnip', 90000, 0.22), s('Starlight catnip', 1200000, 0.28)],
    },
    {
        id: 'bowl', group: 'gear', title: 'Food bowl', effect: (v) => (v === 1 ? 'Large and giant cats: normal chance' : `Large and giant cats: ×${v}`),
        steps: [s('Small bowl', 0, 1), s('Deep bowl', 750, 1.4), s('Big bowl', 11000, 1.9), s('Bottomless bowl', 150000, 2.5)],
    },
    {
        id: 'room', group: 'home', title: 'Room for cats', effect: (v) => `${v} cats can live here`,
        steps: [s('Cardboard box', 0, 3), s('Picnic basket', 60, 5), s('Snug bed', 900, 7), s('Round tent', 9000, 9), s('Royal cushion', 80000, 11), s('Toy chest', 600000, 13), s('Cat castle', 4000000, 15)],
    },
    {
        id: 'visitors', group: 'home', title: 'Visitors', effect: (v) => (v === 1 ? 'Cats earn the normal amount' : `Every cat earns ×${v}`),
        steps: [s('Quiet lawn', 0, 1), s('Curious mouse', 260, 1.2), s('Woolly guest', 4000, 1.45), s('Visiting bats', 55000, 1.75), s('Baby dragon', 700000, 2.1), s('Tour rocket', 6000000, 2.5)],
    },
    {
        id: 'well', group: 'home', title: 'Wishing well', effect: (v) => `Holds ${wait(v)} of coins`,
        steps: [s('Old well', 0, 600), s('Swept well', 330, 1800), s('Deep well', 5000, 3600), s('Lucky well', 70000, 7200), s('Endless well', 900000, 14400)],
    },
    {
        id: 'spots', group: 'home', title: 'Hiding places', effect: (v) => (v === 0 ? '3 hiding places on each island' : `${3 + v} hiding places on each island`),
        steps: [s('A few places', 0, 0), s('One more each', 600, 1), s('Two more each', 20000, 2)],
    },
];
export const upgradeOf = (id: UpgradeId): UpgradeDef => UPGRADES.find((u) => u.id === id)!;
