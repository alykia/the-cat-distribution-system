/**
 * Mutations as a finish on top of any cat material: a few lines of shader each, no extra models or
 * textures. Works on smooth fur, the fluffy coat, the ghost's sheet and the skeleton's bones.
 */
import * as THREE from 'three';
import type { MutationId } from '../data/variations';

/** Shared clock for every moving finish. */
export const finishTime = { value: 0 };

interface Finish {
    /** Changes `c` (the surface colour) and adds to `glow`. Has: p (place on the cat), rim (0 middle, 1 edge), uT. */
    code: string;
    rough?: number;
    metal?: number;
    opacity?: number;
    facets?: boolean;
}

const GLINT = 'float gl = smoothstep( 0.965, 1.0, sin( p.y * 5.0 + p.x * 4.0 - uT * 2.2 ) );';

const FINISH: Record<MutationId, Finish> = {
    shiny: { rough: 0.16, code: `${GLINT} c = mix( c, vec3( 1.0 ), 0.12 ); glow += vec3( 0.85, 0.97, 1.0 ) * ( gl * 0.75 + rim * 0.55 );` },
    golden: { rough: 0.24, metal: 0.35, code: `${GLINT} float l = dot( c, vec3( 0.333 ) ); c = mix( vec3( 0.82, 0.34, 0.02 ), vec3( 1.0, 0.72, 0.12 ), 0.35 + 0.65 * sqrt( l ) ); glow += vec3( 0.42, 0.22, 0.01 ) * 0.7 + vec3( 1.0, 0.86, 0.4 ) * ( gl * 0.9 + rim * 0.6 );` },
    glowing: { code: 'float b = 0.62 + 0.22 * sin( uT * 2.4 ); vec3 g = mix( c, vec3( 0.55, 1.0, 0.3 ), 0.55 ); c = g * 0.6; glow += g * b * 0.75 + vec3( 0.6, 1.0, 0.35 ) * rim * 0.9;' },
    frozen: { rough: 0.1, code: 'float l = dot( c, vec3( 0.333 ) ); float fr = smoothstep( 0.25, 0.6, p.y + 0.05 * sin( p.x * 40.0 ) ); c = mix( vec3( 0.12, 0.45, 0.85 ), vec3( 0.55, 0.86, 1.0 ), 0.3 + 0.7 * l ); c = mix( c, vec3( 0.95, 0.99, 1.0 ), fr * 0.5 ); glow += vec3( 0.5, 0.85, 1.0 ) * ( rim * 0.85 + 0.06 );' },
    shadow: { rough: 0.9, code: 'c = vec3( 0.018, 0.01, 0.035 ) + c * 0.02; glow += vec3( 0.42, 0.12, 0.95 ) * pow( rim, 0.8 ) * ( 0.8 + 0.25 * sin( uT * 3.0 + p.y * 9.0 ) );' },
    mechanical: { rough: 0.28, metal: 0.4, code: `${GLINT} float l = dot( c, vec3( 0.333 ) ); c = mix( c, mix( vec3( 0.2, 0.25, 0.34 ), vec3( 0.78, 0.84, 0.92 ), l ), 0.55 ); glow += vec3( 0.35, 0.85, 1.0 ) * ( gl * 0.25 + rim * 0.2 );` },
    ghostly: { rough: 0.5, opacity: 0.55, code: 'c = mix( c, vec3( 0.78, 0.74, 1.0 ), 0.65 ); glow += vec3( 0.55, 0.5, 1.0 ) * ( 0.16 + rim * 0.95 );' },
    crystal: { rough: 0.08, opacity: 0.86, facets: true, code: 'vec3 k = 0.5 + 0.5 * cos( 6.283 * ( vec3( 0.0, 0.33, 0.67 ) + nn.x * 0.35 + nn.y * 0.45 + 0.75 ) ); c = mix( vec3( 0.95, 0.5, 0.98 ), k, 0.45 ); float tw = pow( max( 0.0, sin( uT * 1.7 + nn.x * 17.0 + nn.y * 23.0 ) ), 24.0 ); glow += c * 0.16 + vec3( 1.0, 0.85, 1.0 ) * ( tw * 0.9 + rim * 0.5 );' },
    rainbow: { rough: 0.35, code: 'vec3 k = 0.5 + 0.5 * cos( 6.283 * ( p.y * 1.5 + p.x * 0.35 - uT * 0.28 + vec3( 0.0, 0.33, 0.67 ) ) ); k = pow( k, vec3( 1.35 ) ); c = k; glow += k * 0.26 + vec3( 1.0 ) * rim * 0.3;' },
    cosmic: { rough: 0.45, code: 'float n = sin( p.x * 7.0 + uT * 0.35 ) * sin( p.y * 8.0 - uT * 0.25 ) * sin( p.z * 7.0 + 1.0 ); c = mix( vec3( 0.03, 0.015, 0.16 ), vec3( 0.36, 0.05, 0.5 ), smoothstep( -0.35, 0.55, n ) ); vec3 cell = floor( p * 26.0 ); float h = fract( sin( dot( cell, vec3( 12.99, 78.23, 37.72 ) ) ) * 43758.5 ); vec3 f = fract( p * 26.0 ) - 0.5; float st = step( 0.93, h ) * smoothstep( 0.42, 0.05, length( f ) ) * ( 0.5 + 0.5 * sin( uT * 3.0 + h * 90.0 ) ); glow += c * 0.5 + vec3( 0.85, 0.95, 1.0 ) * st * 1.6 + vec3( 0.25, 0.5, 1.0 ) * rim * 0.85;' },
};

export function mutate(m: THREE.MeshStandardMaterial, id: MutationId, coat = false): void {
    const f = FINISH[id];
    if (f.rough !== undefined) m.roughness = f.rough;
    if (f.metal !== undefined) m.metalness = f.metal;
    if (id !== 'glowing') m.emissiveIntensity = 0;
    if (!coat) {
        if (f.opacity !== undefined) {
            m.transparent = true;
            m.opacity = f.opacity;
        }
        if (f.facets) m.flatShading = true;
    }
    const before = m.onBeforeCompile;
    const key = m.customProgramCacheKey;
    m.onBeforeCompile = (sh, r) => {
        before.call(m, sh, r);
        sh.uniforms.uT = finishTime;
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vOnCat;').replace('#include <project_vertex>', 'vOnCat = position;\n#include <project_vertex>');
        sh.fragmentShader = sh.fragmentShader
            .replace('#include <common>', '#include <common>\nvarying vec3 vOnCat;\nuniform float uT;')
            // after the normal is known, before the light is added up
            .replace(
                '#include <emissivemap_fragment>',
                `#include <emissivemap_fragment>
                {
                    vec3 p = vOnCat;
                    vec3 nn = normalize( normal );
                    float rim = pow( 1.0 - abs( dot( nn, normalize( vViewPosition ) ) ), 2.2 );
                    vec3 c = diffuseColor.rgb;
                    vec3 glow = vec3( 0.0 );
                    ${f.code}
                    diffuseColor.rgb = c;
                    totalEmissiveRadiance += glow;
                }`,
            );
    };
    m.customProgramCacheKey = () => `${key.call(m)}|finish-${id}`;
    m.needsUpdate = true;
}
