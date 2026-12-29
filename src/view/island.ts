/** Builds a place: a floating island with grass, flowers and its scenery, all baked into a few draws. */
import * as THREE from 'three';
import { Place, Prop } from '../data/environments';
import { bake, piece } from './assets';
import { cloudPuff, shade, shadows, softMat } from './shapes';

export function propAt(p: Prop): THREE.Object3D {
    const o = piece(p.file, p.part, p.size, p.tint);
    o.position.set(p.x, 0, p.z);
    o.rotation.y = p.turn ?? 0;
    return o;
}
const seeded = (n: number) => () => ((n = (n * 16807) % 2147483647) - 1) / 2147483646;

/** Tufts and small flowers scattered on the grass, away from `keep` (hiding places, paths). */
function growth(p: Place, keep: { x: number; z: number; r: number }[]): THREE.Object3D[] {
    const rng = seeded(p.name.length * 7919 + 11);
    const night = p.id === 'manor';
    const blade = new THREE.ConeGeometry(0.035, 0.17, 4);
    const green = softMat(shade(p.top, night ? -0.12 : -0.1), 0.8);
    const petal = new THREE.SphereGeometry(0.045, 7, 5);
    const colors = night ? ['#c9a8ff', '#8fe3d0'] : ['#ffffff', '#ffd36b', '#ff9ec2'];
    const out: THREE.Object3D[] = [];
    for (let i = 0; i < 90; i++) {
        const a = rng() * Math.PI * 2;
        const r = Math.sqrt(rng()) * (p.r - 0.35);
        const x = Math.cos(a) * r;
        const z = Math.sin(a) * r;
        const kind = rng();
        if (keep.some((k) => Math.hypot(k.x - x, k.z - z) < k.r)) continue;
        if (kind < 0.62) {
            for (let j = 0; j < 3; j++) {
                const b = new THREE.Mesh(blade, green);
                b.position.set(x + (j - 1) * 0.055, 0.075, z + (j % 2) * 0.03);
                b.rotation.set(0, j, (1 - j) * 0.32);
                b.scale.y = 0.8 + rng() * 0.5;
                out.push(b);
            }
        } else {
            const m = softMat(colors[Math.floor(rng() * colors.length)], 0.6);
            for (let j = 0; j < 5; j++) {
                const f = new THREE.Mesh(petal, m);
                f.position.set(x + Math.cos(j * 1.257) * 0.055, 0.055, z + Math.sin(j * 1.257) * 0.055);
                f.scale.y = 0.45;
                out.push(f);
            }
            const mid = new THREE.Mesh(petal, softMat(night ? '#fff3c4' : '#ffb21f', 0.6));
            mid.position.set(x, 0.07, z);
            mid.scale.setScalar(0.8);
            out.push(mid);
        }
    }
    return out;
}

export function buildIsland(p: Place, keep: { x: number; z: number; r: number }[]): THREE.Group {
    const raw = new THREE.Group();
    const add = (g: THREE.BufferGeometry, color: string, y: number, rough = 0.8): THREE.Mesh => {
        const m = new THREE.Mesh(g, softMat(color, rough));
        m.position.y = y;
        raw.add(m);
        return m;
    };
    const R = p.r + 0.28;
    // the ground sits exactly at 0; the lip and the soil hang below it
    add(new THREE.CylinderGeometry(R, R - 0.05, 0.34, 56), p.top, -0.17, 0.85);
    add(new THREE.CylinderGeometry(R - 0.12, R * 0.86, 0.75, 40), p.side, -0.7, 0.9);
    const under = add(new THREE.ConeGeometry(R * 0.8, R * 0.62, 26), shade(p.side, -0.09), -1.05 - R * 0.31, 0.95);
    under.rotation.x = Math.PI;
    // a paler clearing in the middle gives the round plate some life
    for (const [x, z, r, l] of [[0.4, 0.5, p.r * 0.62, 0.035], [-1.4, -1.2, p.r * 0.34, 0.055]]) {
        const patch = new THREE.Mesh(new THREE.CircleGeometry(r, 36), softMat(shade(p.top, l), 0.9));
        patch.rotation.x = -Math.PI / 2;
        patch.position.set(x, l * 0.12, z);
        raw.add(patch);
    }
    raw.add(...growth(p, [...keep, ...p.scenery.map((s) => ({ x: s.x, z: s.z, r: s.size * 0.5 }))]));
    for (const s of p.scenery) raw.add(propAt(s));
    const g = bake(raw);
    g.position.set(p.x, 0, p.z);
    return g;
}

