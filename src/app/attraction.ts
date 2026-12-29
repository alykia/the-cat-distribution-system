/**
 * Attracting a cat, start to finish: treat, stirring, the timing ring, the climb through the rarity
 * colours, the cat, its card. Nothing here decides what is found: core/game.ts does, the moment the
 * ring is tapped, and by then the cat is already saved.
 */
import * as THREE from 'three';
import type { Sfx } from '../audio/sfx';
import type { Find, Game } from '../core/game';
import { rarityOf, RARITIES, rarityRank } from '../data/rarities';
import { speciesOf } from '../data/species';
import { ATTRACT, Timing } from '../data/tuning';
import { mutationOf, sizeOf } from '../data/variations';
import { RevealCard } from '../ui/reveal';
import { TimingRing } from '../ui/ring';
import { CatActor } from '../view/catActor';
import type { Spot } from '../view/spots';
import { LIT, Stage, YAW } from '../view/stage';
import type { World } from './world';

type Step = 'off' | 'throw' | 'lure' | 'ring' | 'climb' | 'jump' | 'show';
const CLIMB = 0.46;
const JUMP = 0.62;

export class Attraction {
    step: Step = 'off';
    private t = 0;
    private spot: Spot | null = null;
    private find: Find | null = null;
    private cat: CatActor | null = null;
    private marks = new Set<string>();
    private from = new THREE.Vector3();
    private to = { x: 0, z: 0 };
    private climbed = -1;
    private timing: Timing = 'miss';
    private laps = 0;
    private closing = false;
    onDone: (f: Find) => void = () => {};

    constructor(private world: World, private stage: Stage, private game: Game, private sfx: Sfx, private ring: TimingRing, private card: RevealCard) {}

    get busy(): boolean {
        return this.step !== 'off';
    }
    private go(step: Step): void {
        this.step = step;
        this.t = 0;
        this.marks.clear();
    }
    private once(key: string, f: () => void): void {
        if (this.marks.has(key)) return;
        this.marks.add(key);
        f();
    }

    start(spot: Spot): void {
        if (this.busy) return;
        this.spot = spot;
        const p = this.world.player;
        // the courier steps aside, so nothing stands between you and the hiding place
        const dx = p.x - spot.x;
        const dz = p.z - spot.z;
        const front = dx * Math.sin(YAW) + dz * Math.cos(YAW);
        const right = dx * Math.cos(YAW) - dz * Math.sin(YAW);
        const wide = spot.solid + 0.72;
        if (front > -0.2 && Math.abs(right) < wide) {
            const r = right > 0.15 ? wide : -wide;
            p.nudgeX = spot.x + Math.sin(YAW) * 0.35 + Math.cos(YAW) * r - p.x;
            p.nudgeZ = spot.z + Math.cos(YAW) * 0.35 - Math.sin(YAW) * r - p.z;
        }
        p.heading = Math.atan2(spot.x - p.x - p.nudgeX, spot.z - p.z - p.nudgeZ);
        p.moving = false;
        this.from.set(p.x, 0.65, p.z);
        this.closing = false;
        this.go('throw');
        this.sfx.pick();
    }

    /** A tap anywhere, the big button, or Space. */
    tap(): void {
        if (this.step === 'ring' && this.t > 0.18) this.resolve(this.ring.judge());
        else if (this.step === 'show' && this.card.canClose(this.t)) this.close();
        else if (this.step === 'climb' && this.game.state.finds > 6 && this.climbed > 0) this.t += 0.2;
    }

    private resolve(timing: Timing): void {
        const s = this.spot!;
        this.timing = timing;
        this.find = this.game.find(s.env, timing);
        this.ring.result(timing);
        if (timing === 'miss') this.sfx.mrrp(1);
        else {
            this.sfx.ding(timing === 'perfect');
            this.world.fx.burst(s.x, 0.7, s.z, { n: timing === 'perfect' ? 22 : 10, color: ['#ffd23f', '#ffffff'], up: 3, out: 2, size: 0.24 });
        }
        this.climbed = -1;
        this.go('climb');
    }

