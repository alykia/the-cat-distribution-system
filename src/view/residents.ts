/**
 * The sanctuary's cats going about their day, the cats trotting home behind the player, and visitors.
 * Cats out of the picture are not animated at all, and far ones are animated every other frame.
 */
import * as THREE from 'three';
import { catIncome } from '../core/economy';
import type { Cat } from '../core/types';
import { Ground } from '../core/walk';
import { HOME, HOME_SPOTS } from '../data/environments';
import { piece } from './assets';
import { CatActor } from './catActor';
import type { Particles } from './particles';
import type { Stage } from './stage';

interface Resident {
    cat: Cat;
    actor: CatActor;
    until: number;
    tx: number;
    tz: number;
    goal: 'roam' | 'sleep' | 'eat';
    house: number;
    /** Popping in: 0..1. */
    arrive: number;
    glitterAt: number;
}
interface Follower {
    cat: Cat;
    actor: CatActor;
    since: number;
    /** Goes to the sanctuary; otherwise it waves and is off to the collection. */
    settles: boolean;
    leaving: number;
}
interface Visitor { o: THREE.Object3D; turn: number; fly: number; a: number; speed: number; r: number; hop: boolean }

const VISITORS: { part: string; size: number; turn: number; fly: number; speed: number; hop: boolean; n: number }[] = [
    { part: 'v_mouse', size: 0.42, turn: 0, fly: 0, speed: 0.22, hop: false, n: 1 },
    { part: 'v_sheep', size: 0.62, turn: 0, fly: 0, speed: 0.11, hop: true, n: 1 },
    { part: 'v_bat', size: 0.5, turn: Math.PI / 2, fly: 1.3, speed: 0.3, hop: false, n: 2 },
    { part: 'v_dragon', size: 0.8, turn: 0, fly: 1.15, speed: 0.2, hop: false, n: 1 },
    { part: 'v_rocket', size: 0.95, turn: 0, fly: 1.9, speed: 0.26, hop: false, n: 1 },
];
const near = (ax: number, az: number, bx: number, bz: number) => Math.hypot(ax - bx, az - bz);

export class Residents {
    list: Resident[] = [];
    followers: Follower[] = [];
    private visitors: Visitor[] = [];
    private visitorLevel = -1;
    private frame = 0;
    private trail: { x: number; z: number }[] = [];
    houses = 1;

    constructor(private scene: THREE.Scene, private ground: Ground, private stage: Stage, private fx: Particles, private poof: (x: number, y: number, z: number) => void) {}

    /** Matches the sanctuary to the list of cats living there. */
    sync(cats: Cat[], now: number): void {
        const ids = new Set(cats.map((c) => c.id));
        this.list = this.list.filter((r) => {
            if (ids.has(r.cat.id)) return true;
            if (r.actor.root.visible) this.poof(r.actor.x, 0.3, r.actor.z);
            r.actor.dispose();
            return false;
        });
        for (const f of this.followers) if (f.settles && !ids.has(f.cat.id)) f.settles = false;
        for (const c of cats) {
            if (this.list.some((r) => r.cat.id === c.id) || this.followers.some((f) => f.cat.id === c.id && f.settles)) continue;
            const p = this.free(c.id * 1.7);
            const actor = new CatActor(c, c.id * 2.3 + 0.7);
            actor.x = p.x;
            actor.z = p.z;
            actor.heading = 0.3;
            this.scene.add(actor.root);
            this.settle(c, actor, now, 0);
        }
    }
    private settle(cat: Cat, actor: CatActor, now: number, arrive: number): void {
        actor.rig.small = true;
        actor.do('idle', now);
        this.list.push({ cat, actor, until: now + 1 + Math.random() * 3, tx: actor.x, tz: actor.z, goal: 'roam', house: -1, arrive, glitterAt: 0 });
    }

    /** An open spot on the sanctuary's grass. */
    private free(seed: number): { x: number; z: number } {
        for (let k = 0; k < 30; k++) {
            const a = seed * 7.13 + k * 2.399;
            const r = (HOME.r - 0.7) * Math.sqrt(((seed * 0.37 + k * 0.618) % 1) * 0.92 + 0.04);
            const x = Math.cos(a) * r;
            const z = Math.sin(a) * r;
            if (this.ground.solids.every((s) => near(s.x, s.z, x, z) > s.r + 0.35)) return { x, z };
        }
        return { x: 0, z: 0.6 };
    }

    /** A new cat walks along behind the player. */
    follow(cat: Cat, actor: CatActor, settles: boolean, now: number): void {
        actor.rig.small = true;
        this.followers.push({ cat, actor, since: now, settles, leaving: -1 });
        if (this.followers.filter((f) => f.leaving < 0).length > 3) this.send(this.followers.find((f) => f.leaving < 0)!);
    }
    private send(f: Follower): void {
        f.leaving = 0;
    }

