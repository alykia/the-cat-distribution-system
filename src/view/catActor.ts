/** A cat in the world: where it is, what it is doing, and small acts (nap, stretch, hop, look around). */
import * as THREE from 'three';
import type { Looks } from '../core/economy';
import { mutationOf } from '../data/variations';
import { attrsOf, CatAttrs, Mood } from './catAttrs';
import { CatPose, CatRig } from './catRig';
import { GEAR_SCALE } from './catRig';

export type Act = 'idle' | 'walk' | 'nap' | 'stretch' | 'hop' | 'happy';

export class CatActor {
    readonly rig = new CatRig();
    x = 0;
    y = 0;
    z = 0;
    heading = 0;
    act: Act = 'idle';
    /** When the act began (s). */
    since = 0;
    alpha = 1;
    readonly scale: number;
    /** Height of the top of the cat (m), for labels and hearts. */
    readonly tall: number;
    readonly attrs: CatAttrs;
    private pace = 0;
    readonly seed: number;

    constructor(readonly looks: Looks, seed: number) {
        const a = attrsOf(looks);
        this.attrs = a.attrs;
        this.scale = a.scale;
        this.seed = seed;
        this.tall = 0.62 * GEAR_SCALE[a.attrs.size] * a.scale + (a.attrs.look?.vehicle ? 0.35 : 0) + (a.attrs.look?.stretch ? 0.75 : 0) + (a.attrs.look?.head ? 0.2 : 0);
    }
    get root(): THREE.Object3D {
        return this.rig.root;
    }
    do(act: Act, now: number): void {
        if (this.act === act) return;
        this.act = act;
        this.since = now;
    }
    /** Moves towards a place; true when there. */
    go(x: number, z: number, speed: number, dt: number, near = 0.06): boolean {
        const dx = x - this.x;
        const dz = z - this.z;
        const d = Math.hypot(dx, dz);
        if (d <= near) return true;
        const s = Math.min(d, speed * dt);
        this.x += (dx / d) * s;
        this.z += (dz / d) * s;
        this.heading = Math.atan2(dx, dz);
        this.pace += s;
        return false;
    }
    update(now: number, dt: number, over: Partial<CatPose> = {}): void {
        const t = now - this.since;
        let mood: Mood | null = null;
        let squash = 0;
        let hop = 0;
        let walk = 0;
        let bob = 0;
        let air = false;
        if (this.act === 'walk') {
            walk = 0.01 + (this.pace / (0.3 * this.scale)) * Math.PI;
            bob = Math.abs(Math.sin(walk));
        } else if (this.act === 'stretch') {
            // down in front, then up on the toes
            squash = t < 0.7 ? Math.sin((t / 0.7) * Math.PI) * 0.26 : Math.sin(Math.min(1, (t - 0.7) / 0.6) * Math.PI) * -0.16;
            mood = t > 0.7 && t < 1.6 ? 'happy' : null;
        } else if (this.act === 'hop' || this.act === 'happy') {
            const u = (t % 0.55) / 0.55;
            if (this.act === 'happy' || t < 0.55) {
                hop = Math.sin(u * Math.PI) * 0.3 * this.scale;
                squash = u < 0.12 || u > 0.92 ? 0.17 : -0.05;
                air = u > 0.2 && u < 0.7;
            }
            mood = 'happy';
        }
        const nap = this.act === 'nap';
        if (nap) squash = 0.12 + Math.sin(now * 1.5 + this.seed) * 0.03;
        this.rig.update({ key: '', X: this.x, Y: this.y + hop, Z: this.z, heading: this.heading, attrs: this.attrs, bob, walk, mood, squash, rot: 0, alpha: this.alpha, seed: this.seed, scale: this.scale, belly: 0, air, breathe: true, sleepy: nap, ...over }, now, dt);
    }
    /** Colour of the sparkle this cat gives off, if any. */
    get glitter(): string | null {
        return this.looks.mutation && this.looks.mutation !== 'shadow' ? mutationOf(this.looks.mutation).color : this.looks.mutation ? '#8a5cff' : null;
    }
    dispose(): void {
        this.rig.root.parent?.remove(this.rig.root);
        this.rig.dispose();
    }
}
