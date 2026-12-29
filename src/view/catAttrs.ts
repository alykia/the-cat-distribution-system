/** How a cat's saved attributes turn into a look for the rig. Palettes carried over from Purrcel Post. */
import type { Looks } from '../core/economy';
import { CatLook, Form, Gear, speciesOf } from '../data/species';
import { AccessoryId, CatColor, MutationId, sizeOf } from '../data/variations';

export type CatForm = Form | 'robot';
export type { CatColor, Gear };
export interface CatAttrs {
    color: CatColor;
    size: 'small' | 'medium' | 'large';
    fluffy?: boolean;
    form?: CatForm;
    gear?: Gear[];
    mutation?: MutationId | null;
    look?: CatLook;
    accessory?: AccessoryId | null;
}
export type Mood = 'surprised' | 'offended' | 'confused' | 'happy' | 'dazed' | 'grumpy' | 'dizzy' | 'sad';

export function attrsOf(c: Looks): { attrs: CatAttrs; scale: number } {
    const look = speciesOf(c.species).look;
    const size = sizeOf(c.size);
    // a mechanical cat is Purrcel Post's robot; ghosts, bones and vampires keep their own body and get a metal finish
    const form = look.form ?? (c.mutation === 'mechanical' ? 'robot' : undefined);
    return { attrs: { color: c.color, size: size.body, fluffy: look.fluffy && c.mutation !== 'mechanical', form, gear: look.gear, mutation: c.mutation, look, accessory: c.accessory }, scale: size.scale };
}

export interface CatPalette {
    fur: string;
    furShade: string;
    muzzle: string;
    stripe: string | null;
    outline: string;
    earInner: string;
    eye: string;
    /** Iris colour (black cats get yellow eyes so their faces read). */
    iris: string | null;
    nose: string;
    blush: string;
}

export const CAT_PALETTES: Record<CatColor, CatPalette> = {
    white: {
        fur: '#ffffff',
        furShade: '#e6e6ee',
        muzzle: '#ffffff',
        stripe: null,
        outline: '#5b4639',
        earInner: '#ffc4c8',
        eye: '#3a2c2a',
        iris: null,
        nose: '#ff9aa6',
        blush: 'rgba(255,140,150,0.45)',
    },
    orange: {
        fur: '#f8a54f',
        furShade: '#e48a35',
        muzzle: '#ffe0b8',
        stripe: '#d9732a',
        outline: '#6b3d1f',
        earInner: '#ffc0a8',
        eye: '#3a2620',
        iris: null,
        nose: '#ff8f8a',
        blush: 'rgba(255,110,110,0.4)',
    },
    black: {
        fur: '#3e3747',
        furShade: '#2c2633',
        muzzle: '#585064',
        stripe: null,
        outline: '#1c1820',
        earInner: '#8a6a7e',
        eye: '#16131a',
        iris: '#ffd84a',
        nose: '#e28aa0',
        blush: 'rgba(255,120,160,0.28)',
    },
    // a clear, cool mid grey: well below white, well above black
    grey: pal('#8b8f9d', '#6f7382', '#c9ccd6', '#565a69', '#363945', '#f3b3bd'),
    green: pal('#9fdc8a', '#7fc06c', '#e2f7d6', '#6aad5a', '#2f5a2a', '#ffc0b0'),
    purple: pal('#b892f2', '#9b75dc', '#eadcff', '#8a63cc', '#40295f', '#ffc0e0'),
    pink: pal('#ffaccb', '#f08db0', '#ffe4ee', '#e57aa2', '#6a2c45', '#ffd0dc'),
    blue: pal('#8fc4f5', '#6fa7e0', '#dcedff', '#5f95d0', '#24426a', '#ffc4d0'),
    red: pal('#e8706a', '#cc5652', '#ffd6cc', '#b8443f', '#5a1f1d', '#ffb0b0'),
};

function pal(fur: string, furShade: string, muzzle: string, stripe: string, outline: string, earInner: string): CatPalette {
    return { fur, furShade, muzzle, stripe, outline, earInner, eye: '#2e2224', iris: null, nose: '#ff8f9a', blush: 'rgba(255,120,140,0.35)' };
}

