/** Renderer, light, sky and the camera that follows the player. */
import * as THREE from 'three';
import type { Light } from '../data/environments';
import { skyDome } from './shapes';

/** A layer for whatever stays lit when the rest of the world goes dark. */
export const LIT = 1;
const VEIL = `
uniform vec3 color; uniform vec2 mid; uniform float aspect; uniform float dark; uniform float rays; uniform float t; uniform float ring;
varying vec2 v;
void main() {
    vec2 q = ( v - mid ) * vec2( aspect, 1.0 );
    float d = length( q );
    float a = atan( q.y, q.x );
    float beam = smoothstep( 0.1, 0.9, sin( a * 9.0 + t * 0.5 ) * 0.5 + 0.5 ) * 0.65 + smoothstep( 0.35, 1.0, sin( a * 5.0 - t * 0.3 ) * 0.5 + 0.5 ) * 0.45;
    float glow = exp( - d * 3.6 );
    float halo = exp( - pow( ( d - 0.36 ) * 13.0, 2.0 ) ) * 0.35;
    float wave = ring > 0.0 ? exp( - pow( ( d - ring * 2.2 ) * 9.0, 2.0 ) ) * ( 1.0 - ring ) : 0.0;
    vec3 night = mix( vec3( 0.045, 0.03, 0.085 ), color * 0.16, 0.55 );
    vec3 c = night + color * rays * ( beam * exp( - d * 2.0 ) * 0.8 + glow * 0.8 + halo ) + vec3( 1.0 ) * ( wave * 0.8 + rays * exp( - d * 5.0 ) * 0.4 );
    gl_FragColor = vec4( c, clamp( dark + ( rays * glow + wave ) * step( 0.01, dark + ring ) * 0.6, 0.0, 1.0 ) );
    #include <colorspace_fragment>
}`;

/** The camera's turn around the player: a little to the side, so everything shows two faces. */
export const YAW = 0.3;
const FOV = 30;
const ELEV = THREE.MathUtils.degToRad(43);

export interface Shot {
    x: number;
    y: number;
    z: number;
    /** 1 = the usual distance; smaller is closer. */
    zoom: number;
    elev?: number;
    /** Moves the subject up the screen (share of the height), to leave room for a card. */
    lift?: number;
}

export class Stage {
    readonly scene = new THREE.Scene();
    readonly camera = new THREE.PerspectiveCamera(FOV, 1, 1, 90);
    readonly renderer: THREE.WebGLRenderer;
    readonly hemi = new THREE.HemisphereLight('#fff', '#888', 1.9);
    readonly sun = new THREE.DirectionalLight('#fff', 2.2);
    private sky = skyDome();
    private at: Required<Shot> = { x: 0, y: 0, z: 0, zoom: 1, elev: ELEV, lift: 0 };
    private shot: Shot = { x: 0, y: 0, z: 0, zoom: 1 };
    private speed = 6;
    private light: Light | null = null;
    private c = new THREE.Color();
    private shake = 0;
    /** Milliseconds a frame takes, smoothed; the picture gets coarser when a phone can't keep up. */
    private slow = 16;
    /** The dark behind a reveal: how dark, how strong the rays, which colour, where from. */
    readonly veil = { dark: 0, rays: 0, color: '#ffffff', ring: 0, x: 0, y: 0, z: 0 };
    private veilScene = new THREE.Scene();
    private veilU = { color: { value: new THREE.Color() }, mid: { value: new THREE.Vector2() }, aspect: { value: 1 }, dark: { value: 0 }, rays: { value: 0 }, t: { value: 0 }, ring: { value: 0 } };
    private w = 1;
    private h = 1;

