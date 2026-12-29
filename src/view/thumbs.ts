/** Little pictures of cats and props for the menus, drawn from the 3D models when first needed, a couple per frame. */
import * as THREE from 'three';
import type { Looks } from '../core/economy';
import { piece } from './assets';
import { CatActor } from './catActor';
import { foodBowl, treat } from './shapes';

const SIZE = 176;
const cats = new Map<string, string>();
const jobs: { key: string; draw: () => THREE.Object3D; cat: boolean; done?: () => void }[] = [];
const waiting = new Map<string, HTMLImageElement[]>();
let r: THREE.WebGLRenderer | null = null;
const scene = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(24, 1, 0.1, 40);

function setUp(): void {
    r = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
    r.setPixelRatio(1);
    r.setSize(SIZE, SIZE);
    r.toneMapping = THREE.NeutralToneMapping;
    const sun = new THREE.DirectionalLight('#fff2dc', 2.2);
    sun.position.set(-2, 5, 5);
    scene.add(new THREE.HemisphereLight('#fff7ee', '#d9b38c', 2.1), sun);
}

function want(key: string, draw: () => THREE.Object3D, cat: boolean, cls: string, done?: () => void): HTMLImageElement {
    const img = new Image();
    img.className = `thumb ${cls}`;
    img.alt = '';
    img.draggable = false;
    const have = cats.get(key);
    if (have) img.src = have;
    else {
        const w = waiting.get(key);
        if (w) w.push(img);
        else {
            waiting.set(key, [img]);
            jobs.push({ key, draw, cat, done });
        }
    }
    return img;
}
export function catThumb(c: Looks, cls = ''): HTMLImageElement {
    // size doesn't show in a close-up: only the body shape does
    const body = c.size === 'tiny' || c.size === 'small' ? 's' : c.size === 'normal' ? 'm' : 'l';
    let actor: CatActor;
    return want(
        `cat|${c.species}|${c.color}|${body}|${c.mutation}|${c.accessory}`,
        () => {
            actor = new CatActor({ ...c }, 1.3);
            actor.heading = 0.32;
            // several small steps: the pose eases in
            for (let i = 0; i < 24; i++) actor.update(0.4 + i * 0.03, 0.05);
            return actor.root;
        },
        true, cls, () => actor.dispose(),
    );
}
export function propThumb(file: string, part: string, tint?: string, cls = ''): HTMLImageElement {
    return want(`prop|${file}|${part}|${tint ?? ""}`, () => piece(file, part, 1, tint), false, cls);
}
export const treatThumb = (level: number): HTMLImageElement => want(`treat|${level}`, () => Object.assign(treat(level), {}), false, '');
export const bowlThumb = (): HTMLImageElement => want('bowl', () => foodBowl(0), false, '');

/** Draws up to `n` waiting pictures. Call once a frame. */
export function drawThumbs(n = 2): void {
    if (!jobs.length) return;
    if (!r) setUp();
    for (let i = 0; i < n && jobs.length; i++) {
        const j = jobs.shift()!;
        const o = j.draw();
        scene.add(o);
        o.updateMatrixWorld(true);
        const box = new THREE.Box3();
        o.traverseVisible((m) => {
            if ((m as THREE.Mesh).isMesh && !(m as THREE.Mesh & { geometry: THREE.InstancedBufferGeometry }).geometry.isInstancedBufferGeometry) box.expandByObject(m);
        });
        const mid = box.getCenter(new THREE.Vector3());
        const dim = box.getSize(new THREE.Vector3());
        const reach = Math.max(dim.y * 0.56, dim.x * 0.54, j.cat ? 0.3 : 0.1) + dim.z * 0.12;
        const d = reach / Math.tan(THREE.MathUtils.degToRad(12));
        const e = j.cat ? 0.2 : 0.42;
        const y = j.cat ? 0.12 : 0.45;
        cam.position.set(mid.x + Math.sin(y) * Math.cos(e) * d, mid.y + Math.sin(e) * d, mid.z + Math.cos(y) * Math.cos(e) * d);
        cam.lookAt(mid);
        r!.render(scene, cam);
        const url = r!.domElement.toDataURL('image/webp', 0.9);
        cats.set(j.key, url);
        for (const img of waiting.get(j.key) ?? []) img.src = url;
        waiting.delete(j.key);
        scene.remove(o);
        j.done?.();
    }
}