export interface Bridge {
    group: THREE.Group;
    planks: THREE.Object3D[];
    lane: { x1: number; z1: number; x2: number; z2: number; half: number };
}
export function buildBridge(a: Place, b: Place): Bridge {
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const d = Math.hypot(dx, dz);
    const ux = dx / d;
    const uz = dz / d;
    const from = a.r - 0.35;
    const to = d - b.r + 0.35;
    const group = new THREE.Group();
    const planks: THREE.Object3D[] = [];
    const n = Math.round((to - from) / 0.3);
    const night = b.id === 'manor';
    for (let i = 0; i < n; i++) {
        const u = (i + 0.5) / n;
        const at = from + (to - from) * u;
        const p = new THREE.Group();
        const plank = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.11, 0.24), softMat(night ? (i % 2 ? '#7a5fa0' : '#8a6db4') : i % 2 ? '#d99c5f' : '#e6ad70', 0.7));
        plank.position.y = -0.045;
        p.add(plank);
        if (i % 3 === 0) {
            for (const s of [-1, 1]) {
                const post = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.065, 0.4, 8), softMat(night ? '#5a4274' : '#b07a4e', 0.7));
                post.position.set(s * 0.7, 0.14, 0);
                const knob = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), softMat(night ? '#ffb347' : '#fff3df', 0.5, 0, night ? '#ff8a1f' : undefined));
                knob.position.set(s * 0.7, 0.38, 0);
                p.add(post, knob);
            }
        }
        shadows(p);
        const baked = bake(p);
        baked.position.set(a.x + ux * at, Math.sin(u * Math.PI) * 0.0, a.z + uz * at);
        baked.rotation.y = Math.atan2(ux, uz);
        group.add(baked);
        planks.push(baked);
    }
    return { group, planks, lane: { x1: a.x + ux * (a.r - 0.4), z1: a.z + uz * (a.r - 0.4), x2: a.x + ux * (d - b.r + 0.4), z2: a.z + uz * (d - b.r + 0.4), half: 0.58 } };
}

/** The cloud over a closed island, as in Purrcel Post. The top of what waits there sticks out. */
export function cloudCover(p: Place): { group: THREE.Group; puffs: THREE.Object3D[] } {
    const group = new THREE.Group();
    const puffs: THREE.Object3D[] = [];
    const colors = p.id === 'manor' ? ['#d9ccf7', '#c9b8f0', '#e9e0ff'] : ['#ffffff', '#f1f6ff', '#ffffff'];
    const ring = (n: number, r: number, y: number, s: number) => {
        for (let i = 0; i < n; i++) {
            const a = (i / n) * Math.PI * 2 + r;
            const o = cloudPuff(s * (0.9 + (i % 3) * 0.12), colors[i % 3]);
            o.position.set(Math.cos(a) * r, y + (i % 2) * 0.25, Math.sin(a) * r);
            o.rotation.y = i;
            o.userData = { home: o.position.clone(), size: o.scale.x };
            shadows(o, false, false);
            puffs.push(o);
            group.add(o);
        }
    };
    ring(12, p.r * 0.95, 0.15, 2.3);
    ring(9, p.r * 0.6, 0.6, 2.8);
    ring(4, p.r * 0.2, 0.8, 3);
    group.position.set(p.x, 0, p.z);
    return { group, puffs };
}

/** Clouds far below, so the islands float. */
export function lowClouds(): { group: THREE.Group; update(time: number): void } {
    const group = new THREE.Group();
    const list: { o: THREE.Object3D; x: number; z: number; v: number }[] = [];
    const mat = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.4, depthWrite: false });
    for (let i = 0; i < 9; i++) {
        const o = bake(cloudPuff(2.6 + (i % 3) * 0.9));
        o.traverse((n) => {
            if ((n as THREE.Mesh).isMesh) {
                (n as THREE.Mesh).material = mat;
                n.castShadow = n.receiveShadow = false;
            }
        });
        const e = { o, x: -22 + i * 5.2, z: -20 + ((i * 7) % 5) * 7, v: 0.12 + (i % 3) * 0.06 };
        list.push(e);
        group.add(o);
    }
    return {
        group,
        update(t) {
            for (const e of list) e.o.position.set(((((e.x + t * e.v + 25) % 50) + 50) % 50) - 25, -6, e.z);
        },
    };
}
