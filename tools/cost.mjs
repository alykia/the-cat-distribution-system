/** What the busiest view costs, by part. */
import { openGame } from './lib.mjs';
const { b, p } = await openGame({});
console.log(JSON.stringify(await p.evaluate(() => {
    const g = cats.game; g.state.coins = 1e12; g.unlock('manor'); cats.step(4);
    for (let i = 0; i < 70; i++) g.find(i % 2 ? 'meadow' : 'manor', 'perfect');
    for (const u of ['treats', 'toy', 'catnip', 'bowl', 'room', 'visitors', 'well', 'spots']) while (g.next(u)) g.upgrade(u);
    g.moveInBest(); cats.step(12);
    const r = cats.stage.renderer, S = cats.stage.scene, m = () => { cats.stage.render(0.001); return [r.info.render.calls, Math.round(r.info.render.triangles / 1000)]; };
    const out = { all: m() };
    r.shadowMap.enabled = true; r.shadowMap.autoUpdate = false; out.noShadowPass = m(); r.shadowMap.autoUpdate = true;
    for (const c of S.children) { if (!c.visible) continue; const n0 = m(); c.visible = false; const n1 = m(); c.visible = true; const d = [n0[0] - n1[0], n0[1] - n1[1]]; if (d[0] > 5) out[`${c.name || c.type}#${S.children.indexOf(c)}`] = d; }
    let c; S.children.at(-2).traverse((o) => 0);
    for (const q of cats.world.residents.list.slice(0, 1)) { c = []; q.actor.root.traverseVisible((o) => o.isMesh && c.push(`${o.name || o.parent?.name}${o.castShadow ? '*' : ''}:${Math.round((o.geometry.index?.count ?? o.geometry.attributes.position.count) / 3 * (o.geometry.instanceCount !== Infinity && o.geometry.instanceCount || 1))}`)); out.cat = c; }
    return out;
})));
await b.close();