    update(now: number, dt: number): void {
        if (this.step === 'off') return;
        this.t += dt;
        const { t, world, stage } = this;
        const s = this.spot!;
        const speed = this.game.speed();
        const veil = stage.veil;
        if (veil.ring > 0) veil.ring = veil.ring + dt * 1.5 >= 1 ? 0 : veil.ring + dt * 1.5;
        const treat = world.treat;

        if (this.step === 'throw') {
            stage.look({ x: s.x, y: 0.4, z: s.z, zoom: 0.72 }, 4);
            const u = Math.min(1, t / 0.38);
            // it lands on the camera's side, where it can be seen
            const tx = s.x + Math.sin(YAW) * (s.solid + 0.32);
            const tz = s.z + Math.cos(YAW) * (s.solid + 0.32);
            treat.visible = true;
            treat.position.set(this.from.x + (tx - this.from.x) * u, 0.65 * (1 - u) + 0.1 + Math.sin(u * Math.PI) * 0.8, this.from.z + (tz - this.from.z) * u);
            treat.rotation.set(0, 0.3, u * 7);
            if (u >= 1) {
                treat.rotation.set(0, 0.5, 0);
                this.sfx.land();
                world.fx.burst(tx, 0.1, tz, { n: 6, color: '#ffffff', out: 1, up: 0.8, size: 0.16 });
                world.paws.lay(s.x, s.z, YAW + Math.PI + (s.x > world.player.x ? -0.9 : 0.9), world.place.id === 'manor' ? '#e8d9ff' : '#8a5a34');
                this.go('lure');
            }
            return;
        }
        if (this.step === 'lure') {
            // the first cat doesn't keep anyone waiting
            const total = (this.game.state.finds === 0 ? 1.1 : ATTRACT.lure) / speed;
            const u = t / total;
            world.paws.show(u * 1.5);
            s.stir = u < 0.25 ? 0 : u < 0.45 ? 0.55 : u < 0.55 ? 0.1 : 0.8;
            if (u > 0.25) this.once('rustle', () => this.rustle(s));
            if (u > 0.5) this.once('eyes', () => this.sfx.pop(0, 'blip'));
            s.eyesOpen = Math.max(0, Math.min(1, (u - 0.48) * 8));
            if (u > 0.7) this.once('meow', () => this.sfx.meow(1, 'happy'));
            if (u >= 1) {
                this.laps = 0;
                this.ring.open(this.game.state.finds);
                this.go('ring');
            }
            return;
        }
        if (this.step === 'ring') {
            s.stir = 0.35;
            const at = stage.toScreen(s.x, 0.45, s.z, 400);
            if (at) this.ring.place(at.x, at.y);
            this.laps = this.ring.update(dt);
            if (this.laps >= ATTRACT.laps) this.resolve('miss');
            return;
        }

        const f = this.find!;
        const sp = speciesOf(f.cat.species);
        const rarity = rarityOf(sp.rarity);
        const big = rarityRank(sp.rarity) >= rarityRank('rare');
        const special = big || !!f.cat.mutation;
        if (this.step === 'climb') {
            // one colour at a time, up to what it is: every step could be the last
            const step = Math.floor((t - 0.22) / CLIMB);
            s.stir = Math.min(1.5, 0.6 + Math.max(0, step) * 0.22);
            if (step > this.climbed && step <= rarity.buildUp && t > 0.22) {
                this.climbed = step;
                const r = RARITIES[step];
                world.glow.position.set(s.x, 1, s.z);
                world.glow.color.set(r.color);
                world.glow.intensity = 5 + step * 5;
                veil.color = r.id === 'secret' ? '#8a5cff' : r.color;
                if (step >= 2) veil.ring = 0.01;
                world.fx.burst(s.x, 0.6, s.z, { n: 8 + step * 7, color: [r.id === 'secret' ? '#8a5cff' : r.color, '#ffffff', ...s.bits], up: 2.4 + step * 0.4, out: 1.4 + step * 0.3, size: 0.2 + step * 0.02 });
                if (step > 0) {
                    this.ring.shout(`${r.name}!`, r.id === 'secret' ? '#c9a8ff' : r.color, step);
                    this.sfx.revealPop(step * 2);
                    stage.bump(0.03 + step * 0.025);
                } else this.rustle(s);
            }
            const at = stage.toScreen(s.x, 0.45, s.z, 400);
            if (at) this.ring.place(at.x, at.y);
            veil.x = s.x;
            veil.y = 0.5;
            veil.z = s.z;
            const dark = this.climbed >= 2 ? 0.55 + this.climbed * 0.06 : 0;
            veil.dark += (dark - veil.dark) * Math.min(1, dt * 8);
            veil.rays += ((this.climbed >= 2 ? 0.7 : 0) - veil.rays) * Math.min(1, dt * 6);
            s.root.traverse((o) => (this.climbed >= 2 ? o.layers.enable(LIT) : o.layers.disable(LIT)));
            stage.look({ x: s.x, y: 0.45, z: s.z, zoom: 0.66 - Math.max(0, this.climbed) * 0.03 }, 4);
            if (step > rarity.buildUp || (rarity.buildUp === 0 && t > 0.45)) this.release(s, f, now);
            return;
        }
        const cat = this.cat!;
        if (this.step === 'jump') {
            const u = Math.min(1, t / JUMP);
            cat.x = s.x + (this.to.x - s.x) * u;
            cat.z = s.z + (this.to.z - s.z) * u;
            cat.y = Math.sin(u * Math.PI) * 1.15;
            cat.alpha = Math.min(1, u * 4);
            cat.heading = 0.3 + (1 - u) * 6.28;
            cat.update(now, dt, { mood: 'surprised', air: u < 0.9 });
            if (u >= 1) {
                cat.y = 0;
                cat.do('happy', now);
                this.land(f, special, rarity.color);
                this.go('show');
            }
        } else {
            if (cat.act === 'happy' && t > 1.1) cat.do('idle', now);
            cat.heading = 0.3 + Math.sin(t * 0.9) * 0.35;
            cat.update(now, dt, t > 1.1 && Math.sin(t * 1.7) > 0.86 ? { mood: 'happy' } : {});
            const g = cat.glitter;
            if (g && Math.random() < dt * 9) world.fx.burst(cat.x, cat.tall * 0.5, cat.z, { n: 1, color: [g, '#ffffff'], up: 0.7, out: 0.5, size: 0.2, gravity: 0, life: 1.1, spread: 0.4 });
            if (!this.closing && this.card.done(t)) this.close();
        }
        const dark = this.closing ? 0 : big ? 0.86 : special ? 0.62 : 0;
        veil.dark += (dark - veil.dark) * Math.min(1, dt * 7);
        veil.rays += ((this.closing ? 0 : special ? 1 : 0) - veil.rays) * Math.min(1, dt * 7);
        veil.x = cat.x;
        veil.y = cat.tall * 0.5;
        veil.z = cat.z;
        world.glow.position.set(cat.x + 0.5, 1.7, cat.z + 1);
        world.glow.intensity += ((this.closing ? 0 : 3) - world.glow.intensity) * Math.min(1, dt * 5);
        world.paws.show(1 + t * 2);
        s.stir *= Math.exp(-dt * 9);
        s.eyesOpen = 0;
        if (this.closing && veil.dark < 0.02) this.finish(f, now);
    }

