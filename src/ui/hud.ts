/** The screen while playing: coins, the next goal, one big button for what is in front of you, and three doors to menus. */
import { short } from '../core/economy';
import { button, el, icon, kick } from './dom';
import { catThumb, propThumb } from '../view/thumbs';

export type NavId = 'cats' | 'dex' | 'upgrades';
export interface Action {
    /** What it is, so the button only redraws when it changes. */
    key: string;
    icon: string;
    label: string;
    sub?: string;
    price?: number;
    disabled?: boolean;
    tone?: 'go' | 'gold' | 'plain';
    act: () => void;
}
interface Label { root: HTMLElement; text: string }

export class Hud {
    readonly root = el('div', 'hud');
    private coins = el('b', '', '0');
    private rate = el('small', '', '');
    private purse = el('div', 'purse hidden', icon('coin'), el('div', 'purseText', this.coins, this.rate));
    private goal = el('div', 'goal hidden');
    private goalText = el('span', '');
    private goalBar = el('i', '');
    private where = el('div', 'where hidden');
    private actionBox = el('div', 'action');
    private actionKey = '';
    private action: Action | null = null;
    private nav = new Map<NavId, HTMLButtonElement>();
    private toastBox = el('div', 'toasts');
    private hint = el('div', 'hint hidden');
    private labels = new Map<string, Label>();
    private labelBox = el('div', 'labels');
    private shown = 0;
    private target = 0;

    constructor(parent: HTMLElement, open: (n: NavId) => void, settings: () => void) {
        const tile = (id: NavId, label: string, pic: HTMLElement) => {
            const b = button(`tile t-${id} hidden`, () => open(id), pic, el('span', '', label), el('i', 'dot hidden', '!'));
            b.setAttribute('aria-label', label);
            this.nav.set(id, b);
            return b;
        };
        const gearBtn = button('round gearBtn', settings, icon('gear'));
        gearBtn.setAttribute('aria-label', 'Settings');
        this.goal.append(this.goalText, el('div', 'bar', this.goalBar));
        this.root.append(
            this.labelBox,
            el('div', 'topLeft', this.purse, this.goal),
            gearBtn,
            this.where,
            this.toastBox,
            el('div', 'bottom', this.hint, this.actionBox, el('div', 'nav',
                tile('cats', 'Cats', catThumb({ species: 'moggy', color: 'orange', size: 'normal', mutation: null, accessory: null })),
                tile('dex', 'Catdex', propThumb('gothic-hall', 'hall_books')),
                tile('upgrades', 'Upgrades', propThumb('workshop-kit', 'prop_workbench')),
            )),
        );
        parent.append(this.root);
    }

    // ------------------------------------------------------------ money
    setCoins(n: number, rate: number, now = false): void {
        this.target = n;
        if (now) {
            this.shown = n;
            this.coins.textContent = short(n);
        }
        const text = rate > 0 ? `+${short(rate)}/s` : '';
        if (this.rate.textContent !== text) this.rate.textContent = text;
    }
    bumpCoins(): void {
        kick(this.purse, 'bump');
    }
    showPurse(on: boolean): void {
        if (on && this.purse.classList.contains('hidden')) kick(this.purse, 'arrive');
        this.purse.classList.toggle('hidden', !on);
    }
    setGoal(g: { text: string; share: number } | null): void {
        this.goal.classList.toggle('hidden', !g);
        if (!g) return;
        if (this.goalText.textContent !== g.text) this.goalText.textContent = g.text;
        this.goalBar.style.width = `${Math.round(Math.min(1, g.share) * 100)}%`;
        this.goal.classList.toggle('full', g.share >= 1);
    }

    update(dt: number): void {
        if (this.shown !== this.target) {
            const d = this.target - this.shown;
            this.shown = Math.abs(d) < 1 ? this.target : this.shown + d * Math.min(1, dt * 9);
            const t = short(d > 0 ? Math.floor(this.shown) : Math.ceil(this.shown));
            if (this.coins.textContent !== t) this.coins.textContent = t;
        }
    }

