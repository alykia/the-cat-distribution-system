/** What species and accessories add to the shared cat: pieces of Purrcel Post's props, worn, sat in or hung from. */
import * as THREE from 'three';
import type { CatAttrs } from './catAttrs';
import { namedRoot, model, piece } from './assets';
import { gearMesh } from './gear';
import { cloudPuff, softMat } from './shapes';

export interface Outfit {
    objects: THREE.Object3D[];
    update(time: number, inner: THREE.Object3D, body: THREE.Object3D): void;
}
type Slots = Record<string, THREE.Object3D | null>;

/** file, part, widest side on a medium cat (m), and how far down into the fur it sits. */
const HEAD: Record<string, [string, string, number, number]> = {
    tulips: ['garden-kit', 'prop_tulips', 0.36, 0.05],
    mushrooms: ['garden-kit', 'prop_mushrooms', 0.38, 0.05],
    pumpkin: ['gothic-hall', 'hall_pumpkins', 0.46, 0.06],
    candles: ['gothic-kit', 'prop_candelabra', 0.4, 0.06],
};

function horn(): THREE.Object3D {
    const g = new THREE.Group();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.26, 14), softMat('#ffd75e', 0.25, 0.2, '#b87a00'));
    cone.position.y = 0.11;
    g.add(cone);
    for (let i = 0; i < 4; i++) {
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.044 - i * 0.0095, 0.009, 6, 16), softMat('#fff2bd', 0.3));
        ring.position.y = 0.02 + i * 0.05;
        ring.rotation.set(Math.PI / 2 + 0.25, 0, 0);
        g.add(ring);
    }
    g.rotation.x = 0.35;
    return g;
}

export function dress(a: CatAttrs, att: Slots, root: THREE.Object3D, inner: THREE.Object3D, s: number): Outfit {
    const objects: THREE.Object3D[] = [];
    const look = a.look ?? {};
    const put = (o: THREE.Object3D, at: THREE.Object3D, scale = s): THREE.Object3D => {
        o.scale.multiplyScalar(scale);
        o.traverse((n) => (n.userData.gear = true));
        at.add(o);
        objects.push(o);
        return o;
    };
    const head = att.head ?? root;
    if (look.head === 'horn') put(horn(), head).position.set(0, -0.02 * s, 0.09 * s);
    else if (look.head) {
        const [file, part, size, sink] = HEAD[look.head];
        put(piece(file, part, size), head).position.y = -sink * s;
    }
    if (a.accessory === 'santaHat') {
        const hat = piece('winter-kit', 'gear_santaHat', 0.36);
        put(hat, head).position.y = -0.06 * s;
    } else if (a.accessory === 'bow') {
        // the vampire's bow tie, on its own: modelled around each size of cat
        const tie = namedRoot(model('spooky-cats')!, `vampire_${a.size}`)?.clone(true);
        if (tie) {
            tie.position.set(0, 0, 0);
            tie.traverse((n) => {
                if ((n as THREE.Mesh).isMesh) {
                    let bow = false;
                    for (let p: THREE.Object3D | null = n; p; p = p.parent) if (p.userData.part === 'bowtie' || p.name === 'bowtie') bow = true;
                    n.visible = bow;
                }
            });
            put(tie, root, 1);
        }
    } else if (a.accessory) put(gearMesh(a.accessory, a), head);

    let lift = 0;
    let ride: THREE.Object3D | null = null;
    let sway = 0;
    const vehicle = look.vehicle;
    if (vehicle === 'box') {
        ride = put(piece('workshop-kit', 'dest_box', 0.92, '#ff8fae'), inner);
        lift = 0.14;
    } else if (vehicle === 'cauldron') {
        ride = put(piece('gothic-hall', 'hall_cauldron', 0.95), inner);
        lift = 0.36;
    } else if (vehicle === 'coffin') {
        ride = put(piece('gothic-kit', 'dest_coffin', 1.12), inner);
        ride.position.z = -0.12 * s;
        lift = 0.1;
    } else if (vehicle === 'cloud') {
        ride = put(cloudPuff(0.78), inner);
        ride.position.y = 0.3 * s;
        lift = 0.42;
        sway = 1;
    } else if (vehicle === 'balloons') {
        ride = put(piece('moments', 'balloons', 0.72), head);
        ride.position.set(0, -0.04 * s, -0.08 * s);
        lift = 0.5;
        sway = 1.6;
    }
    const flies: THREE.Object3D[] = [];
    if (look.butterflies) for (let i = 0; i < 3; i++) flies.push(put(piece('garden-kit', 'butterfly', 0.2), inner));
    return {
        objects,
        update(time, box, body) {
            body.position.y = lift * s;
            if (sway) {
                box.position.y += (0.06 + Math.sin(time * 1.7) * 0.05) * s;
                box.rotation.z += Math.sin(time * 1.3) * 0.05 * sway;
            }
            flies.forEach((f, i) => {
                const u = time * (1.1 + i * 0.16) + i * 2.1;
                f.position.set(Math.cos(u) * 0.46 * s, (0.5 + 0.1 * i + Math.sin(u * 2.3) * 0.06) * s, Math.sin(u) * 0.42 * s);
                f.rotation.set(0, -u, Math.sin(time * 18 + i) * 0.35);
            });
        },
    };
}

interface Parts {
    body: THREE.Object3D | null;
    att: Slots;
    face: THREE.Object3D | null;
    earL: THREE.Object3D | null;
    earR: THREE.Object3D | null;
    pawL: THREE.Object3D | null;
    pawR: THREE.Object3D | null;
}
const longBodies = new Map<string, THREE.BufferGeometry>();

/** The long cat: the waist of the body is pulled out, and everything above it goes up. */
export function lengthen(v: Parts, stretch: number): void {
    const body = v.body as THREE.Mesh | null;
    if (!body?.isMesh) return;
    const src = body.geometry;
    const top = src.boundingBox ?? (src.computeBoundingBox(), src.boundingBox!);
    const height = top.max.y - top.min.y;
    const more = height * (stretch - 1);
    const waist = top.min.y + height * 0.3;
    let geo = longBodies.get(src.uuid);
    if (!geo) {
        geo = src.clone();
        const p = geo.attributes.position as THREE.BufferAttribute;
        for (let i = 0; i < p.count; i++) p.setY(i, p.getY(i) + more * THREE.MathUtils.smoothstep(p.getY(i), waist - height * 0.12, waist + height * 0.12));
        geo.computeBoundingSphere();
        geo.computeBoundingBox();
        longBodies.set(src.uuid, geo);
    }
    body.geometry = geo;
    const moved = new Set<THREE.Object3D>();
    for (const o of [v.face, v.earL, v.earR, v.pawL, v.pawR, v.att.head, v.att.face, v.att.neck]) {
        if (!o || moved.has(o) || o === body) continue;
        // parts hanging from another moved part go up with it
        let up = o.parent;
        while (up && !moved.has(up)) up = up.parent;
        if (!up) o.position.y += more;
        moved.add(o);
    }
}