    visit(level: number): void {
        if (level === this.visitorLevel) return;
        this.visitorLevel = level;
        for (const v of this.visitors) this.scene.remove(v.o);
        this.visitors = [];
        VISITORS.slice(0, level).forEach((d, i) => {
            for (let k = 0; k < d.n; k++) {
                const o = piece('visitors', d.part, d.size);
                this.scene.add(o);
                this.visitors.push({ o, turn: d.turn, fly: d.fly, a: i * 1.9 + k * 0.5, speed: d.speed, r: 3 - i * 0.28 - k * 0.3, hop: d.hop });
            }
        });
    }

    /** The cat nearest a point, within reach. */
    nearest(x: number, z: number, reach: number): Resident | null {
        let best: Resident | null = null;
        for (const r of this.list) {
            const d = near(r.actor.x, r.actor.z, x, z);
            if (d < reach && r.arrive >= 1) {
                reach = d;
                best = r;
            }
        }
        return best;
    }
    pet(r: Resident, now: number): void {
        r.actor.do('idle', now);
        r.actor.do('happy', now);
        r.until = now + 1.1;
        r.house = -1;
        r.actor.y = 0;
        this.fx.burst(r.actor.x, r.actor.tall + 0.15, r.actor.z, { n: 9, color: ['#ff7f9f', '#ffb3c8'], up: 1.6, out: 0.7, size: 0.2, gravity: 0.6, life: 1 });
    }
    /** A cat that is on screen, to toss a coin. */
    earner(): Resident | null {
        const all = this.list.filter((r) => r.actor.root.visible && r.arrive >= 1);
        if (!all.length) return null;
        // the best earners pay most often
        let at = Math.random() * all.reduce((n, r) => n + Math.sqrt(catIncome(r.cat)), 0);
        return all.find((r) => (at -= Math.sqrt(catIncome(r.cat))) <= 0) ?? all[0];
    }

    update(now: number, dt: number, player: { x: number; z: number; moving: boolean }, busy: boolean): void {
        this.frame++;
        this.trailOf(player);
        for (const f of [...this.followers]) this.moveFollower(f, now, dt, player, busy);
        for (const [i, r] of this.list.entries()) this.live(r, i, now, dt, player);
        for (const v of this.visitors) {
            v.a += v.speed * dt;
            const x = Math.cos(v.a) * v.r;
            const z = Math.sin(v.a) * v.r * 0.95;
            const y = v.fly ? v.fly + Math.sin(now * 2 + v.a * 3) * 0.12 : v.hop ? Math.abs(Math.sin(now * 4)) * 0.12 : 0;
            v.o.position.set(x, y, z);
            // the models face +x
            v.o.rotation.set(0, -v.a - Math.PI / 2 + v.turn, v.fly ? 0 : Math.sin(now * 11) * 0.06);
        }
    }

    private trailOf(p: { x: number; z: number }): void {
        const last = this.trail[0];
        if (!last || near(last.x, last.z, p.x, p.z) > 0.12) {
            this.trail.unshift({ x: p.x, z: p.z });
            if (this.trail.length > 60) this.trail.pop();
        }
    }

    private moveFollower(f: Follower, now: number, dt: number, player: { x: number; z: number }, busy: boolean): void {
        const a = f.actor;
        const order = this.followers.filter((g) => g.leaving < 0).indexOf(f);
        if (f.leaving >= 0) {
            // a happy hop, and gone in a puff
            f.leaving += dt;
            a.do('happy', now);
            a.alpha = Math.max(0.001, 1 - Math.max(0, f.leaving - 0.5) * 5);
            a.update(now, dt);
            if (f.leaving < 0.7) return;
            this.poof(a.x, 0.35, a.z);
            this.followers = this.followers.filter((g) => g !== f);
            if (!f.settles) return void a.dispose();
            const p = this.free(f.cat.id * 1.7);
            a.x = p.x;
            a.z = p.z;
            a.alpha = 1;
            this.settle(f.cat, a, now, 0);
            return;
        }
        const home = near(a.x, a.z, HOME.x, HOME.z) < HOME.r - 0.5;
        if (f.settles && home && now - f.since > 1.6) {
            this.followers = this.followers.filter((g) => g !== f);
            this.settle(f.cat, a, now, 1);
            a.do('hop', now);
            return;
        }
        if (!busy && now - f.since > (f.settles ? 30 : 5)) return this.send(f);
        const to = this.trail[Math.min(this.trail.length - 1, 5 + order * 5)] ?? player;
        const far = near(a.x, a.z, to.x, to.z);
        if (far > 0.25 && now - f.since > 0.2) {
            a.do('walk', now);
            a.go(to.x, to.z, Math.min(5.5, 1.6 + far * 2.6), dt);
        } else {
            a.do('idle', now);
            a.heading = 0.3;
        }
        a.update(now, dt);
    }

