/** The 3D world put together: islands, bridges, hiding places, the sanctuary's furniture, and the courier. */
import * as THREE from 'three';
import type { Game } from '../core/game';
import { Ground } from '../core/walk';
import { decorOf } from '../data/decor';
import { BRIDGES, envOf, ENVIRONMENTS, EnvId, HOME, HOME_SPOT, HOME_SPOTS, Place, PLACES, placeOf } from '../data/environments';
import type { PlacedDecor } from '../core/types';
import { asModelled, piece } from '../view/assets';
import { CatRig } from '../view/catRig';
import { Bridge, buildBridge, buildIsland, cloudCover, lowClouds } from '../view/island';
import { Coins, Particles } from '../view/particles';
import { Residents } from '../view/residents';
import { foodBowl, shadows, treat } from '../view/shapes';
import { gate, padRing, PawTrail, Spot } from '../view/spots';
import { Stage, YAW } from '../view/stage';

const WALK = 3.7;
interface Pop { o: THREE.Object3D; t: number; size: number }

export class World {
    readonly ground = new Ground();
    readonly fx: Particles;
    readonly coins: Coins;
    readonly residents: Residents;
    readonly paws = new PawTrail();
    readonly player = { x: HOME_SPOTS.start.x, z: HOME_SPOTS.start.z, heading: 0.3, moving: false, speed: 0, pace: 0, cheer: 0, nudgeX: 0, nudgeZ: 0 };
    readonly courier = new CatRig();
    spots: Spot[] = [];
    readonly glow = new THREE.PointLight('#fff', 0, 5, 1.4);
    readonly treat = new THREE.Group();
    gates: { env: EnvId; x: number; z: number; o: THREE.Object3D }[] = [];
    readonly decor = new Map<PlacedDecor, THREE.Object3D>();
    private well: THREE.Group;
    private wellExtras = new THREE.Group();
    private bowl: THREE.Object3D | null = null;
    private bench = new THREE.Group();
    private houses: THREE.Object3D[] = [];
    private pops: Pop[] = [];
    private bridges = new Map<EnvId, Bridge>();
    private covers = new Map<EnvId, { group: THREE.Group; puffs: THREE.Object3D[]; t: number }>();
    private hidden = new Map<EnvId, THREE.Group>();
    private clouds = lowClouds();
    private arrow: THREE.Group;
    arrowAt: { x: number; y: number; z: number } | null = null;
    private bridgeT = new Map<EnvId, number>();
    private treatLevel = -1;
    place: Place = HOME;

