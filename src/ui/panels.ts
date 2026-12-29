/** The menus: Cats (who lives here, storage, decorations), Catdex, Upgrades, Settings. One sheet, one at a time. */
import { capacity, catIncome, isPrecious, popularity, rehomeValue, sanctuaryIncome, short } from '../core/economy';
import type { Game } from '../core/game';
import type { Cat, PlacedDecor } from '../core/types';
import { DECOR, DECOR_BONUS, DECOR_MAX, DecorDef, decorOf } from '../data/decor';
import { ENVIRONMENTS, EnvId, envOf } from '../data/environments';
import { UpgradeDef, UpgradeId, UPGRADES } from '../data/equipment';
import { rarityOf } from '../data/rarities';
import { REWARDS } from '../data/rewards';
import { SPECIES, Species, speciesIn, speciesOf } from '../data/species';
import { accessoryOf, COLORS, colorOf, MUTATIONS, mutationOf, SIZES, sizeOf } from '../data/variations';
import { bowlThumb, catThumb, propThumb, treatThumb } from '../view/thumbs';
import { button, el, icon, kick, money } from './dom';

export type PanelId = 'cats' | 'dex' | 'upgrades' | 'settings';
export interface PanelHooks {
    sound(kind: 'tap' | 'buy' | 'deny' | 'claim' | 'swish'): void;
    placeDecor(id: string): void;
    moveDecor(p: PlacedDecor): void;
    toggleSound(): boolean;
    resetGame(): void;
    onToggle(open: boolean): void;
}
const catName = (c: Cat): string => [c.mutation ? mutationOf(c.mutation).name : '', speciesOf(c.species).name].filter(Boolean).join(' ');

export class Panels {
    open: PanelId | null = null;
    private tab: Record<string, string> = { cats: 'live', dex: 'meadow', upgrades: 'gear' };
    private root = el('div', 'sheetWrap hidden');
    private sheet = el('div', 'sheet');
    private body = el('div', 'sheetBody');
    private pop = el('div', 'popWrap hidden');
    private popCat: number | null = null;

    constructor(parent: HTMLElement, private game: Game, private hooks: PanelHooks) {
        this.root.append(this.sheet, this.pop);
        this.root.addEventListener('pointerdown', (e) => {
            if (e.target === this.root) this.close();
        });
        this.pop.addEventListener('pointerdown', (e) => {
            if (e.target === this.pop) this.closePop();
        });
        parent.append(this.root);
        game.on((e) => {
            if (this.open && e.type !== 'found') this.queue();
        });
    }
    private queued = false;
    private queue(): void {
        if (this.queued) return;
        this.queued = true;
        requestAnimationFrame(() => {
            this.queued = false;
            if (this.open) this.draw(true);
        });
    }

    show(id: PanelId, tab?: string): void {
        this.open = id;
        if (tab) this.tab[id] = tab;
        this.root.classList.remove('hidden');
        this.closePop();
        this.draw(false);
        kick(this.sheet, 'in');
        this.hooks.sound('swish');
        this.hooks.onToggle(true);
    }
    /** Closes what is on top. False when nothing was open. */
    back(): boolean {
        if (!this.pop.classList.contains('hidden')) return this.closePop(), true;
        if (!this.open) return false;
        this.close();
        return true;
    }
    close(): void {
        if (!this.open) return;
        this.open = null;
        this.root.classList.add('hidden');
        this.closePop();
        this.hooks.onToggle(false);
    }
    private closePop(): void {
        this.pop.classList.add('hidden');
        this.popCat = null;
    }
    private popup(...kids: (Node | string | null)[]): void {
        const card = el('div', 'pop', button('round popClose', () => this.closePop(), icon('close')), ...kids);
        this.pop.replaceChildren(card);
        this.pop.classList.remove('hidden');
    }

