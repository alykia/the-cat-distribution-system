/** Catdex rewards: how many species found, in one environment or in all, and what that earns. */
import type { EnvId } from './environments';

export interface Reward {
    id: string;
    scope: EnvId | 'all';
    need: number;
    coins?: number;
    decor?: string;
}
export const REWARDS: Reward[] = [
    { id: 'meadow3', scope: 'meadow', need: 3, coins: 50 },
    { id: 'meadow5', scope: 'meadow', need: 5, coins: 250, decor: 'cart' },
    { id: 'meadow7', scope: 'meadow', need: 7, coins: 2500 },
    { id: 'meadow10', scope: 'meadow', need: 10, coins: 250000, decor: 'arch' },
    { id: 'manor3', scope: 'manor', need: 3, coins: 2000 },
    { id: 'manor5', scope: 'manor', need: 5, coins: 8000, decor: 'ghost' },
    { id: 'manor7', scope: 'manor', need: 7, coins: 60000, decor: 'cauldron' },
    { id: 'manor10', scope: 'manor', need: 10, coins: 1000000 },
    { id: 'all15', scope: 'all', need: 15, coins: 250000, decor: 'ufo' },
    { id: 'all20', scope: 'all', need: 20, coins: 5000000 },
];