    constructor(readonly stage: Stage, private game: Game) {
        const scene = stage.scene;
        this.fx = new Particles(scene);
        this.coins = new Coins(scene);
        this.residents = new Residents(scene, this.ground, stage, this.fx, (x, y, z) => this.poof(x, y, z));
        scene.add(this.clouds.group, this.paws.root, this.glow, this.treat);

        this.glow.layers.enable(1);
        const homeKeep = [HOME_SPOT, HOME_SPOTS.well, HOME_SPOTS.bench, HOME_SPOTS.bowl, ...HOME_SPOTS.houses].map((s) => ({ x: s.x, z: s.z, r: 0.75 }));
        for (const p of PLACES) {
            const env = ENVIRONMENTS.find((e) => e.id === p.id);
            const isle = buildIsland(p, env ? env.spots.map((s) => ({ x: s.x, z: s.z, r: 0.85 })) : homeKeep);
            scene.add(isle);
            if (env) this.hidden.set(env.id, isle);
            for (const s of p.scenery) if (s.solid) this.ground.solids.push({ key: 'scenery', x: p.x + s.x, z: p.z + s.z, r: s.solid });
        }
        // the manor's front wall is long: a row of discs keeps everyone on its lawn
        const manor = envOf('manor');
        for (let i = -4; i <= 4; i++) this.ground.solids.push({ key: 'scenery', x: manor.x + i * 0.75, z: manor.z - 3.45, r: 0.5 });
        this.ground.islands.push({ x: HOME.x, z: HOME.z, r: HOME.r - 0.1 });

        for (const b of BRIDGES) {
            const bridge = buildBridge(placeOf(b.from), envOf(b.to));
            scene.add(bridge.group);
            this.bridges.set(b.to, bridge);
            if (game.isOpen(b.to)) this.open(b.to, false);
            else {
                bridge.group.visible = false;
                const cover = cloudCover(envOf(b.to));
                scene.add(cover.group);
                this.covers.set(b.to, { ...cover, t: -1 });
                const o = gate();
                const from = placeOf(b.from);
                const e = envOf(b.to);
                const d = Math.hypot(e.x - from.x, e.z - from.z);
                const k = (from.r - 0.55) / d;
                const g = { env: b.to, x: from.x + (e.x - from.x) * k, z: from.z + (e.z - from.z) * k, o };
                o.position.set(g.x, 0, g.z);
                o.rotation.y = YAW + 0.25;
                const ring = padRing(1.05, '#d9c2ff');
                o.add(ring);
                scene.add(o);
                this.gates.push(g);
                this.ground.solids.push({ key: `gate-${b.to}`, x: g.x, z: g.z, r: 0.42 });
            }
        }

        // the sanctuary's furniture
        const w = HOME_SPOTS.well;
        this.well = piece('medieval-castle', 'scn_well', 1.05);
        this.well.position.set(w.x, 0, w.z);
        this.well.rotation.y = 0.45;
        const wellRing = padRing(1.05, '#ffd23f');
        wellRing.position.set(w.x, 0.02, w.z);
        this.wellExtras.position.set(w.x, 0, w.z);
        this.bench.position.set(HOME_SPOTS.bench.x, 0, HOME_SPOTS.bench.z);
        this.bench.rotation.y = HOME_SPOTS.bench.turn;
        this.bench.add(piece('workshop-kit', 'prop_workbench', 1.35));
        const benchRing = padRing(1.12, '#7fd4ff');
        this.bench.add(benchRing);
        scene.add(this.well, wellRing, this.wellExtras, this.bench);
        this.ground.solids.push({ key: 'well', ...w }, { key: 'bench', ...HOME_SPOTS.bench });
        this.addSpot(HOME_SPOT, 'meadow', HOME);
        this.furnish(false);
        this.syncDecor();

        // the courier: Purrcel Post's helper cat in its hat and bag
        this.pose(0, 0.016);
        for (const part of ['courier_hat', 'courier_bag']) {
            const o = asModelled('moments', part);
            shadows(o);
            this.courier.wear(o);
        }
        scene.add(this.courier.root);

        this.arrow = new THREE.Group();
        const gold = new THREE.MeshStandardMaterial({ color: '#ffc62e', emissive: '#ff9d00', emissiveIntensity: 0.45, roughness: 0.35 });
        const head = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.32, 4), gold);
        head.rotation.x = Math.PI;
        const tail = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.24, 0.17), gold);
        tail.position.y = 0.27;
        tail.rotation.y = Math.PI / 4;
        this.arrow.add(head, tail);
        this.arrow.visible = false;
        scene.add(this.arrow);
    }

    private addSpot(def: typeof HOME_SPOT, env: EnvId, at: Place): void {
        const s = new Spot(def, env, at.x + def.x, at.z + def.z);
        this.spots.push(s);
        this.stage.scene.add(s.root);
        this.ground.solids.push({ key: 'spot', x: s.x, z: s.z, r: s.solid });
    }

    /** Things that are there because they were bought. `fresh`: they pop in. */
    furnish(fresh: boolean): void {
        const s = this.game.state.levels;
        const scene = this.stage.scene;
        HOME_SPOTS.houses.slice(0, s.room + 1).forEach((h, i) => {
            if (this.houses[i]) return;
            const o = piece(h.file, h.part, h.size, h.tint || undefined);
            o.position.set(h.x, 0, h.z);
            o.rotation.y = h.turn;
            scene.add(o);
            this.houses[i] = o;
            this.ground.solids.push({ key: 'house', x: h.x, z: h.z, r: h.r });
            if (fresh) this.appear(o, h.x, h.z);
        });
        this.residents.houses = s.room + 1;
        this.residents.visit(s.visitors);
        if (this.bowl?.userData.level !== s.bowl) {
            const o = foodBowl(s.bowl);
            shadows(o);
            o.userData.level = s.bowl;
            o.position.set(HOME_SPOTS.bowl.x, 0, HOME_SPOTS.bowl.z);
            if (this.bowl) scene.remove(this.bowl);
            else this.ground.solids.push({ key: 'bowl', ...HOME_SPOTS.bowl });
            scene.add(o);
            this.bowl = o;
            if (fresh) this.appear(o, HOME_SPOTS.bowl.x, HOME_SPOTS.bowl.z);
        }
        // the well gets prettier
        const extras: [string, string, number, number, number][] = [
            ['garden-kit', 'prop_tulips', 0.42, -0.72, 0.42],
            ['garden-kit', 'prop_flowerbed', 0.62, 0.78, 0.2],
            ['winter-decor', 'lights_lamppost', 0.36, -0.75, -0.45],
            ['winter-decor', 'lights_starStand', 0.55, 0.75, -0.55],
        ];
        extras.slice(0, s.well).forEach(([f, p, size, x, z], i) => {
            if (this.wellExtras.children[i]) return;
            const o = piece(f, p, size);
            o.position.set(x, 0, z);
            this.wellExtras.add(o);
            if (fresh) this.appear(o, HOME_SPOTS.well.x + x, HOME_SPOTS.well.z + z);
        });
        // what you attract cats with lies on and around the workbench
        for (const [key, level, make] of [
            ['toy', s.toy, () => piece('visitors', 'v_mouse', 0.3)],
            ['nip', s.catnip, () => piece('workshop-kit', 'prop_plant', 0.45)],
            ['fish', s.treats, () => treat(s.treats)],
        ] as [string, number, () => THREE.Object3D][]) {
            const old = this.bench.getObjectByName(key);
            if (!level || old?.userData.level === level) continue;
            if (old) this.bench.remove(old);
            const o = make();
            o.name = key;
            o.userData.level = level;
            if (key === 'toy') o.position.set(0.42, 0.68, 0.05);
            else if (key === 'fish') {
                o.position.set(-0.05, 0.74, 0.15);
                o.scale.setScalar(1.3);
            } else {
                o.position.set(-0.95, 0, 0.1);
                o.scale.setScalar(0.8 + level * 0.18);
            }
            this.bench.add(o);
            if (fresh) this.appear(o, this.bench.position.x, this.bench.position.z);
        }
        for (const e of ENVIRONMENTS) {
            if (!this.game.isOpen(e.id)) continue;
            for (const d of e.spots) if ((d.needs ?? 0) <= s.spots && !this.spots.some((x) => x.def === d)) this.addSpot(d, e.id, e);
        }
        if (this.treatLevel !== s.treats) {
            this.treatLevel = s.treats;
            this.treat.clear();
            const t = treat(s.treats);
            shadows(t, true, false);
            this.treat.add(t);
            this.treat.visible = false;
        }
    }
    private appear(o: THREE.Object3D, x: number, z: number): void {
        this.pops.push({ o, t: 0, size: o.scale.x });
        this.poof(x, 0.3, z);
        this.fx.burst(x, 0.5, z, { n: 18, color: ['#ffd23f', '#ffffff', '#ff9ec2'], up: 2.6, out: 1.6, size: 0.22 });
    }
    poof(x: number, y: number, z: number): void {
        this.fx.burst(x, y, z, { n: 12, color: '#ffffff', out: 1.5, up: 1, size: 0.34, gravity: -0.3, life: 0.5, spread: 0.2 });
    }

    /** Decorations match the save. */
    syncDecor(fresh?: PlacedDecor): void {
        const now = new Set(this.game.state.placed);
        for (const [p, o] of this.decor) {
            if (now.has(p)) continue;
            this.stage.scene.remove(o);
            this.decor.delete(p);
        }
        for (const p of now) {
            const d = decorOf(p.decor);
            if (this.decor.has(p) || !d) continue;
            const o = piece(d.file, d.part, d.size, d.tint);
            o.position.set(p.x, 0, p.z);
            o.rotation.y = p.turn;
            this.stage.scene.add(o);
            this.decor.set(p, o);
            if (p === fresh) this.appear(o, p.x, p.z);
        }
        this.ground.solids = this.ground.solids.filter((s) => s.key !== 'decor');
        for (const p of now) this.ground.solids.push({ key: 'decor', x: p.x, z: p.z, r: Math.min(0.5, (decorOf(p.decor)?.size ?? 0.5) * 0.36) });
    }
    /** Room for a decoration of this width here? Paths and the things you use stay free. */
    fits(x: number, z: number, size: number): boolean {
        const r = size * 0.4;
        if (Math.hypot(x, z) > HOME.r - r - 0.1) return false;
        for (const b of this.bridges.values()) if (Math.hypot(b.lane.x1 - x, b.lane.z1 - z) < r + 0.7) return false;
        return this.ground.solids.every((s) => Math.hypot(s.x - x, s.z - z) > s.r + r + (s.key === 'decor' || s.key === 'scenery' ? 0 : 0.28));
    }

    open(env: EnvId, show: boolean): void {
        const e = envOf(env);
        const b = this.bridges.get(env)!;
        this.ground.islands.push({ x: e.x, z: e.z, r: e.r - 0.1 });
        this.ground.bridges.push(b.lane);
        b.group.visible = true;
        this.ground.solids = this.ground.solids.filter((s) => s.key !== `gate-${env}`);
        for (const g of this.gates) if (g.env === env) this.stage.scene.remove(g.o);
        this.gates = this.gates.filter((g) => g.env !== env);
        if (!show) return;
        this.bridgeT.set(env, 0);
        const c = this.covers.get(env);
        if (c) c.t = 0;
        this.furnish(true);
    }

    wellTop(): THREE.Vector3 {
        return new THREE.Vector3(HOME_SPOTS.well.x, 0.55, HOME_SPOTS.well.z);
    }
    playerTop(): THREE.Vector3 {
        return new THREE.Vector3(this.player.x, 0.6, this.player.z);
    }

    /** Each bridge's two ends, for checks. */
    lanes(): Record<string, number[][]> {
        return Object.fromEntries([...this.bridges].map(([id, b]) => [id, [[b.lane.x1, b.lane.z1], [b.lane.x2, b.lane.z2]]]));
    }
    walk(sx: number, sy: number, dt: number): void {
        const p = this.player;
        const push = Math.min(1, Math.hypot(sx, sy));
        const want = push * WALK;
        p.speed += (want - p.speed) * Math.min(1, dt * 14);
        if (push > 0.02) {
            // screen direction to world: the camera looks along -z, turned by YAW
            const c = Math.cos(YAW);
            const s = Math.sin(YAW);
            const wx = (sx * c + sy * s) / push;
            const wz = (sy * c - sx * s) / push;
            const to = this.ground.step(p.x, p.z, wx * p.speed * dt, wz * p.speed * dt);
            p.pace += Math.hypot(to.x - p.x, to.z - p.z);
            p.x = to.x;
            p.z = to.z;
            p.heading = Math.atan2(wx, wz);
            p.moving = true;
        } else p.moving = false;
        this.place = PLACES.reduce((a, b) => (Math.hypot(p.x - b.x, p.z - b.z) - b.r < Math.hypot(p.x - a.x, p.z - a.z) - a.r ? b : a));
    }

    private pose(now: number, dt: number): void {
        const p = this.player;
        // steps aside for a new cat
        if (p.nudgeX || p.nudgeZ) {
            const k = Math.min(1, dt * 6);
            const to = this.ground.step(p.x, p.z, p.nudgeX * k, p.nudgeZ * k);
            p.x = to.x;
            p.z = to.z;
            p.nudgeX *= 1 - k;
            p.nudgeZ *= 1 - k;
            if (Math.hypot(p.nudgeX, p.nudgeZ) < 0.02) p.nudgeX = p.nudgeZ = 0;
        }
        const walk = p.moving ? 0.01 + p.pace * 9 : 0;
        const cheering = p.cheer > now;
        const u = (now % 0.5) / 0.5;
        this.courier.update(
            { key: '', X: p.x, Y: cheering ? Math.sin(u * Math.PI) * 0.25 : 0, Z: p.z, heading: p.moving || cheering ? p.heading : p.heading, attrs: { color: 'white', size: 'medium' }, bob: Math.abs(Math.sin(walk)), walk, mood: cheering ? 'happy' : null, squash: cheering && u < 0.14 ? 0.15 : 0, rot: 0, alpha: 1, seed: 1, scale: 1.12, belly: 0, air: false, breathe: true },
            now, dt,
        );
    }

    update(now: number, dt: number, busy: boolean, nearSpot: Spot | null, height: number): void {
        this.pose(now, dt);
        this.clouds.update(now);
        for (const s of this.spots) s.update(now, dt, s === nearSpot, busy);
        this.residents.update(now, dt, this.player, busy);
        this.fx.update(dt, height);
        this.coins.update(dt);
        this.pops = this.pops.filter((p) => {
            p.t = Math.min(1, p.t + dt * 2.6);
            p.o.scale.setScalar(p.size * Math.max(0.01, p.t < 1 ? Math.sin(p.t * 1.57) * (1 + 0.35 * Math.sin(p.t * 3.14)) : 1));
            return p.t < 1;
        });
        for (const [env, t0] of this.bridgeT) {
            const t = t0 + dt;
            this.bridgeT.set(env, t);
            const planks = this.bridges.get(env)!.planks;
            planks.forEach((p, i) => {
                const u = Math.max(0, Math.min(1, (t - 0.5 - i * 0.09) * 4));
                p.scale.setScalar(Math.max(0.001, u < 1 ? u * (1 + 0.5 * Math.sin(u * 3.14)) : 1));
                p.position.y = (1 - u) * -1.2;
            });
            if (t > 0.6 + planks.length * 0.09 + 0.3) this.bridgeT.delete(env);
        }
        for (const [env, c] of this.covers) {
            if (c.t >= 0) c.t += dt;
            c.puffs.forEach((p, i) => {
                const home = p.userData.home as THREE.Vector3;
                const u = c.t < 0 ? 0 : Math.max(0, Math.min(1, (c.t - 1 - (i % 5) * 0.08) / 1.1));
                p.position.set(home.x * (1 + u * 0.9), home.y + Math.sin(now * 0.7 + i) * 0.06 + u * 1.4, home.z * (1 + u * 0.9));
                p.scale.setScalar(Math.max(0.001, (p.userData.size as number) * (1 - u * u)));
            });
            if (c.t > 2.6) {
                this.stage.scene.remove(c.group);
                this.covers.delete(env);
            }
        }
        const a = this.arrowAt;
        this.arrow.visible = !!a && !busy;
        if (a) {
            this.arrow.position.set(a.x, a.y + 0.35 + Math.abs(Math.sin(now * 4)) * 0.22, a.z);
            this.arrow.rotation.y = now * 2.2;
        }
    }
}
