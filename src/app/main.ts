/** Start-up and the frame loop: joins the rules, the world, the interface and the sound. */
import '@fontsource/nunito/latin-800.css';
import '@fontsource/nunito/latin-900.css';
import '@fontsource/fredoka/latin-500.css';
import '@fontsource/fredoka/latin-700.css';
import '../ui/style.css';
import { Music } from '../audio/music';
import { Sfx } from '../audio/sfx';
import { short, wellLimit } from '../core/economy';
import { Game } from '../core/game';
import { ENVIRONMENTS, EnvId, envOf, HOME_SPOTS, placeOf } from '../data/environments';
import { UPGRADES, upgradeOf } from '../data/equipment';
import { speciesOf } from '../data/species';
import { browserStore } from '../platform/storage';
import { el, money } from '../ui/dom';
import { Action, Hud } from '../ui/hud';
import { Joystick } from '../ui/joystick';
import { Panels } from '../ui/panels';
import { RevealCard } from '../ui/reveal';
import { TimingRing } from '../ui/ring';
import { loadKits } from '../view/assets';
import { finishTime } from '../view/mutations';
import type { Spot } from '../view/spots';
import { Stage } from '../view/stage';
import { drawThumbs } from '../view/thumbs';
import { Attraction } from './attraction';
import { Decorator } from './decorator';
import { World } from './world';

const REACH = 1.45;
const app = document.getElementById('app')!;
const canvas = document.getElementById('view') as HTMLCanvasElement;
const splash = document.getElementById('splash')!;
const started = performance.now();

async function boot(): Promise<void> {
    const bar = splash.querySelector<HTMLElement>('.load i')!;
    try {
        await Promise.all([loadKits((p) => (bar.style.width = `${p * 100}%`)), document.fonts.ready]);
    } catch (e) {
        console.error(e);
        splash.querySelector('.load')!.replaceWith(el('p', 'loadFail', 'The cats could not be loaded. Check your connection and reload.'));
        return;
    }
    play();
}

