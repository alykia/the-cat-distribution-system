/**
 * Copies the assets this game reuses out of Purrcel Post 3D. It only ever reads from there.
 *   node tools/import-assets.mjs [path to the Purrcel Post checkout]
 */
import { copyFileSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const src = resolve(process.argv[2] ?? join(here, '../cat puzzle 3d/.claude/worktrees/island-lab-7744ce'));
const FILES = {
    models: ['mochi-cat', 'spooky-cats', 'garden-kit', 'gothic-kit', 'gothic-hall', 'medieval-castle', 'medieval-kit', 'workshop-kit', 'moments', 'visitors', 'winter-kit', 'winter-decor', 'space-kit', 'robots-kit', 'bedtime-kit', 'bedtime-room'].map((n) => `${n}.glb`),
    sounds: ['meows.wav', 'effects.aac'],
    music: ['garden.mp3', 'gothic.mp3'],
};
let commit = 'unknown';
try { commit = execFileSync('git', ['-C', src, 'rev-parse', '--short', 'HEAD']).toString().trim(); } catch { /* not a checkout */ }
const missing = [];
for (const [dir, names] of Object.entries(FILES)) {
    mkdirSync(join(here, 'public', dir), { recursive: true });
    for (const n of names) {
        const from = join(src, 'public', dir, n);
        if (existsSync(from)) copyFileSync(from, join(here, 'public', dir, n));
        else missing.push(`${dir}/${n}`);
    }
}
writeFileSync(join(here, 'public/models/SOURCE.txt'), `Purrcel Post 3D (alykia/purrcel-post-3d) at ${commit}. Copied by tools/import-assets.mjs.\n`);
console.log(`from ${commit}:`, Object.values(FILES).flat().length - missing.length, 'files copied', missing.length ? `missing: ${missing.join(', ')}` : '');
