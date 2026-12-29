/** One pool of soft sprites for every sparkle, leaf and puff, drawn in one go; and one pool of flying coins. */
import * as THREE from 'three';
import { coin } from './shapes';

const MAX = 420;
interface P { x: number; y: number; z: number; vx: number; vy: number; vz: number; g: number; life: number; max: number; size: number; r: number; gr: number; b: number; drag: number }
export interface Burst {
    n: number;
    color: string | string[];
    /** Speed out and up (m/s). */
    out?: number;
    up?: number;
    size?: number;
    life?: number;
    gravity?: number;
    spread?: number;
}

export class Particles {
    private p: P[] = [];
    private geo = new THREE.BufferGeometry();
    private pos = new Float32Array(MAX * 3);
    private col = new Float32Array(MAX * 4);
    private siz = new Float32Array(MAX);
    private mat: THREE.ShaderMaterial;
    private c = new THREE.Color();

    constructor(scene: THREE.Scene) {
        this.geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
        this.geo.setAttribute('aCol', new THREE.BufferAttribute(this.col, 4));
        this.geo.setAttribute('aSize', new THREE.BufferAttribute(this.siz, 1));
        this.mat = new THREE.ShaderMaterial({
            transparent: true,
            depthWrite: false,
            uniforms: { px: { value: 1 } },
            vertexShader: 'attribute vec4 aCol; attribute float aSize; uniform float px; varying vec4 vC; void main() { vC = aCol; vec4 m = modelViewMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * m; gl_PointSize = aSize * px * projectionMatrix[1][1] / - m.z; }',
            // a four-pointed twinkle that melts into a dot
            fragmentShader: 'varying vec4 vC; void main() { vec2 q = abs( gl_PointCoord - 0.5 ) * 2.0; float d = pow( q.x, 0.62 ) + pow( q.y, 0.62 ); float a = smoothstep( 1.0, 0.72, d ) + smoothstep( 0.62, 0.2, length( q ) ) * 0.9; if ( a < 0.02 ) discard; gl_FragColor = vec4( vC.rgb, min( 1.0, a ) * vC.a ); \n#include <colorspace_fragment>\n }',
        });
        const points = new THREE.Points(this.geo, this.mat);
        points.frustumCulled = false;
        points.renderOrder = 10;
        points.layers.enable(1);
        scene.add(points);
    }

    burst(x: number, y: number, z: number, b: Burst): void {
        const colors = Array.isArray(b.color) ? b.color : [b.color];
        for (let i = 0; i < b.n && this.p.length < MAX; i++) {
            const a = Math.random() * Math.PI * 2;
            const o = (b.out ?? 1.4) * (0.35 + Math.random() * 0.65);
            const c = this.c.set(colors[i % colors.length]);
            const s = b.spread ?? 0.15;
            const life = (b.life ?? 0.8) * (0.6 + Math.random() * 0.6);
            this.p.push({ x: x + (Math.random() - 0.5) * s * 2, y: y + (Math.random() - 0.5) * s, z: z + (Math.random() - 0.5) * s * 2, vx: Math.cos(a) * o, vz: Math.sin(a) * o, vy: (b.up ?? 1.6) * (0.4 + Math.random() * 0.8), g: b.gravity ?? 3, life, max: life, size: (b.size ?? 0.16) * (0.6 + Math.random() * 0.8), r: c.r, gr: c.g, b: c.b, drag: 1.6 });
        }
    }

    update(dt: number, height: number): void {
        this.mat.uniforms.px.value = height;
        let n = 0;
        for (const p of this.p) {
            p.life -= dt;
            if (p.life <= 0) continue;
            const k = Math.exp(-p.drag * dt);
            p.vx *= k;
            p.vz *= k;
            p.vy = p.vy * k - p.g * dt;
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.z += p.vz * dt;
            const u = p.life / p.max;
            this.pos.set([p.x, p.y, p.z], n * 3);
            this.col.set([p.r, p.gr, p.b, Math.min(1, u * 2.5)], n * 4);
            this.siz[n] = p.size * (0.5 + 0.5 * u);
            this.p[n++] = p;
        }
        this.p.length = n;
        this.geo.setDrawRange(0, n);
        for (const k of ['position', 'aCol', 'aSize']) this.geo.attributes[k].needsUpdate = true;
    }
}

interface Flight { o: THREE.Mesh; from: THREE.Vector3; to: () => THREE.Vector3; t: number; time: number; high: number; done?: () => void }
/** Coins that hop from one place to another. */
export class Coins {
    private idle: THREE.Mesh[] = [];
    private flying: Flight[] = [];
    constructor(scene: THREE.Scene) {
        for (let i = 0; i < 36; i++) {
            const c = coin();
            c.visible = false;
            c.castShadow = i < 12;
            scene.add(c);
            this.idle.push(c);
        }
    }
    fly(from: THREE.Vector3, to: () => THREE.Vector3, time: number, high: number, delay = 0, done?: () => void): void {
        const o = this.idle.pop();
        if (!o) return void done?.();
        this.flying.push({ o, from: from.clone(), to, t: -delay, time, high, done });
    }
    update(dt: number): void {
        this.flying = this.flying.filter((f) => {
            f.t += dt;
            f.o.visible = f.t >= 0;
            if (f.t < 0) return true;
            const u = Math.min(1, f.t / f.time);
            const to = f.to();
            f.o.position.lerpVectors(f.from, to, u * u * (3 - 2 * u));
            f.o.position.y += Math.sin(u * Math.PI) * f.high;
            f.o.rotation.z += dt * 9;
            f.o.rotation.y += dt * 7;
            f.o.scale.setScalar(u > 0.85 ? 1 - (u - 0.85) * 4 : Math.min(1, u * 6));
            if (u < 1) return true;
            f.o.visible = false;
            this.idle.push(f.o);
            f.done?.();
            return false;
        });
    }
}