    private rustle(s: Spot): void {
        if (s.def.kind === 'box') this.sfx.home('box');
        else if (s.def.kind === 'coffin' || s.def.kind === 'organ') this.sfx.home('coffin');
        else this.sfx.fluff();
        this.world.fx.burst(s.x, 0.5, s.z, { n: 7, color: s.bits, up: 2, out: 1.3, size: 0.18 });
    }

    /** Out it comes. */
    private release(s: Spot, f: Find, now: number): void {
        const { world } = this;
        this.ring.close();
        const cat = (this.cat = new CatActor(f.cat, f.cat.id * 2.3 + 0.7));
        const d = s.solid + 0.75 + (cat.scale > 1.2 ? 0.25 : 0);
        this.to = { x: s.x + Math.sin(YAW) * d, z: s.z + Math.cos(YAW) * d };
        // the courier makes room
        const p = world.player;
        const ax = p.x - this.to.x;
        const az = p.z - this.to.z;
        const clear = 1.05 * Math.max(1, cat.scale);
        if (Math.hypot(ax, az) < clear) {
            const side = ax * Math.cos(YAW) - az * Math.sin(YAW) >= 0 ? 1 : -1;
            p.nudgeX = this.to.x + Math.cos(YAW) * clear * side - p.x;
            p.nudgeZ = this.to.z - Math.sin(YAW) * clear * side - p.z;
        }
        world.stage.scene.add(cat.root);
        cat.x = s.x;
        cat.z = s.z;
        cat.alpha = 0.01;
        cat.update(now, 0.016);
        cat.root.traverse((o) => o.layers.enable(LIT));
        s.root.traverse((o) => o.layers.disable(LIT));
        world.treat.visible = false;
        s.stir = 0.4;
        s.readyAt = now + ATTRACT.rest / this.game.speed();
        world.fx.burst(s.x, 0.6, s.z, { n: 20, color: [...s.bits, '#ffffff'], up: 3.2, out: 2.2, size: 0.22 });
        this.sfx.bop();
        const long = cat.tall > 1.1;
        world.stage.look({ x: this.to.x, y: cat.tall * 0.5, z: this.to.z, zoom: Math.max(0.23, Math.min(0.56, 0.13 + cat.tall * 0.2)), elev: long ? 0.32 : 0.42, lift: 0.165 }, 5);
        this.go('jump');
    }

