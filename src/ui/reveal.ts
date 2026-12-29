/** The card under a newly found cat: each fact lands on its own, the pay last. */
import type { Find } from '../core/game';
import { short } from '../core/economy';
import { rarityOf, rarityRank } from '../data/rarities';
import { speciesOf } from '../data/species';
import { Timing, TIMING_LUCK } from '../data/tuning';
import { accessoryOf, colorOf, mutationOf, sizeOf } from '../data/variations';
import { button, el, icon, kick } from './dom';

export class RevealCard {
    private root = el('div', 'reveal hidden');
    private hold = 0;
    private ready = 0.5;
    onTap: () => void = () => {};

    constructor(parent: HTMLElement) {
        parent.append(this.root);
        this.root.addEventListener('pointerdown', () => this.onTap());
    }
    show(f: Find, timing: Timing): void {
        const sp = speciesOf(f.cat.species);
        const r = rarityOf(sp.rarity);
        const rank = rarityRank(sp.rarity);
        const m = f.cat.mutation ? mutationOf(f.cat.mutation) : null;
        const size = sizeOf(f.cat.size);
        const waits = r.hold === 0 || !!m || f.cat.size === 'giant';
        this.hold = waits ? 0 : r.hold + (f.isNew ? 0.8 : 0);
        this.ready = rank >= 4 ? 1.3 : 0.55;
        const name = el('h2', 'catName');
        if (size.id !== 'normal' && size.id !== 'small') name.append(el('span', 'wSize', size.name), ' ');
        if (m) {
            const w = el('span', `wMut m-${m.id}`, m.name);
            w.style.setProperty('--c', m.color);
            name.append(w, ' ');
        }
        name.append(el('span', '', sp.name));
        const chip = (label: string, value: string, cls = '') => el('div', `fact ${cls}`, el('small', '', label), el('b', '', value));
        const facts = el('div', 'facts', chip('Size', size.name), chip('Colour', colorOf(f.cat.color).name));
        if (m) facts.append(chip('Mutation', `${m.name} ×${m.income}`, f.newMutation ? 'fresh' : ''));
        if (f.cat.accessory) facts.append(chip('Wearing', accessoryOf(f.cat.accessory).name));
        const luck = TIMING_LUCK[timing];
        const parts: (HTMLElement | null)[] = [
            el('div', 'rarityLine', el('span', 'rarity', r.name), f.isNew ? el('span', 'newTag', 'New!') : null),
            name,
            el('div', 'kind', sp.kind),
            facts,
            el('div', 'pay', el('span', 'perSec', icon('coin'), `+${short(f.income)}/s`), el('span', 'bonus', icon('coin'), `+${short(f.coins)}`, el('small', '', f.isNew ? 'first find' : 'found'))),
            f.settled ? null : el('div', 'note', 'Sanctuary full: safe in your collection'),
            waits ? button('btn big go', () => this.onTap(), rank >= 3 ? 'Wow! Come home!' : 'Come home!') : null,
            luck > 1 && rank >= 2 ? el('div', 'note luck', `Your timing made rare cats ${luck}× as likely`) : null,
        ];
        this.root.replaceChildren(...parts.filter((p): p is HTMLElement => !!p));
        this.root.style.setProperty('--r', r.id === 'secret' ? '#b79bff' : r.color);
        this.root.dataset.rarity = r.id;
        this.root.classList.remove('hidden', 'out');
        kick(this.root, 'in');
    }
    canClose(t: number): boolean {
        return t > this.ready;
    }
    /** Common finds step aside by themselves. */
    done(t: number): boolean {
        return this.hold > 0 && t > this.hold;
    }
    hide(): void {
        this.root.classList.add('out');
        setTimeout(() => this.root.classList.contains('out') && this.root.classList.add('hidden'), 220);
    }
}