    private draw(keep: boolean): void {
        const id = this.open!;
        this.sheet.classList.toggle('s-settings', id === 'settings');
        const top = keep ? this.body.scrollTop : 0;
        const title = { cats: 'Cats', dex: 'Catdex', upgrades: 'Upgrades', settings: 'Settings' }[id];
        const tabs: [string, string, boolean][] =
            id === 'cats' ? [['live', 'My cats', false], ['decor', 'Decorations', false]]
            : id === 'upgrades' ? [['gear', 'Cat finding', this.canBuy('gear')], ['home', 'Sanctuary', this.canBuy('home')]]
            : id === 'dex' ? [...ENVIRONMENTS.map((e): [string, string, boolean] => [e.id, e.name.replace('The ', ''), REWARDS.some((r) => r.scope === e.id && this.game.canClaim(r))]), ['all', 'All', REWARDS.some((r) => r.scope === 'all' && this.game.canClaim(r))]]
            : [];
        this.body = el('div', 'sheetBody');
        this.sheet.replaceChildren(
            el('div', 'sheetHead', el('h1', '', title), id === 'settings' ? null : money(short(this.game.state.coins), 'headCoins'), button('round', () => { this.hooks.sound('tap'); this.close(); }, icon('close'))),
            ...(tabs.length ? [el('div', 'tabs', ...tabs.map(([t, label, dot]) => button(`tab ${this.tab[id] === t ? 'on' : ''}`, () => { this.tab[id] = t; this.hooks.sound('tap'); this.draw(false); }, label, dot ? el('i', 'dot', '!') : null)))] : []),
            this.body,
        );
        if (id === 'cats') this.tab.cats === 'decor' ? this.drawDecor() : this.drawCats();
        else if (id === 'dex') this.drawDex(this.tab.dex as EnvId | 'all');
        else if (id === 'upgrades') this.drawUpgrades(this.tab.upgrades as 'gear' | 'home');
        else this.drawSettings();
        this.body.scrollTop = top;
        if (this.popCat !== null) {
            const c = this.game.cat(this.popCat);
            if (c) this.catCard(c);
            else this.closePop();
        }
    }
    private canBuy(group: 'gear' | 'home'): boolean {
        return UPGRADES.some((u) => u.group === group && (this.game.next(u.id)?.price ?? Infinity) <= this.game.state.coins);
    }