    // ------------------------------------------------------------ the big button
    setAction(a: Action | null, extras: Action[] = []): void {
        this.action = a;
        const key = a ? `${a.key}|${a.label}|${a.sub ?? ''}|${a.disabled ?? ''}|${extras.map((e) => e.key).join()}` : '';
        if (key === this.actionKey) return;
        const same = a && this.actionKey.split('|')[0] === a.key;
        this.actionKey = key;
        this.actionBox.replaceChildren();
        this.nav.get('cats')!.parentElement!.classList.remove('hidden');
        if (!a) return;
        const b = button(`btn act ${a.tone ?? 'go'} ${a.disabled ? 'off' : ''}`, () => this.press(), icon(a.icon), el('span', 'actText', el('b', '', a.label), a.sub ? el('small', '', a.sub) : null));
        if (!same) b.classList.add('in');
        for (const e of extras) this.actionBox.append(button('btn side', e.act, icon(e.icon), el('small', '', e.label)));
        this.nav.get('cats')!.parentElement!.classList.toggle('hidden', extras.length > 0);
        this.actionBox.append(b);
    }
    press(): void {
        const b = this.actionBox.querySelector('.act') as HTMLElement | null;
        if (!this.action || !b) return;
        if (this.action.disabled) kick(b, 'no');
        this.action.act();
    }
    get hasAction(): boolean {
        return !!this.action;
    }

    // ------------------------------------------------------------ menus
    showNav(id: NavId, on: boolean): void {
        const b = this.nav.get(id)!;
        if (on && b.classList.contains('hidden')) kick(b, 'arrive');
        b.classList.toggle('hidden', !on);
    }
    dot(id: NavId, on: boolean, glow = false): void {
        const b = this.nav.get(id)!;
        b.querySelector('.dot')!.classList.toggle('hidden', !on);
        b.classList.toggle('glow', glow);
    }
    cheer(id: NavId): void {
        kick(this.nav.get(id)!, 'arrive');
    }
    /** A cat is on its way: only the coins stay on screen. */
    busy(on: boolean): void {
        this.root.classList.toggle('busy', on);
    }
    quiet(on: boolean): void {
        this.root.classList.toggle('quiet', on);
    }

    // ------------------------------------------------------------ words
    say(text: string | null): void {
        this.hint.classList.toggle('hidden', !text);
        if (text && this.hint.textContent !== text) {
            this.hint.textContent = text;
            kick(this.hint, 'in');
        }
    }
    enter(name: string): void {
        this.where.textContent = name;
        this.where.classList.remove('hidden');
        kick(this.where, 'show');
    }
    toast(...kids: (Node | string)[]): void {
        while (this.toastBox.children.length > 1) this.toastBox.firstChild!.remove();
        const t = el('div', 'toast', ...kids);
        this.toastBox.append(t);
        setTimeout(() => t.remove(), 2600);
    }
    /** A tag that floats over something in the world. */
    label(id: string, at: { x: number; y: number } | null, html: string, cls = ''): void {
        let l = this.labels.get(id);
        if (!at) {
            l?.root.classList.add('hidden');
            return;
        }
        if (!l) {
            l = { root: el('div', 'label'), text: '' };
            this.labels.set(id, l);
            this.labelBox.append(l.root);
        }
        if (l.text !== html + cls) {
            l.text = html + cls;
            l.root.innerHTML = html;
            l.root.className = `label ${cls}`;
        }
        l.root.classList.remove('hidden');
        l.root.style.transform = `translate(${at.x.toFixed(1)}px, ${at.y.toFixed(1)}px)`;
    }
    /** A number that rises and fades. */
    float(x: number, y: number, text: string, cls = ''): void {
        const f = el('div', `float ${cls}`, el('span', '', text));
        f.style.transform = `translate(${x}px, ${y}px)`;
        this.labelBox.append(f);
        setTimeout(() => f.remove(), 1000);
    }
}