function play(): void {
    const sfx = new Sfx();
    const music = new Music();
    const game = new Game(browserStore(), () => Date.now(), Math.random);
    sfx.setMuted(game.state.muted);
    music.muted = game.state.muted;
    const stage = new Stage(canvas);
    const world = new World(stage, game);
    let panels: Panels;
    const hud = new Hud(app, (id) => { sfx.tap(); panels.show(id); }, () => { sfx.tap(); panels.show('settings'); });
    const ring = new TimingRing(app);
    const card = new RevealCard(app);
    const attraction = new Attraction(world, stage, game, sfx, ring, card);
    const stick = new Joystick(canvas, app);
    const decorator = new Decorator(world, stage, game, (k) => (k === 'deny' ? sfx.deny() : k === 'turn' ? sfx.rotate() : sfx.place()));
    let time = 0;
    /** Something is being shown (an island opening): hands off until then. */
    let showUntil = 0;
    let shot: { x: number; y: number; z: number; zoom: number } | null = null;
    let guide: 'collect' | 'more' | 'upgrade' | null = null;

    panels = new Panels(app, game, {
        sound: (k) => ({ tap: () => sfx.tap(), buy: () => sfx.buy(), deny: () => sfx.deny(), claim: () => sfx.jingle(), swish: () => sfx.swish() })[k](),
        placeDecor: (id) => { panels.close(); decorator.start(id); },
        moveDecor: (p) => { panels.close(); decorator.move(p); },
        toggleSound: () => {
            const m = !game.state.muted;
            game.setMuted(m);
            sfx.setMuted(m);
            music.muted = m;
            return m;
        },
        resetGame: () => { game.reset(); location.reload(); },
        onToggle: (open) => { stick.release(); hud.quiet(open); },
    });

    const live = () => game.state.active.map((id) => game.cat(id)!);
    const unlock = () => { sfx.unlock(); music.start(); };
    for (const ev of ['pointerdown', 'keydown']) window.addEventListener(ev, unlock, { capture: true });

    // ------------------------------------------------------------ what happens when the rules say so
    game.on((e) => {
        if (e.type === 'residents' && !attraction.busy) world.residents.sync(live(), time);
        else if (e.type === 'upgraded') {
            world.furnish(true);
            const u = upgradeOf(e.id);
            hud.toast(el('b', '', u.steps[e.level].name), el('br'), u.effect(u.steps[e.level].value));
            world.player.cheer = time + 1;
        } else if (e.type === 'decor') world.syncDecor();
        else if (e.type === 'unlocked') openIsland(e.env);
        if (e.type === 'coins') hud.bumpCoins();
    });
    attraction.onDone = (f) => {
        world.residents.sync(live(), time);
        if (f.isNew) hud.cheer('dex');
        guide = game.state.finds === 1 ? 'collect' : guide;
    };
    card.onTap = () => attraction.tap();

    function openIsland(env: EnvId): void {
        const e = envOf(env);
        world.open(env, true);
        shot = { x: e.x * 0.8, y: 0, z: e.z * 0.8, zoom: 1.35 };
        showUntil = time + 3.4;
        sfx.unlockFanfare();
        stage.bump(0.1);
        setTimeout(() => hud.enter(e.name), 1400);
        setTimeout(() => sfx.revealAll(), 1500);
    }

    // ------------------------------------------------------------ the wishing well
    let collectAt = 0;
    let coinAt = 2;
    function collect(): void {
        const got = game.collect();
        if (!got) return;
        collectAt = time + 3;
        const n = Math.min(14, 4 + Math.floor(Math.log2(got + 1)));
        for (let i = 0; i < n; i++)
            world.coins.fly(world.wellTop(), () => world.playerTop(), 0.42 + Math.random() * 0.12, 0.9 + Math.random() * 0.5, i * 0.045, () => {
                sfx.coin(i);
                world.fx.burst(world.player.x, 0.7, world.player.z, { n: 2, color: '#ffd23f', up: 1.4, out: 0.8, size: 0.18 });
            });
        const at = stage.toScreen(world.player.x, 1.2, world.player.z);
        if (at) hud.float(at.x, at.y, `+${short(got)}`, 'gold');
        if (guide === 'collect') guide = 'more';
        game.saveIfNeeded();
    }

    // ------------------------------------------------------------ the big button
    function nearestSpot(): Spot | null {
        let best: Spot | null = null;
        let far = REACH;
        for (const s of world.spots) {
            const d = Math.hypot(s.x - world.player.x, s.z - world.player.z) - s.solid * 0.5;
            if (d < far && s.ready(time)) {
                far = d;
                best = s;
            }
        }
        return best;
    }
    const near = (x: number, z: number, r: number) => Math.hypot(world.player.x - x, world.player.z - z) < r;
    function action(spot: Spot | null): Action | null {
        if (spot) return { key: `spot${spot.def.id}`, icon: 'paw', label: 'Attract a cat', act: () => attraction.start(spot) };
        for (const g of world.gates) {
            if (!near(g.x, g.z, 1.5)) continue;
            const e = envOf(g.env);
            const can = game.state.coins >= e.price;
            return { key: `gate${g.env}`, icon: 'lock', label: `Open ${e.name.replace('The ', '')}`, sub: can ? `${short(e.price)} coins` : `${short(e.price - game.state.coins)} coins to go`, disabled: !can, tone: 'gold', act: () => (can ? game.unlock(g.env) : sfx.deny()) };
        }
        if (near(HOME_SPOTS.bench.x, HOME_SPOTS.bench.z, 1.5)) return { key: 'bench', icon: 'up', label: 'Upgrades', tone: 'gold', act: () => { sfx.tap(); panels.show('upgrades'); } };
        const cat = world.residents.nearest(world.player.x, world.player.z, 1.05);
        if (cat && game.state.finds > 1) return { key: 'pet', icon: 'paw', label: `Pet ${speciesOf(cat.cat.species).name}`, tone: 'plain', act: () => { world.residents.pet(cat, time); sfx.purring(1, 0.6, 0.9); sfx.mrrp(1); } };
        return null;
    }
    stick.onAction = () => {
        if (panels.open) return;
        if (attraction.busy) attraction.tap();
        else hud.press();
    };
    stick.onTap = () => attraction.busy && attraction.tap();
    canvas.addEventListener('pointerdown', () => attraction.busy && attraction.step === 'ring' && attraction.tap());
    stick.onBack = () => {
        if (panels.back()) return;
        if (decorator.active) decorator.cancel();
    };

    // ------------------------------------------------------------ what to show, and when
    const cheapest = () => Math.min(...UPGRADES.map((u) => game.next(u.id)?.price ?? Infinity));
    function dress(): void {
        const s = game.state;
        const calm = !attraction.busy && time > showUntil;
        hud.setCoins(s.coins, game.income());
        hud.showPurse(s.finds > 0);
        const canUpgrade = s.coins >= cheapest();
        const bought = UPGRADES.some((u) => s.levels[u.id] > 0);
        if (canUpgrade && s.finds >= 2) game.tip('upgrades');
        hud.showNav('upgrades', bought || game.knows('upgrades'));
        hud.showNav('dex', s.finds >= 2);
        hud.showNav('cats', s.finds >= 3);
        hud.dot('upgrades', canUpgrade, canUpgrade && !bought);
        hud.dot('dex', s.unseen.length > 0 || game.claimable().length > 0);
        hud.dot('cats', !game.bestIsIn());
        const env = game.nextEnv();
        hud.setGoal(env && s.finds >= 4 ? { text: s.coins >= env.price ? `Open ${env.name} at the gate!` : `${env.name}: ${short(s.coins)} / ${short(env.price)}`, share: s.coins / env.price } : null);

        // one pointer at a time, only while it is news
        let arrow: { x: number; y: number; z: number } | null = null;
        let words: string | null = null;
        if (calm && !panels.open && !decorator.active) {
            if (s.finds === 0) {
                const b = world.spots.find((x) => x.def.id === 'start')!;
                arrow = { x: b.x, y: 0.95, z: b.z };
                words = nearestSpot() ? null : 'Something is in that box! Drag to walk';
            } else if (guide === 'collect') {
                arrow = { x: HOME_SPOTS.well.x, y: 1.6, z: HOME_SPOTS.well.z };
                words = 'Your cat earns coins. Go get them!';
            } else if (canUpgrade && !bought && game.knows('upgrades')) {
                arrow = { x: HOME_SPOTS.bench.x, y: 1.35, z: HOME_SPOTS.bench.z };
                words = 'You can afford your first upgrade!';
            } else if (s.finds < 3) {
                const next = world.spots.filter((x) => x.ready(time)).sort((a, b) => Math.hypot(a.x - world.player.x, a.z - world.player.z) - Math.hypot(b.x - world.player.x, b.z - world.player.z))[0];
                if (next && !nearestSpot()) arrow = { x: next.x, y: 1.05, z: next.z };
                words = nearestSpot() ? null : 'More cats are hiding close by';
            } else if (env && s.coins >= env.price) {
                const g = world.gates.find((x) => x.env === env.id);
                if (g) arrow = { x: g.x, y: 1.1, z: g.z };
            }
        }
        if (decorator.active) words = 'Walk to where it should stand';
        world.arrowAt = arrow;
        hud.say(calm ? words : null);
    }
    const coinIcon = money('').innerHTML;
    const lockIcon = '<span class="lockIcon">🔒</span>';
    function labels(): void {
        const s = game.state;
        const show = !attraction.busy && !panels.open;
        const w = Math.floor(s.well);
        const full = game.wellFull();
        hud.label('well', show && s.finds > 0 && w >= 1 ? stage.toScreen(HOME_SPOTS.well.x, 1.5, HOME_SPOTS.well.z) : null, `${coinIcon}<b>${short(w)}</b>${full ? '<small>Full!</small>' : ''}`, `coinLabel ${full ? 'full' : ''}`);
        for (const e of ENVIRONMENTS) {
            const g = world.gates.find((x) => x.env === e.id);
            hud.label(`gate-${e.id}`, show && g && s.finds > 0 && !near(g.x, g.z, 1.5) ? stage.toScreen(g.x, 1.15, g.z) : null, `${lockIcon}<b>${e.name}</b><span>${coinIcon}${short(e.price)}</span>`, `gateLabel ${s.coins >= e.price ? 'can' : ''}`);
        }
        hud.label('bench', show && s.coins >= cheapest() && s.finds > 1 && !near(HOME_SPOTS.bench.x, HOME_SPOTS.bench.z, 1.5) ? stage.toScreen(HOME_SPOTS.bench.x, 1.45, HOME_SPOTS.bench.z) : null, '<b>Upgrade ready</b>', 'benchLabel');
    }

    // ------------------------------------------------------------ frame loop
    const size = () => {
        // the frame the game sits in, which is not always the window
        const r = app.getBoundingClientRect();
        stage.resize(Math.max(1, r.width), Math.max(1, r.height));
        app.classList.toggle('wide', r.width > r.height);
    };
    new ResizeObserver(size).observe(app);
    size();
    world.residents.sync(live(), 0);
    stage.mood(world.place.light, 0, true);
    stage.look({ x: world.player.x, y: 0.3, z: world.player.z - 0.6, zoom: 0.84 }, 6, true);
    hud.setCoins(game.state.coins, game.income(), true);
    let lastPlace = world.place.id;
    let slowT = 0;
    let saveT = 0;

    function frame(dt: number): void {
        time += dt;
        finishTime.value = time;
        hud.busy(attraction.busy);
        const free = !attraction.busy && !panels.open && time > showUntil;
        const m = free ? stick.read() : { x: 0, y: 0 };
        world.walk(m.x, m.y, dt);
        attraction.update(time, dt);
        decorator.update(time, dt);
        const spot = free && !decorator.active ? nearestSpot() : null;
        const act = !free ? null : decorator.active ? decorator.actions() : [action(spot)];
        hud.setAction(act?.[0] ?? null, (act?.slice(1) ?? []) as Action[]);
        if (!attraction.busy) {
            const p = world.player;
            if (time < showUntil && shot) stage.look(shot, 2.4);
            else stage.look({ x: p.x, y: 0.3, z: p.z - 0.5, zoom: 0.84 }, 5);
        }
        stage.mood((time < showUntil && shot ? placeOf(game.state.envs[game.state.envs.length - 1]) : world.place).light, dt);
        world.update(time, dt, attraction.busy, spot, canvas.height);
        if (world.place.id !== lastPlace) {
            lastPlace = world.place.id;
            hud.enter(world.place.name);
            music.play(lastPlace);
        }
        game.tick();
        if (free && time > collectAt && game.state.well >= 1 && near(HOME_SPOTS.well.x, HOME_SPOTS.well.z, 1.35)) collect();
        // visitors tip the cats you can see
        if (time > coinAt && !attraction.busy) {
            const n = world.residents.list.length;
            coinAt = time + Math.max(0.5, 2.6 - n * 0.16) * (0.7 + Math.random() * 0.6);
            const r = world.residents.earner();
            if (r && game.state.well < wellLimit(game.state)) {
                const top = world.wellTop();
                top.y = 0.75;
                const from = top.clone().set(r.actor.x, r.actor.tall + 0.1, r.actor.z);
                world.coins.fly(from, () => top, 0.8, 1.3, 0, () => world.fx.burst(top.x, 0.8, top.z, { n: 3, color: ['#ffd23f', '#9fe3ff'], up: 1.6, out: 0.6, size: 0.15 }));
            }
        }
        slowT -= dt;
        if (slowT <= 0) {
            slowT = 0.12;
            dress();
        }
        saveT += dt;
        if (saveT > 5) {
            saveT = 0;
            game.save();
        }
        labels();
        hud.update(dt);
        music.update(dt, document.hidden);
        drawThumbs(panels.open ? 3 : 1);
        stage.render(dt);
    }

    let last = performance.now();
    let manual = false;
    const loop = (t: number) => {
        requestAnimationFrame(loop);
        const dt = Math.min(0.05, (t - last) / 1000);
        last = t;
        if (!manual && dt > 0) frame(dt);
    };
    requestAnimationFrame(loop);
    const leave = () => { game.save(); };
    window.addEventListener('pagehide', leave);
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            leave();
            music.hush();
        }
        last = performance.now();
    });

    // the splash stays long enough to read the name, and no longer
    setTimeout(() => {
        splash.classList.add('gone');
        setTimeout(() => {
            splash.remove();
            (window as unknown as { __ready: boolean }).__ready = true;
        }, 450);
    }, Math.max(0, 1300 - (performance.now() - started)));

    // for tests and pictures: `?test` steps time by hand and reaches the rules (never in a normal session)
    if (new URLSearchParams(location.search).has('test')) {
        (window as unknown as { cats: unknown }).cats = {
            game, world, stage, attraction, panels, hud, stick, decorator, ring, homeSpots: HOME_SPOTS,
            envs: ENVIRONMENTS.map((e) => [e.id, e.x, e.z]),
            get bridges() { return world.lanes(); },
            step: (secs: number, dt = 1 / 30) => { manual = true; for (let i = 0; i < Math.round(secs / dt); i++) frame(dt); },
            run: () => { manual = false; },
            now: () => time,
        };
    }
}
void boot();