    // ------------------------------------------------------------ cats
    private drawCats(): void {
        const g = this.game;
        const s = g.state;
        const cap = capacity(s);
        const all = g.sorted();
        const live = all.filter((c) => g.isActive(c.id));
        const stored = all.filter((c) => !g.isActive(c.id));
        const pop = popularity(s);
        this.body.append(
            el('div', 'rowHead', el('h3', '', `Living here ${live.length}/${cap}`), money(`+${short(sanctuaryIncome(s))}/s`)),
            pop > 1 ? el('p', 'soft', `Visitors and decorations: every cat earns ×${+pop.toFixed(2)}`) : '',
            el('div', 'grid', ...live.map((c) => this.catTile(c)), ...Array.from({ length: Math.max(0, cap - live.length) }, () => el('div', 'catTile empty', icon('paw'), el('small', '', 'Free place')))),
        );
        if (stored.length) {
            if (!g.bestIsIn()) this.body.append(button('btn go wide', () => { g.moveInBest(); this.hooks.sound('buy'); }, icon('up'), 'Move in the best earners'));
            this.body.append(el('div', 'rowHead', el('h3', '', `Collection ${stored.length}`), el('span', 'soft', 'Safe here for as long as you like')), el('div', 'grid', ...stored.map((c) => this.catTile(c))));
        } else this.body.append(el('p', 'soft', 'Cats without a place to live wait here, safe and sound.'));
    }
    private catTile(c: Cat): HTMLElement {
        const r = rarityOf(speciesOf(c.species).rarity);
        const m = c.mutation ? mutationOf(c.mutation) : null;
        const t = button(`catTile r-${r.id}`, () => { this.hooks.sound('tap'); this.catCard(c); }, catThumb(c), m ? el('i', 'mutTag', m.name) : null, sizeOf(c.size).id === 'giant' || c.size === 'tiny' ? el('i', 'sizeTag', sizeOf(c.size).name) : null, el('b', '', speciesOf(c.species).name), money(`${short(catIncome(c))}/s`));
        t.style.setProperty('--r', r.color);
        if (m) t.style.setProperty('--m', m.color);
        return t;
    }
    private catCard(c: Cat): void {
        const g = this.game;
        const sp = speciesOf(c.species);
        const r = rarityOf(sp.rarity);
        const m = c.mutation ? mutationOf(c.mutation) : null;
        const lives = g.isActive(c.id);
        const full = g.state.active.length >= capacity(g.state);
        this.popCat = c.id;
        const line = (label: string, value: string, times?: number) => el('div', 'line', el('span', '', label), el('b', '', value), el('em', '', times && times !== 1 ? `×${times}` : ''));
        const pic = el('div', 'bigPic', catThumb(c));
        pic.style.setProperty('--r', r.color);
        const move = lives
            ? button('btn plain', () => { g.moveOut(c.id); this.hooks.sound('tap'); }, 'Put in collection')
            : full
              ? button('btn go', () => this.swap(c), 'Swap in')
              : button('btn go', () => { g.moveIn(c.id); this.hooks.sound('buy'); }, 'Move in');
        const value = rehomeValue(c);
        const last = g.state.cats.length <= 1;
        this.popup(
            pic,
            el('div', 'pill', r.name),
            el('h2', '', catName(c)),
            el('div', 'kind', sp.kind),
            el('div', 'lines',
                line(`${r.name} cat`, `${short(r.income)}/s`),
                line('Size', sizeOf(c.size).name, sizeOf(c.size).income),
                m ? line('Mutation', m.name, m.income) : null,
                c.accessory ? line('Wearing', accessoryOf(c.accessory).name, accessoryOf(c.accessory).income) : null,
                line('Colour', colorOf(c.color).name),
                el('div', 'line total', el('span', '', 'Earns'), money(`${short(catIncome(c))}/s`)),
            ),
            el('div', 'twoBtns', last ? null : button('btn plain', () => (isPrecious(c) ? this.confirmRehome(c) : this.doRehome(c)), 'Rehome', money(`+${short(value)}`)), move),
        );
        (this.pop.firstChild as HTMLElement).style.setProperty('--r', r.id === 'secret' ? '#7d5fd6' : r.color);
    }
    private doRehome(c: Cat): void {
        this.closePop();
        this.game.rehome(c.id);
        this.hooks.sound('buy');
    }
    private confirmRehome(c: Cat): void {
        this.hooks.sound('deny');
        this.popCat = null;
        const r = rarityOf(speciesOf(c.species).rarity);
        this.popup(el('div', 'bigPic', catThumb(c)), el('h2', '', `Say goodbye to ${catName(c)}?`), el('p', '', `This ${r.name.toLowerCase()} ${c.size === 'giant' ? 'giant ' : ''}cat leaves for good. You can't get this one back.`), el('div', 'twoBtns', button('btn plain', () => this.doRehome(c), 'Rehome', money(`+${short(rehomeValue(c))}`)), button('btn go', () => this.catCard(c), 'Keep it')));
    }
    /** Full house: the player picks who makes room. Nobody is lost, they go to the collection. */
    private swap(c: Cat): void {
        this.hooks.sound('tap');
        this.popCat = null;
        const live = this.game.sorted().filter((x) => this.game.isActive(x.id)).reverse();
        this.popup(el('h2', '', 'Who makes room?'), el('p', 'soft', 'That cat waits safely in your collection.'), el('div', 'grid small', ...live.map((o) => {
            const t = this.catTile(o);
            const b = button(t.className, () => { this.game.moveOut(o.id); this.game.moveIn(c.id); this.hooks.sound('buy'); this.closePop(); }, ...[...t.childNodes]);
            b.style.cssText = t.style.cssText;
            return b;
        })));
    }

    // ------------------------------------------------------------ decorations
    private drawDecor(): void {
        const g = this.game;
        const n = g.state.placed.length;
        this.body.append(el('div', 'rowHead', el('h3', '', `Standing ${n}/${DECOR_MAX}`), el('span', 'soft', `Each one: all cats earn +${Math.round(DECOR_BONUS * 100)}%`)));
        const owned = DECOR.filter((d) => (g.state.decor[d.id] ?? 0) > 0);
        const card = (d: DecorDef, ...kids: (Node | null)[]) => el('div', 'decorTile', propThumb(d.file, d.part, d.tint), el('b', '', d.name), ...kids);
        if (owned.length) {
            this.body.append(el('div', 'grid', ...owned.map((d) => {
                const spare = g.spare(d.id);
                const mine = g.state.placed.filter((p) => p.decor === d.id);
                return card(d, el('small', '', spare ? `${spare} to place` : 'All placed'), spare ? button('btn go mini', () => (n >= DECOR_MAX ? this.hooks.sound('deny') : this.hooks.placeDecor(d.id)), 'Place') : button('btn plain mini', () => this.hooks.moveDecor(mine[mine.length - 1]), 'Move'));
            })));
        }
        this.body.append(el('div', 'rowHead', el('h3', '', 'Shop')), el('div', 'grid', ...DECOR.filter((d) => d.price).map((d) => {
            const can = g.state.coins >= d.price;
            return card(d, button(`btn mini ${can ? 'gold' : 'off'}`, () => this.hooks.sound(g.buyDecor(d.id) ? 'buy' : 'deny'), money(short(d.price))));
        })));
        const won = DECOR.filter((d) => !d.price && !g.state.decor[d.id]);
        if (won.length) this.body.append(el('div', 'rowHead', el('h3', '', 'Catdex prizes')), el('div', 'grid', ...won.map((d) => {
            const r = REWARDS.find((x) => x.decor === d.id)!;
            const c = card(d, el('small', '', `Find ${r.need} ${r.scope === 'all' ? 'cats' : `${envOf(r.scope).name.replace('The ', '').toLowerCase()} cats`}`));
            c.classList.add('locked');
            return c;
        })));
    }

