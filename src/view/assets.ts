/**
 * Loads the GLB kits reused from Purrcel Post and hands out pieces of them. Every fixed prop is baked:
 * its flat material colours go into the corners, so a prop (or a whole island of them) is one to four
 * draws instead of dozens. The kits have no textures, so nothing is lost.
 */
import * as THREE from 'three';
import { GLTF, GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const loader = new GLTFLoader();
const done = new Map<string, GLTF>();
const BASE = `${import.meta.env.BASE_URL}models/`;

export const KITS = ['mochi-cat', 'spooky-cats', 'garden-kit', 'workshop-kit', 'medieval-castle', 'medieval-kit', 'moments', 'gothic-kit', 'gothic-hall', 'visitors', 'winter-kit', 'winter-decor', 'space-kit', 'robots-kit', 'bedtime-kit', 'bedtime-room'];

async function load(name: string): Promise<void> {
    for (let attempt = 0; ; attempt++) {
        try {
            const g = await loader.loadAsync(`${BASE}${name}.glb`);
            // a face that no mesh in the file wears (the vampire's: it goes on the ordinary cat)
            const spare = g.scene.children.map((o) => (o.userData as { faceMaterial?: number }).faceMaterial).find((i) => i !== undefined);
            if (spare !== undefined) g.userData.face = await g.parser.getDependency('material', spare).catch(() => null);
            done.set(name, g);
            return;
        } catch (e) {
            if (attempt >= 2) throw e;
        }
    }
}
export async function loadKits(progress: (share: number) => void): Promise<void> {
    let n = 0;
    await Promise.all(KITS.map((k) => load(k).then(() => progress(++n / KITS.length))));
}

export const model = (name: string): GLTF | null => done.get(name) ?? null;

/** Find a node by the `part` tag in its extras (or its name), under root. */
export function findPart(root: THREE.Object3D, part: string): THREE.Object3D | null {
    let hit: THREE.Object3D | null = null;
    root.traverse((o) => {
        if (!hit && ((o.userData as { part?: string }).part === part || o.name === part)) hit = o;
    });
    return hit;
}
export function namedRoot(g: GLTF, name: string): THREE.Object3D | null {
    return g.scene.children.find((o) => (o.userData as { part?: string }).part === name || o.name === name) ?? findPart(g.scene, name);
}

const baked = new Map<string, THREE.MeshStandardMaterial>();
/** One mesh per kind of surface, colours in the corners. */
export function bake(o: THREE.Object3D): THREE.Group {
    o.updateMatrixWorld(true);
    const back = o.matrixWorld.clone().invert();
    const groups = new Map<string, { mat: THREE.Material; geos: THREE.BufferGeometry[] }>();
    o.traverse((n) => {
        const mesh = n as THREE.Mesh;
        if (!mesh.isMesh || !mesh.visible) return;
        const m = mesh.material as THREE.MeshStandardMaterial;
        const plain = !m.transparent && !m.map && (m.emissiveIntensity === 0 || m.emissive.getHex() === 0);
        let g = new THREE.BufferGeometry();
        g.setAttribute('position', (mesh.geometry.attributes.position as THREE.BufferAttribute).clone());
        g.setAttribute('normal', (mesh.geometry.attributes.normal as THREE.BufferAttribute).clone());
        if (mesh.geometry.index) g.setIndex(mesh.geometry.index.clone());
        const at = back.clone().multiply(mesh.matrixWorld);
        g.applyMatrix4(at);
        g = g.index ? g : (g.setIndex([...Array(g.attributes.position.count).keys()]), g);
        // plain floats, so pieces stored in different ways can be joined
        for (const k of ['position', 'normal']) {
            const a = g.attributes[k];
            const f = new Float32Array(a.count * 3);
            for (let i = 0; i < a.count; i++) f.set([a.getX(i), a.getY(i), a.getZ(i)], i * 3);
            g.setAttribute(k, new THREE.BufferAttribute(f, 3));
        }
        let key = m.uuid;
        let mat: THREE.Material = m;
        if (plain) {
            const rough = Math.round(m.roughness * 4) / 4;
            const metal = m.metalness > 0.3 ? 0.3 : 0;
            const two = m.side === THREE.DoubleSide;
            key = `${rough}|${metal}|${two}`;
            mat = baked.get(key) ?? new THREE.MeshStandardMaterial({ vertexColors: true, roughness: Math.max(0.3, rough), metalness: metal, side: two ? THREE.DoubleSide : THREE.FrontSide });
            baked.set(key, mat as THREE.MeshStandardMaterial);
            const src = mesh.geometry.attributes.color;
            const c = new Float32Array(g.attributes.position.count * 3);
            for (let i = 0; i < c.length / 3; i++) {
                const own = m.vertexColors && src;
                c.set([m.color.r * (own ? src.getX(i) : 1), m.color.g * (own ? src.getY(i) : 1), m.color.b * (own ? src.getZ(i) : 1)], i * 3);
            }
            g.setAttribute('color', new THREE.BufferAttribute(c, 3));
        }
        const e = groups.get(key) ?? { mat, geos: [] };
        e.geos.push(g);
        groups.set(key, e);
    });
    const out = new THREE.Group();
    for (const { mat, geos } of groups.values()) {
        const mesh = new THREE.Mesh(geos.length > 1 ? mergeGeometries(geos)! : geos[0], mat);
        mesh.castShadow = mesh.receiveShadow = true;
        out.add(mesh);
    }
    return out;
}

const pieces = new Map<string, THREE.Group>();
/** A prop standing on its base, centred, its widest side `size` metres. Shares its geometry with every other copy. */
export function piece(file: string, part: string, size: number, tint?: string): THREE.Group {
    const key = `${file}/${part}|${size}|${tint ?? ''}`;
    let p = pieces.get(key);
    if (!p) {
        const g = done.get(file);
        const src = g ? namedRoot(g, part) : null;
        if (!src) throw new Error(`no ${part} in ${file}.glb`);
        const o = src.clone(true);
        if (tint)
            o.traverse((n) => {
                const m = n as THREE.Mesh;
                if (m.isMesh && (m.material as THREE.Material).name === 'tint_accent') {
                    m.material = (m.material as THREE.MeshStandardMaterial).clone();
                    (m.material as THREE.MeshStandardMaterial).color.set(tint);
                }
            });
        o.position.set(0, 0, 0);
        o.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(o);
        const dim = box.getSize(new THREE.Vector3());
        const mid = box.getCenter(new THREE.Vector3());
        const s = size / Math.max(0.05, dim.x, dim.z);
        const holder = new THREE.Group();
        o.position.set(-mid.x * s, -box.min.y * s, -mid.z * s);
        o.scale.multiplyScalar(s);
        holder.add(o);
        p = bake(holder);
        pieces.set(key, p);
    }
    return p.clone(true);
}
/** A piece at the size and place it was modelled (the courier's hat and bag fit around the cat). */
export function asModelled(file: string, part: string): THREE.Object3D {
    const o = namedRoot(done.get(file)!, part)!.clone(true);
    o.position.set(0, 0, 0);
    return o;
}
