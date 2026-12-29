/** Hiding places: what they look like, how they stir, and what comes out before the cat does. */
import * as THREE from 'three';
import { EnvId, SpotDef, SpotKind } from '../data/environments';
import { bake, piece } from './assets';
import { pawTexture } from './shapes';

const LOOK: Record<SpotKind, { file: string; part: string; size: number; solid: number; eyes: [number, number]; bits: string[] }> = {
    box: { file: 'workshop-kit', part: 'crate', size: 0.86, solid: 0.4, eyes: [0.36, 0.42], bits: ['#d99c5f', '#f0c48f'] },
    bush: { file: 'garden-kit', part: 'prop_bush', size: 1.15, solid: 0.46, eyes: [0.42, 0.52], bits: ['#6fbf3f', '#a5db5c', '#ff9ec2'] },
    stump: { file: 'garden-kit', part: 'crate', size: 1, solid: 0.44, eyes: [0.28, 0.5], bits: ['#b0713a', '#8fce4f'] },
    basket: { file: 'garden-kit', part: 'dest_basket', size: 0.95, solid: 0.42, eyes: [0.3, 0.46], bits: ['#e0a860', '#ffffff'] },
    pumpkin: { file: 'gothic-kit', part: 'prop_pumpkin', size: 0.98, solid: 0.44, eyes: [0.62, 0.46], bits: ['#ff9a3c', '#ffcf6b'] },
    coffin: { file: 'gothic-kit', part: 'dest_coffin', size: 1.1, solid: 0.46, eyes: [0.42, 0.44], bits: ['#d8264f', '#f5e6ff'] },
    cauldron: { file: 'gothic-hall', part: 'hall_cauldron', size: 0.98, solid: 0.43, eyes: [0.72, 0.3], bits: ['#4ff0b0', '#b6ffe0'] },
    organ: { file: 'gothic-kit', part: 'prop_organ', size: 1.15, solid: 0.5, eyes: [0.6, 0.42], bits: ['#ffcf6b', '#d8264f'] },
};
const RING = new THREE.RingGeometry(0.88, 1, 40);
const PAW = new THREE.PlaneGeometry(0.2, 0.2);

export class Spot {
    readonly root = new THREE.Group();
    private body: THREE.Group;
    private eyes = new THREE.Group();
    private ring: THREE.Mesh;
    readonly solid: number;
    readonly bits: string[];
    /** 0 = still .. 1 = something is really in there. */
    stir = 0;
    /** Game time when it is ready again. */
    readyAt = 0;
    eyesOpen = 0;
    private look: (typeof LOOK)[SpotKind];
    private pop = 0;