    constructor(canvas: HTMLCanvasElement) {
        this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
        this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
        this.renderer.toneMapping = THREE.NeutralToneMapping;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFShadowMap;
        this.sun.castShadow = true;
        this.sun.shadow.mapSize.set(1024, 1024);
        const s = this.sun.shadow.camera;
        s.left = s.bottom = -8;
        s.right = s.top = 8;
        s.near = 1;
        s.far = 40;
        this.sun.shadow.bias = -0.0008;
        this.sun.shadow.normalBias = 0.025;
        this.renderer.autoClear = false;
        this.renderer.info.autoReset = false;
        for (const l of [this.hemi, this.sun]) l.layers.enable(LIT);
        const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ transparent: true, depthTest: false, depthWrite: false, uniforms: this.veilU, vertexShader: 'varying vec2 v; void main() { v = position.xy; gl_Position = vec4( position.xy, 0.0, 1.0 ); }', fragmentShader: VEIL }));
        quad.frustumCulled = false;
        this.veilScene.add(quad);
        this.scene.add(this.sky.mesh, this.hemi, this.sun, this.sun.target);
    }

    resize(w: number, h: number): void {
        this.w = w;
        this.h = h;
        this.renderer.setSize(w, h, false);
        this.camera.aspect = w / h;
    }

    look(shot: Shot, speed = 6, now = false): void {
        this.shot = shot;
        this.speed = speed;
        if (now) Object.assign(this.at, { elev: ELEV, lift: 0 }, shot);
    }
    bump(n: number): void {
        this.shake = Math.max(this.shake, n);
    }

    /** Blends towards a place's light. `now` = at once. */
    mood(l: Light, dt: number, now = false): void {
        const k = now || !this.light ? 1 : 1 - Math.exp(-dt * 2.2);
        this.light = l;
        const to = (c: THREE.Color, hex: string) => c.lerp(this.c.set(hex), k);
        to(this.sky.top, l.sky);
        to(this.sky.low, l.fog);
        to(this.hemi.color, l.hemi);
        to(this.hemi.groundColor, l.ground);
        to(this.sun.color, l.sun);
        this.hemi.intensity += (l.hemiPower - this.hemi.intensity) * k;
        this.sun.intensity += (l.sunPower - this.sun.intensity) * k;
    }

    /** Camera distance so that a phone held upright sees about 6.6 m across, and a wide screen about 8.6 m down. */
    private distance(): number {
        const t = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
        return Math.max(3.35 / (t * this.camera.aspect), 4.3 / t);
    }

    render(dt: number): void {
        const a = this.at;
        const s = this.shot;
        const k = 1 - Math.exp(-dt * this.speed);
        a.x += (s.x - a.x) * k;
        a.y += (s.y - a.y) * k;
        a.z += (s.z - a.z) * k;
        a.zoom += (s.zoom - a.zoom) * k;
        a.elev += ((s.elev ?? ELEV) - a.elev) * k;
        a.lift += ((s.lift ?? 0) - a.lift) * k;
        const d = this.distance() * a.zoom;
        const c = this.camera;
        const flat = Math.cos(a.elev) * d;
        c.position.set(a.x + Math.sin(YAW) * flat, a.y + Math.sin(a.elev) * d, a.z + Math.cos(YAW) * flat);
        if (this.shake > 0.001) {
            c.position.x += (Math.random() - 0.5) * this.shake;
            c.position.y += (Math.random() - 0.5) * this.shake;
            this.shake *= Math.exp(-dt * 7);
        }
        c.lookAt(a.x, a.y, a.z);
        // an upright screen has its card below the cat, a wide one beside it
        const wide = this.w > this.h;
        c.setViewOffset(this.w, this.h, wide ? a.lift * this.w : 0, wide ? 0 : a.lift * this.h, this.w, this.h);
        c.near = Math.max(0.5, d - 14);
        c.far = d + 50;
        c.updateProjectionMatrix();
        this.sun.target.position.set(a.x, 0, a.z);
        this.sun.position.set(a.x - 5, 13, a.z + 7);
        this.renderer.info.reset();
        this.renderer.clear();
        this.renderer.render(this.scene, c);
        const v = this.veil;
        if (v.dark > 0.005 || v.ring > 0) {
            // the world, then the dark with its rays, then only what is lit on top
            const u = this.veilU;
            const p = this.v.set(v.x, v.y, v.z).project(c);
            u.mid.value.set(p.x, p.y);
            u.aspect.value = this.camera.aspect;
            u.color.value.set(v.color);
            u.dark.value = v.dark;
            u.rays.value = v.rays;
            u.ring.value = v.ring;
            u.t.value += dt;
            this.renderer.render(this.veilScene, c);
            this.renderer.clearDepth();
            this.renderer.shadowMap.autoUpdate = false;
            c.layers.set(LIT);
            this.renderer.render(this.scene, c);
            c.layers.set(0);
            this.renderer.shadowMap.autoUpdate = true;
        }
        // keeps up with the phone rather than the other way round
        this.slow += (dt * 1000 - this.slow) * 0.03;
        if (this.slow > 26) {
            const r = this.renderer.getPixelRatio();
            if (r > 1) {
                this.renderer.setPixelRatio(Math.max(1, r - 0.35));
                this.renderer.setSize(this.w, this.h, false);
            }
            this.slow = 16;
        }
    }

    private v = new THREE.Vector3();
    /** Screen place of a point in the world (px), or null when it is outside the picture by more than `margin`. */
    toScreen(x: number, y: number, z: number, margin = 60): { x: number; y: number } | null {
        const p = this.v.set(x, y, z).project(this.camera);
        const sx = ((p.x + 1) / 2) * this.w;
        const sy = ((1 - p.y) / 2) * this.h;
        return p.z < 1 && sx > -margin && sx < this.w + margin && sy > -margin && sy < this.h + margin ? { x: sx, y: sy } : null;
    }
}