    // ------------------------------------------------------------ catdex
    private drawDex(scope: EnvId | 'all'): void {
        const g = this.game;
        const list = scope === 'all' ? SPECIES : speciesIn(scope);
        const n = g.foundIn(scope);
        const fill = el('i', '');
        fill.style.width = `${(n / list.length) * 100}%`;
        this.body.append(el('div', 'rowHead', el('h3', '', scope === 'all' ? 'Whole collection' : envOf(scope).name), el('b', 'count', `${n}/${list.length}`)), el('div', 'bar big', fill));
        if (scope !== 'all' && !g.isOpen(scope)) this.body.append(el('p', 'soft', `Opens for ${short(envOf(scope).price)} coins, at the gate in your sanctuary.`));
        this.body.append(el('div', 'rewards', ...REWARDS.filter((r) => r.scope === scope).map((r) => {
            const got = g.state.claimed.includes(r.id);
            const can = g.canClaim(r);
            const d = r.decor ? decorOf(r.decor)! : null;
            const inner = [el('small', '', `${r.need} cats`), d ? propThumb(d.file, d.part, d.tint) : icon('coin', 'huge'), el('b', '', r.coins ? short(r.coins) : ''), got ? icon('check', 'tick') : null];
            return can ? button('reward can', () => { g.claim(r.id); this.hooks.sound('claim'); }, ...inner, el('span', 'claim', 'Take it!')) : el('div', `reward ${got ? 'got' : ''}`, ...inner);
        })));
        this.body.append(el('div', 'grid', ...list.map((s) => this.dexTile(s))));
    }
    private dexTile(s: Species): HTMLElement {
        const d = this.game.state.dex[s.id];
        const r = rarityOf(s.rarity);
        const pic = catThumb({ species: s.id, color: d?.colors[0] ?? s.colors[0], size: 'normal', mutation: null, accessory: null }, d ? '' : 'shadow');
        const fresh = this.game.state.unseen.includes(s.id);
        const t = button(`catTile dex r-${r.id} ${d ? '' : 'unknown'}`, () => { this.hooks.sound('tap'); this.dexCard(s); }, pic, fresh ? el('i', 'newTag', 'New!') : null, el('b', '', d ? s.name : '???'), el('small', 'rar', r.name));
        t.style.setProperty('--r', r.color);
        return t;
    }
    private dexCard(s: Species): void {
        const d = this.game.state.dex[s.id];
        const r = rarityOf(s.rarity);
        this.game.seeSpecies(s.id);
        const pic = el('div', 'bigPic', catThumb({ species: s.id, color: d?.colors[0] ?? s.colors[0], size: 'normal', mutation: null, accessory: null }, d ? '' : 'shadow'));
        pic.style.setProperty('--r', r.color);
        const row = (label: string, all: { id: string; name: string; color?: string; swatch?: string }[], have: string[]) =>
            el('div', 'dexRow', el('span', '', label, el('b', '', ` ${have.length}/${all.length}`)), el('div', 'chips', ...all.map((x) => {
                const has = have.includes(x.id);
                const c = el('span', `chip ${has ? 'has' : ''}`, x.swatch ? el('i', 'swatch') : null, has || x.swatch ? x.name : '?');
                if (x.swatch) (c.firstChild as HTMLElement).style.background = x.swatch;
                if (has && x.color) c.style.setProperty('--c', x.color);
                return c;
            })));
        this.popup(
            pic, el('div', 'pill', r.name), el('h2', '', d ? s.name : '???'), el('div', 'kind', d ? s.kind : `Hides in ${envOf(s.env).name.replace('The', 'the')}`),
            ...(d ? [el('p', 'quote', s.note), el('p', 'soft', `Lives in ${envOf(s.env).name.replace('The', 'the')} · found ${d.found} ${d.found === 1 ? 'time' : 'times'}`), row('Colours', COLORS.filter((c) => s.colors.includes(c.id)), d.colors), row('Sizes', SIZES, d.sizes), row('Mutations', MUTATIONS, d.mutations)] : []),
        );
        (this.pop.firstChild as HTMLElement).style.setProperty('--r', r.id === 'secret' ? '#7d5fd6' : r.color);
    }