    constructor(readonly def: SpotDef, readonly env: EnvId, readonly x: number, readonly z: number) {
        const l = (this.look = LOOK[def.kind]);
        this.solid = l.solid;
        this.bits = l.bits;
        this.body = piece(l.file, l.part, l.size, '#ff8fae');
        this.body.rotation.y = def.turn ?? 0;
        this.root.add(this.body);
        for (const s of [-1, 1]) {
            const e = new THREE.Group();
            const white = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 10), new THREE.MeshBasicMaterial({ color: '#ffe66b', toneMapped: false }));
            white.scale.set(1, 1.1, 0.5);
            const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), new THREE.MeshBasicMaterial({ color: '#2a1a2e' }));
            pupil.scale.set(0.42, 1, 0.4);
            pupil.position.z = 0.028;
            e.add(white, pupil);
            e.position.set(s * 0.12, 0, 0);
            this.eyes.add(e);
        }
        this.eyes.position.set(0.15, l.eyes[0], l.eyes[1] + 0.03);
        this.eyes.visible = false;
        // the eyes look at the camera's side of the island
        this.eyes.rotation.y = 0.3;
        this.root.add(this.eyes);
        this.ring = new THREE.Mesh(RING, new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false, toneMapped: false }));
        this.ring.rotation.x = -Math.PI / 2;
        this.ring.position.y = 0.025;
        this.ring.renderOrder = 1;
        this.root.add(this.ring);
        this.root.position.set(x, 0, z);
    }
    ready(now: number): boolean {
        return now >= this.readyAt;
    }
    update(now: number, dt: number, near: boolean, busy: boolean): void {
        const ready = this.ready(now);
        this.pop = Math.min(1, this.pop + dt * 3);
        // a ready place gives itself away with a little shuffle now and then
        const beat = (now * 0.42 + this.x * 0.37 + this.z * 0.21) % 1;
        const nudge = ready && !busy && beat < 0.2 ? Math.sin((beat / 0.2) * Math.PI) * 0.5 : 0;
        const k = Math.max(this.stir, nudge);
        const w = now * (this.stir > nudge ? 24 : 26);
        this.body.rotation.z = Math.sin(w) * 0.12 * k;
        this.body.rotation.x = Math.cos(w * 0.8) * 0.06 * k;
        this.body.position.y = Math.abs(Math.sin(w * 0.5)) * 0.09 * k;
        const rest = ready ? 1 : 0.86;
        const s = this.body.scale.x + (rest - this.body.scale.x) * Math.min(1, dt * 6);
        this.body.scale.set(s, s * (1 + Math.sin(w * 0.6) * 0.07 * k), s);
        this.root.scale.setScalar(this.pop < 1 ? Math.max(0.01, Math.sin(this.pop * 1.57) * (1 + 0.2 * Math.sin(this.pop * 3.14))) : 1);
        this.eyes.visible = this.eyesOpen > 0.02;
        const blink = (now * 0.9) % 1 > 0.93 ? 0.1 : 1;
        this.eyes.scale.set(1, Math.max(0.05, this.eyesOpen * blink), 1);
        const m = this.ring.material as THREE.MeshBasicMaterial;
        m.opacity += ((ready && !busy ? (near ? 1 : 0.5) : 0) - m.opacity) * Math.min(1, dt * 8);
        m.color.set(near ? '#ffd23f' : '#ffffff');
        this.ring.visible = m.opacity > 0.02;
        this.ring.scale.setScalar(this.look.size * 0.5 + 0.3 + Math.sin(now * 4) * (near ? 0.05 : 0.025));
    }
}

/** Paw prints that walk up to a hiding place. */
export class PawTrail {
    readonly root = new THREE.Group();
    private prints: THREE.Mesh[] = [];
    constructor() {
        for (let i = 0; i < 7; i++) {
            const m = new THREE.Mesh(PAW, new THREE.MeshBasicMaterial({ map: pawTexture(), color: '#7a4a2a', transparent: true, opacity: 0, depthWrite: false }));
            m.renderOrder = 2;
            this.prints.push(m);
            this.root.add(m);
        }
    }
    lay(x: number, z: number, dir: number, color: string): void {
        this.prints.forEach((m, i) => {
            const d = 0.62 + (6 - i) * 0.24;
            const side = (i % 2 ? 1 : -1) * 0.09;
            m.position.set(x + Math.sin(dir) * d + Math.cos(dir) * side, 0.03, z + Math.cos(dir) * d - Math.sin(dir) * side);
            m.rotation.set(-Math.PI / 2, 0, dir);
            (m.material as THREE.MeshBasicMaterial).color.set(color);
        });
    }
    /** u: 0..1 = they appear one after another; above 1 they fade. */
    show(u: number): void {
        this.prints.forEach((m, i) => {
            const on = Math.max(0, Math.min(1, u * 8 - i));
            (m.material as THREE.MeshBasicMaterial).opacity = 0.75 * on * Math.max(0, 1 - Math.max(0, u - 1) * 2);
            m.visible = on > 0 && u < 1.5;
        });
    }
}

/** A post with a padlock's look: where a closed island is bought. */
export function gate(): THREE.Group {
    const g = new THREE.Group();
    const stone = piece('gothic-kit', 'crate', 0.75);
    g.add(stone);
    for (const s of [-1, 1]) {
        const c = piece('gothic-kit', 'prop_candelabra', 0.42);
        c.position.set(s * 0.62, 0, 0);
        g.add(c);
    }
    return bake(g);
}
/** A flat ring on the ground around something you can walk into. */
export function padRing(size: number, color: string): THREE.Mesh {
    const m = new THREE.Mesh(RING, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.02;
    m.scale.setScalar(size);
    m.renderOrder = 1;
    return m;
}
