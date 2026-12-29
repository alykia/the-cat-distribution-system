/**
 * Gear and form extras worn by cats: antennas, bat wings, cloak, armour (plate + helmet),
 * crown, vampire fangs, robot bolts, ghost wisp.
 *
 * Each comes from its themed kit (gear_<name>), sized for the medium cat and placed on the matching
 * attachment empty (the rig scales it per size). Carried over from Purrcel Post.
 */
import * as THREE from 'three';
import { CatAttrs } from './catAttrs';
import { model, namedRoot } from './assets';

const KIT_FOR: Record<string, string[]> = {
    antenna: ['space-kit'],
    wings: ['gothic-kit'],
    cloak: ['gothic-kit'],
    fangs: ['gothic-kit'],
    ghostTail: ['gothic-kit'],
    robotBits: ['robots-kit'],
    armour: ['medieval-kit'],
    helmet: ['medieval-kit'],
    crown: ['medieval-kit'],
};

function fromKit(name: string): THREE.Object3D | null {
    for (const kit of KIT_FOR[name] ?? []) {
        const g = model(kit);
        const o = g ? namedRoot(g, `gear_${name}`) : null;
        if (o) {
            const c = o.clone(true);
            c.position.set(0, 0, 0);
            return c;
        }
    }
    return null;
}

function tag(o: THREE.Object3D): THREE.Object3D {
    o.traverse((n) => {
        n.userData.gear = true;
        if ((n as THREE.Mesh).isMesh) n.castShadow = false;
    });
    return o;
}

export function gearMesh(kind: string, _a: CatAttrs): THREE.Object3D {
    const g = new THREE.Group();
    const kitName = kind === 'armour' ? 'armour' : kind;
    const kitObj = fromKit(kitName);
    if (kitObj) {
        g.add(kitObj);
        if (kind === 'wings') {
            const l = kitObj.getObjectByName('wing_L');
            const r = kitObj.getObjectByName('wing_R');
            if (l && r) g.userData.flap = [l, r];
        }
        return tag(g);
    }
    return tag(g);
}
