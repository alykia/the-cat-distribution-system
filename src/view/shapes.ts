/** Small shapes made in code, and the helpers they share. Same soft candy look as Purrcel Post. */
import * as THREE from 'three';

const cache = new Map<string, THREE.MeshStandardMaterial>();
export function softMat(color: string, rough = 0.5, metal = 0, emissive?: string): THREE.MeshStandardMaterial {
    const k = `${color}|${rough}|${metal}|${emissive ?? ''}`;
    let m = cache.get(k);
    if (!m) {
        m = new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
        if (emissive) {
            m.emissive.set(emissive);
            m.emissiveIntensity = 0.7;
        }
        cache.set(k, m);
    }
    return m;
}
export function shade(hex: string, amount: number): string {
    const c = new THREE.Color(hex);
    const h = { h: 0, s: 0, l: 0 };
    c.getHSL(h);
    return `#${c.setHSL(h.h, h.s, Math.max(0, Math.min(1, h.l + amount))).getHexString()}`;
}
export function shadows(o: THREE.Object3D, cast = true, receive = true): void {
    o.traverse((n) => {
        if ((n as THREE.Mesh).isMesh) {
            n.castShadow = cast;
            n.receiveShadow = receive;
        }
    });
}

const PUFF = new THREE.SphereGeometry(1, 14, 10);
export function cloudPuff(s: number, color = '#ffffff'): THREE.Group {
    const g = new THREE.Group();
    const mat = softMat(color, 1, 0, color === '#ffffff' ? '#5b5870' : undefined);
    for (const [x, y, z, r] of [[-0.42, 0, 0, 0.3], [0, 0.08, 0, 0.42], [0.42, 0, 0.04, 0.32], [0.1, -0.04, 0.22, 0.3]]) {
        const m = new THREE.Mesh(PUFF, mat);
        m.position.set(x, y, z);
        m.scale.set(r, r * 0.72, r);
        g.add(m);
    }
    g.scale.setScalar(s);
    return g;
}

/** The sky behind everything: a soft top-to-bottom blend that can change colour while playing. */
export function skyDome(): { mesh: THREE.Mesh; top: THREE.Color; low: THREE.Color } {
    const top = new THREE.Color('#a9def5');
    const low = new THREE.Color('#f3fbff');
    const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        new THREE.ShaderMaterial({
            depthTest: false,
            depthWrite: false,
            uniforms: { a: { value: top }, b: { value: low } },
            vertexShader: 'varying float v; void main() { v = uv.y; gl_Position = vec4( position.xy, 1.0, 1.0 ); }',
            fragmentShader: 'uniform vec3 a; uniform vec3 b; varying float v; void main() { gl_FragColor = vec4( mix( b, a, smoothstep( 0.05, 0.95, v ) ), 1.0 ); \n#include <colorspace_fragment>\n }',
        }),
    );
    mesh.frustumCulled = false;
    mesh.renderOrder = -100;
    return { mesh, top, low };
}

/** The food bowl: bigger with every upgrade. */
export function foodBowl(level: number): THREE.Group {
    const g = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.42, 0.2, 28), softMat('#ff8fae', 0.35));
    body.position.y = 0.1;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.045, 10, 28), softMat('#ffb3c8', 0.35));
    rim.rotation.x = Math.PI / 2;
    rim.position.y = 0.2;
    g.add(body, rim);
    const colors = ['#c98a4a', '#e0a860', '#b8723a'];
    for (let i = 0; i < 16; i++) {
        const a = i * 2.4;
        const r = 0.27 * Math.sqrt(i / 16);
        const k = new THREE.Mesh(new THREE.IcosahedronGeometry(0.075, 1), softMat(colors[i % 3], 0.7));
        k.position.set(Math.cos(a) * r, 0.2 + 0.09 * (1 - r / 0.3), Math.sin(a) * r);
        g.add(k);
    }
    g.scale.setScalar(0.9 + level * 0.16);
    return g;
}

/** A fish-shaped treat, in the colour of the treats you own. */
export const TREAT_COLORS = ['#e0a860', '#ff9f80', '#ff7f6b', '#fff0c9', '#b9a3ff', '#5fe0d0'];
export function treat(level: number): THREE.Group {
    const g = new THREE.Group();
    const m = softMat(TREAT_COLORS[level] ?? TREAT_COLORS[0], 0.55);
    const body = new THREE.Mesh(PUFF, m);
    body.scale.set(0.16, 0.1, 0.06);
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.12, 3), m);
    tail.rotation.z = -Math.PI / 2;
    tail.scale.z = 0.5;
    tail.position.x = -0.18;
    const eye = new THREE.Mesh(PUFF, softMat('#6b3d1f'));
    eye.scale.setScalar(0.018);
    eye.position.set(0.08, 0.025, 0.055);
    g.add(body, tail, eye);
    return g;
}

const COIN_FACE = new THREE.CylinderGeometry(0.12, 0.12, 0.035, 18);
export function coin(): THREE.Mesh {
    const m = new THREE.Mesh(COIN_FACE, softMat('#ffc62e', 0.3, 0.15, '#a86400'));
    m.rotation.x = Math.PI / 2;
    return m;
}
/** Paw print, drawn once. */
let paw: THREE.Texture | null = null;
export function pawTexture(): THREE.Texture {
    if (paw) return paw;
    const cv = document.createElement('canvas');
    cv.width = cv.height = 64;
    const c = cv.getContext('2d')!;
    c.fillStyle = '#fff';
    for (const [x, y, rx, ry] of [[32, 42, 15, 12], [13, 27, 6, 8], [25, 15, 6, 8.5], [40, 15, 6, 8.5], [52, 27, 6, 8]]) {
        c.beginPath();
        c.ellipse(x, y, rx, ry, 0, 0, 7);
        c.fill();
    }
    paw = new THREE.CanvasTexture(cv);
    paw.colorSpace = THREE.SRGBColorSpace;
    return paw;
}
