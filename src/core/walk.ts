/** Where the player and cats can stand: round islands, straight bridges, round things to walk around. Pure. */
export interface Disc { x: number; z: number; r: number }
export interface Lane { x1: number; z1: number; x2: number; z2: number; half: number }

export class Ground {
    islands: Disc[] = [];
    bridges: Lane[] = [];
    solids: (Disc & { key: string })[] = [];

    inside(x: number, z: number): boolean {
        return this.islands.some((d) => (x - d.x) ** 2 + (z - d.z) ** 2 <= d.r ** 2) || this.bridges.some((b) => onLane(b, x, z));
    }
    /** One step from (x, z), sliding along edges and around things. */
    step(x: number, z: number, dx: number, dz: number, body = 0.26): { x: number; z: number } {
        let nx = x + dx;
        let nz = z + dz;
        for (const s of this.solids) {
            const ex = nx - s.x;
            const ez = nz - s.z;
            const d = Math.hypot(ex, ez);
            const min = s.r + body;
            if (d < min) {
                const k = d > 1e-4 ? min / d : 0;
                nx = k ? s.x + ex * k : s.x + min;
                nz = k ? s.z + ez * k : s.z;
            }
        }
        if (this.inside(nx, nz)) return { x: nx, z: nz };
        // off the edge: back to the nearest rim
        let best = { x, z };
        let far = Infinity;
        const offer = (px: number, pz: number) => {
            const d = Math.hypot(px - nx, pz - nz);
            if (d < far) {
                far = d;
                best = { x: px, z: pz };
            }
        };
        for (const i of this.islands) {
            const a = nx - i.x;
            const b = nz - i.z;
            const d = Math.hypot(a, b) || 1;
            offer(i.x + (a / d) * (i.r - 1e-3), i.z + (b / d) * (i.r - 1e-3));
        }
        for (const b of this.bridges) {
            const p = clampToLane(b, nx, nz);
            offer(p.x, p.z);
        }
        return best;
    }
}
function local(b: Lane, x: number, z: number) {
    const len = Math.hypot(b.x2 - b.x1, b.z2 - b.z1);
    const ux = (b.x2 - b.x1) / len;
    const uz = (b.z2 - b.z1) / len;
    return { len, ux, uz, along: (x - b.x1) * ux + (z - b.z1) * uz, across: -(x - b.x1) * uz + (z - b.z1) * ux };
}
function onLane(b: Lane, x: number, z: number): boolean {
    const l = local(b, x, z);
    return l.along >= 0 && l.along <= l.len && Math.abs(l.across) <= b.half;
}
function clampToLane(b: Lane, x: number, z: number) {
    const l = local(b, x, z);
    const a = Math.max(0, Math.min(l.len, l.along));
    const c = Math.max(-b.half + 1e-3, Math.min(b.half - 1e-3, l.across));
    return { x: b.x1 + l.ux * a - l.uz * c, z: b.z1 + l.uz * a + l.ux * c };
}