    // ------------------------------------------------------------ upgrades
    private drawUpgrades(group: 'gear' | 'home'): void {
        this.body.append(el('div', 'upgrades', ...UPGRADES.filter((u) => u.group === group).map((u) => this.upgradeRow(u))));
    }
    private picFor(id: UpgradeId, level: number): HTMLElement {
        switch (id) {
            case 'treats': return treatThumb(level);
            case 'toy': return propThumb('visitors', 'v_mouse');
            case 'catnip': return propThumb('workshop-kit', 'prop_plant');
            case 'bowl': return bowlThumb();
            case 'room': return [() => propThumb('workshop-kit', 'dest_box', '#ff8fae'), () => propThumb('garden-kit', 'dest_basket', '#8ec5ff'), () => propThumb('bedtime-kit', 'dest_bed', '#9be29b'), () => propThumb('medieval-kit', 'prop_tent'), () => propThumb('medieval-kit', 'dest_cushion', '#ffd36b'), () => propThumb('bedtime-kit', 'prop_toybox'), () => propThumb('medieval-castle', 'castle_mini')][level]();
            case 'visitors': return propThumb('visitors', ['v_mouse', 'v_mouse', 'v_sheep', 'v_bat', 'v_dragon', 'v_rocket'][level]);
            case 'well': return propThumb('medieval-castle', 'scn_well');
            case 'spots': return propThumb('garden-kit', 'prop_bush');
        }
    }
    private upgradeRow(u: UpgradeDef): HTMLElement {
        const g = this.game;
        const level = g.state.levels[u.id];
        const now = u.steps[level];
        const next = g.next(u.id);
        const can = !!next && g.state.coins >= next.price;
        const pips = el('div', 'pips', ...u.steps.slice(1).map((_, i) => el('i', i < level ? 'on' : '')));
        return el('div', `upgrade ${next ? '' : 'max'}`,
            el('div', 'upPic', this.picFor(u.id, Math.min(level + 1, u.steps.length - 1))),
            el('div', 'upText', el('small', '', u.title), el('b', '', next ? next.name : now.name), el('span', 'effect', next ? u.effect(next.value) : u.effect(now.value)), next ? el('span', 'soft', `Now: ${u.effect(now.value).replace(/^[^:]*: /, '').replace(/ of coins.*| cats can.*| hiding.*/, '').replace('Cats earn the ', '')}`) : null, pips),
            next ? button(`btn buy ${can ? 'gold' : 'off'}`, () => this.hooks.sound(g.upgrade(u.id) ? 'buy' : 'deny'), money(short(next.price))) : el('div', 'maxed', icon('check')),
        );
    }

    // ------------------------------------------------------------ settings
    private drawSettings(): void {
        const sound = button('btn plain wide', () => { const m = this.hooks.toggleSound(); sound.textContent = m ? 'Sound: off' : 'Sound: on'; }, this.game.state.muted ? 'Sound: off' : 'Sound: on');
        const logo = el('img', 'logo');
        logo.src = `${import.meta.env.BASE_URL}ui/logo-on-light.png`;
        logo.alt = 'Sauce Games';
        this.body.append(
            sound,
            button('btn plain wide', () => {
                this.popup(el('h2', '', 'Start over?'), el('p', '', 'All cats, coins and upgrades are erased. This can not be undone.'), el('div', 'twoBtns', button('btn plain', () => { this.closePop(); this.close(); this.hooks.resetGame(); }, 'Erase it all'), button('btn go', () => this.closePop(), 'Keep playing')));
            }, 'Start over'),
            el('div', 'credits', el('div', 'by', 'Designed by ', el('b', '', 'Alykia')), el('p', 'soft', 'Cats, places, songs and sounds from Purrcel Post. Meows from freesound.org (CC0): Luke100000, Vrymaa, KVV_Audio. Made with three.js.'), logo),
        );
    }
}