    private live(r: Resident, i: number, now: number, dt: number, player: { x: number; z: number }): void {
        const a = r.actor;
        const seen = this.stage.toScreen(a.x, 0.4, a.z, 90) !== null;
        a.root.visible = seen;
        r.arrive = Math.min(1, r.arrive + dt * 2.4);
        a.alpha = r.arrive < 1 ? Math.max(0.001, Math.sin(r.arrive * 1.57) * (1 + 0.25 * Math.sin(r.arrive * 3.14))) : 1;
        if (a.act === 'walk') {
            if (a.go(r.tx, r.tz, (0.55 + (r.cat.id % 5) * 0.06) * (0.7 + a.scale * 0.3), dt)) {
                if (r.goal === 'sleep') {
                    const h = HOME_SPOTS.houses[r.house];
                    if (h && !this.list.some((o) => o !== r && o.house === r.house && o.actor.act === 'nap')) {
                        a.x = h.x;
                        a.z = h.z;
                        a.y = h.seat;
                    } else r.house = -1;
                    a.heading = 0.3;
                    a.do('nap', now);
                    r.until = now + 9 + Math.random() * 9;
                } else if (r.goal === 'eat') {
                    a.heading = Math.atan2(HOME_SPOTS.bowl.x - a.x, HOME_SPOTS.bowl.z - a.z);
                    a.do('idle', now);
                    r.until = now + 2.5 + Math.random() * 2;
                } else {
                    a.do('idle', now);
                    r.until = now + 1.5 + Math.random() * 3.5;
                }
            } else {
                // around things, not through them
                const p = this.ground.step(a.x, a.z, 0, 0, 0.2);
                if (near(p.x, p.z, a.x, a.z) > 0.002) {
                    a.x = p.x + (Math.random() - 0.5) * 0.01;
                    a.z = p.z + (Math.random() - 0.5) * 0.01;
                }
                if (now > r.until) a.do('idle', now);
            }
        } else if (now > r.until) this.decide(r, now);
        else if (a.act === 'idle' && r.goal !== 'eat') {
            // looks up when the courier comes by, otherwise glances about
            const close = near(player.x, player.z, a.x, a.z) < 1.8;
            a.heading = close ? Math.atan2(player.x - a.x, player.z - a.z) : 0.3 + Math.sin(now * 0.5 + a.seed) * 0.6;
        }
        if (!seen || (this.list.length > 8 && (this.frame + i) % 2)) return;
        a.update(now, this.list.length > 8 ? dt * 2 : dt);
        const g = a.glitter;
        if (g && now > r.glitterAt) {
            r.glitterAt = now + 0.5 + Math.random() * 0.7;
            this.fx.burst(a.x, a.y + a.tall * 0.6, a.z, { n: 1, color: g, up: 0.5, out: 0.25, size: 0.17, gravity: 0, life: 1.1, spread: 0.25 });
        }
    }

    private decide(r: Resident, now: number): void {
        const a = r.actor;
        const wasIn = r.house >= 0;
        if (wasIn) {
            // hop out in front of the bed
            const h = HOME_SPOTS.houses[r.house];
            a.x = h.x + Math.sin(h.turn) * (h.r + 0.35);
            a.z = h.z + Math.cos(h.turn) * (h.r + 0.35);
            const k = Math.hypot(a.x, a.z);
            if (k > HOME.r - 0.4) {
                a.x *= (HOME.r - 0.4) / k - 0.12;
                a.z *= (HOME.r - 0.4) / k - 0.12;
            }
            a.y = 0;
            r.house = -1;
        }
        const roll = Math.random();
        r.goal = 'roam';
        if (a.act === 'nap' || roll < 0.14) {
            a.do('stretch', now);
            r.until = now + 1.7;
            return;
        }
        if (roll < 0.24) {
            a.do('idle', now);
            a.do('hop', now);
            r.until = now + 0.6;
            return;
        }
        const beds = HOME_SPOTS.houses.slice(0, this.houses).map((h, i) => ({ h, i })).filter((b) => b.h.seat >= 0 && !this.list.some((o) => o.house === b.i));
        const vehicle = !!a.attrs.look?.vehicle || !!a.attrs.look?.stretch;
        if (roll < 0.42 && beds.length && !vehicle && a.scale < 1.2) {
            const b = beds[Math.floor(Math.random() * beds.length)];
            r.goal = 'sleep';
            r.house = b.i;
            const k = b.h.r + 0.3;
            r.tx = b.h.x + Math.sin(b.h.turn) * k;
            r.tz = b.h.z + Math.cos(b.h.turn) * k;
            const out = Math.hypot(r.tx, r.tz);
            if (out > HOME.r - 0.3) {
                r.tx = b.h.x * 0.86;
                r.tz = b.h.z * 0.86;
            }
        } else if (roll < 0.5) {
            a.do('nap', now);
            r.until = now + 7 + Math.random() * 6;
            return;
        } else if (roll < 0.64) {
            r.goal = 'eat';
            const t = Math.random() * 6.28;
            r.tx = HOME_SPOTS.bowl.x + Math.cos(t) * 0.75;
            r.tz = HOME_SPOTS.bowl.z + Math.sin(t) * 0.75;
        } else {
            const p = this.free(r.cat.id + now);
            r.tx = p.x;
            r.tz = p.z;
        }
        a.do('walk', now);
        r.until = now + 12;
    }
}
