/**
 * What makes two cats of one species different: colour, size, mutation, accessory.
 * `code` is the letter a save stores. Never change or reuse one.
 */
export type CatColor = 'white' | 'orange' | 'black' | 'grey' | 'green' | 'purple' | 'pink' | 'blue' | 'red';
export type SizeId = 'tiny' | 'small' | 'normal' | 'large' | 'giant';
export type MutationId = 'shiny' | 'golden' | 'glowing' | 'frozen' | 'shadow' | 'mechanical' | 'ghostly' | 'crystal' | 'rainbow' | 'cosmic';
export type AccessoryId = 'bow' | 'antenna' | 'santaHat' | 'helmet' | 'crown';

export const COLORS: { id: CatColor; code: string; name: string; swatch: string }[] = [
    { id: 'white', code: 'w', name: 'White', swatch: '#ffffff' },
    { id: 'orange', code: 'o', name: 'Ginger', swatch: '#f8a54f' },
    { id: 'black', code: 'k', name: 'Black', swatch: '#3e3747' },
    { id: 'grey', code: 'g', name: 'Grey', swatch: '#8b8f9d' },
    { id: 'green', code: 'n', name: 'Green', swatch: '#9fdc8a' },
    { id: 'purple', code: 'p', name: 'Purple', swatch: '#b892f2' },
    { id: 'pink', code: 'i', name: 'Pink', swatch: '#ffaccb' },
    { id: 'blue', code: 'b', name: 'Blue', swatch: '#8fc4f5' },
    { id: 'red', code: 'r', name: 'Red', swatch: '#e8706a' },
];

export interface SizeDef {
    id: SizeId;
    code: string;
    name: string;
    weight: number;
    income: number;
    /** Which of the three cat bodies is used, and how much it is scaled. */
    body: 'small' | 'medium' | 'large';
    scale: number;
    /** Counts as "bigger" for the food bowl upgrade. */
    big?: boolean;
}
export const SIZES: SizeDef[] = [
    { id: 'tiny', code: 't', name: 'Tiny', weight: 9, income: 1.5, body: 'small', scale: 0.72 },
    { id: 'small', code: 's', name: 'Small', weight: 23, income: 1, body: 'small', scale: 1 },
    { id: 'normal', code: 'n', name: 'Normal', weight: 48, income: 1, body: 'medium', scale: 1 },
    { id: 'large', code: 'l', name: 'Large', weight: 16, income: 1.75, body: 'large', scale: 1, big: true },
    { id: 'giant', code: 'g', name: 'Giant', weight: 4, income: 3, body: 'large', scale: 1.45, big: true },
];

export interface MutationDef {
    id: MutationId;
    code: string;
    name: string;
    weight: number;
    income: number;
    color: string;
}
export const MUTATION_CHANCE = 0.1;
export const MUTATION_CAP = 0.6;
export const MUTATIONS: MutationDef[] = [
    { id: 'shiny', code: 's', name: 'Shiny', weight: 26, income: 2, color: '#5cc8e8' },
    { id: 'golden', code: 'g', name: 'Golden', weight: 18, income: 3, color: '#f0a800' },
    { id: 'glowing', code: 'l', name: 'Glowing', weight: 14, income: 3, color: '#6fcf3a' },
    { id: 'frozen', code: 'f', name: 'Frozen', weight: 12, income: 4, color: '#4db4ff' },
    { id: 'shadow', code: 'd', name: 'Shadow', weight: 9, income: 5, color: '#6b4bb0' },
    { id: 'mechanical', code: 'm', name: 'Mechanical', weight: 8, income: 5, color: '#6f86a8' },
    { id: 'ghostly', code: 'h', name: 'Ghostly', weight: 6, income: 6, color: '#8f7cf0' },
    { id: 'crystal', code: 'c', name: 'Crystal', weight: 4, income: 8, color: '#e46be0' },
    { id: 'rainbow', code: 'r', name: 'Rainbow', weight: 2, income: 12, color: '#ff6f91' },
    { id: 'cosmic', code: 'o', name: 'Cosmic', weight: 1, income: 20, color: '#5a3fd0' },
];

export const ACCESSORY_CHANCE = 0.12;
export const ACCESSORIES: { id: AccessoryId; code: string; name: string; weight: number; income: number }[] = [
    { id: 'bow', code: 'b', name: 'Bow tie', weight: 40, income: 1.2 },
    { id: 'antenna', code: 'a', name: 'Antennas', weight: 25, income: 1.3 },
    { id: 'santaHat', code: 's', name: 'Santa hat', weight: 18, income: 1.4 },
    { id: 'helmet', code: 'h', name: 'Knight helmet', weight: 12, income: 1.5 },
    { id: 'crown', code: 'c', name: 'Crown', weight: 5, income: 2 },
];

const by = <T extends { id: string }>(list: T[], id: string): T => list.find((x) => x.id === id)!;
export const colorOf = (id: CatColor) => by(COLORS, id);
export const sizeOf = (id: SizeId) => by(SIZES, id);
export const mutationOf = (id: MutationId) => by(MUTATIONS, id);
export const accessoryOf = (id: AccessoryId) => by(ACCESSORIES, id);
