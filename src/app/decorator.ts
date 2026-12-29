/** Placing a decoration: it floats in front of the courier; walk it where you want it, turn it, put it down. */
import * as THREE from 'three';
import type { Game } from '../core/game';
import type { PlacedDecor } from '../core/types';
import { DecorDef, decorOf } from '../data/decor';
import { HOME_SPOTS } from '../data/environments';
import type { Action } from '../ui/hud';
import { piece } from '../view/assets';
import type { Stage } from '../view/stage';
import type { World } from './world';

export class Decorator {
    private def: DecorDef | null = null;
    private ghost = new THREE.Group();
    private pad: THREE.Mesh;
    private turn = 0;
    private ok = false;
    /** Where it stood, when it is being moved: giving up puts it back. */
    private was: PlacedDecor | null = null;

    constructor(private world: World, stage: Stage, private game: Game, private say: (kind: 'place' | 'deny' | 'turn' | 'store') => void) {
        this.pad = new THREE.Mesh(new THREE.CircleGeometry(1, 32), new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5, depthWrite: false }));
        this.pad.rotation.x = -Math.PI / 2;
        this.pad.position.y = 0.03;
        this.ghost.visible = false;
        stage.scene.add(this.ghost);
    }
    get active(): boolean {
        return !!this.def;
    }
    start(id: string): void {
        const p = this.world.player;
        // from another island, straight home
        if (Math.hypot(p.x, p.z) > 4.4) {
            p.x = HOME_SPOTS.start.x;
            p.z = HOME_SPOTS.start.z;
        }
        this.def = decorOf(id)!;
        this.turn = 0.3;
        this.ghost.clear();
        this.ghost.add(piece(this.def.file, this.def.part, this.def.size, this.def.tint), this.pad);
        this.pad.scale.setScalar(this.def.size * 0.55);
        this.ghost.visible = true;
        this.ghost.position.set(p.x, 0, p.z);
    }
    move(p: PlacedDecor): void {
        this.was = { ...p };
        this.game.storeDecor(p);
        this.start(p.decor);
        this.turn = p.turn;
    }
    cancel(): void {
        const back = this.was;
        this.stop();
        if (back) this.game.placeDecor(back);
    }
    private stop(): void {
        this.def = null;
        this.was = null;
        this.ghost.visible = false;
    }
    actions(): Action[] {
        return [
            {
                key: 'put', icon: 'check', label: this.ok ? 'Put it here' : 'No room here', disabled: !this.ok, tone: 'go',
                act: () => {
                    if (!this.ok) return this.say('deny');
                    const placed: PlacedDecor = { decor: this.def!.id, x: this.ghost.position.x, z: this.ghost.position.z, turn: this.turn };
                    this.stop();
                    this.game.placeDecor(placed);
                    this.world.syncDecor(placed);
                    this.say('place');
                },
            },
            { key: 'cancel', icon: 'close', label: 'Cancel', act: () => { this.say('turn'); this.cancel(); } },
            { key: 'turn', icon: 'turn', label: 'Turn', act: () => { this.turn += Math.PI / 4; this.say('turn'); } },
        ];
    }
    update(now: number, dt: number): void {
        if (!this.def) return;
        const p = this.world.player;
        const d = 0.55 + this.def.size * 0.5;
        const x = p.x + Math.sin(p.heading) * d;
        const z = p.z + Math.cos(p.heading) * d;
        const k = Math.min(1, dt * 12);
        this.ghost.position.x += (x - this.ghost.position.x) * k;
        this.ghost.position.z += (z - this.ghost.position.z) * k;
        this.ghost.children[0].position.y = 0.14 + Math.sin(now * 5) * 0.04;
        this.ghost.children[0].rotation.y += (this.turn - this.ghost.children[0].rotation.y) * k;
        this.ok = this.world.fits(this.ghost.position.x, this.ghost.position.z, this.def.size);
        (this.pad.material as THREE.MeshBasicMaterial).color.set(this.ok ? '#6fe07f' : '#ff6b5e');
    }
}