    private land(f: Find, special: boolean, color: string): void {
        const { world, sfx } = this;
        const cat = this.cat!;
        const sp = speciesOf(f.cat.species);
        const rank = rarityRank(sp.rarity);
        const size = sizeOf(f.cat.size).body === 'small' ? 0 : sizeOf(f.cat.size).body === 'medium' ? 1 : 2;
        world.stage.bump(0.02 + rank * 0.03 + (size === 2 ? 0.05 : 0));
        if (special) world.stage.veil.ring = 0.01;
        const extra = f.cat.mutation ? mutationOf(f.cat.mutation).color : color;
        world.stage.veil.color = sp.rarity === 'secret' ? '#8a5cff' : rank >= 2 ? color : extra;
        world.fx.burst(cat.x, 0.4, cat.z, { n: 14 + rank * 14, color: [color, extra, '#ffffff', '#ffd23f'], up: 3 + rank * 0.4, out: 2 + rank * 0.3, size: 0.22 + rank * 0.015, life: 1 + rank * 0.1 });
        if (rank >= 4) sfx.unlockFanfare();
        else if (rank >= 2) sfx.revealAll();
        else if (f.cat.mutation) sfx.gear('crown');
        else sfx.boop();
        sfx.form(sp.look.form ?? (f.cat.mutation === 'mechanical' ? 'robot' : undefined));
        setTimeout(() => sfx.meow(size, 'happy'), 260);
        this.card.show(f, this.timing);
    }

    private close(): void {
        if (this.closing) return;
        this.closing = true;
        this.card.hide();
        this.sfx.tap();
        // the player gets the reins back straight away
        if (this.world.stage.veil.dark < 0.02) this.world.stage.veil.dark = 0.021;
    }
    private finish(f: Find, now: number): void {
        const cat = this.cat!;
        this.stage.veil.dark = this.stage.veil.rays = 0;
        this.world.glow.intensity = 0;
        cat.root.traverse((o) => o.layers.disable(LIT));
        cat.do('idle', now);
        this.world.residents.follow(f.cat, cat, f.settled, now);
        this.spot!.stir = 0;
        this.cat = null;
        this.find = null;
        this.world.paws.show(9);
        this.go('off');
        this.onDone(f);
    }
}
