/**
 * Publishes the built game to GitHub Pages (the gh-pages branch of "origin"), as one commit.
 *   npm run deploy
 */
import { execSync } from 'node:child_process';
import { existsSync, rmSync, writeFileSync } from 'node:fs';

if (!existsSync('public/sounds/effects.aac')) {
    console.error('public/sounds/effects.aac is missing, so the game would go out with simple tones. Run: npm run assets');
    process.exit(1);
}
const run = (cmd, cwd = '.') => execSync(cmd, { cwd, stdio: 'inherit' });
const remote = execSync('git remote get-url origin').toString().trim();
run('npm run build');
rmSync('dist/.git', { recursive: true, force: true });
writeFileSync('dist/.nojekyll', ''); // serve files as they are
run('git init -q -b gh-pages', 'dist');
run('git add -A', 'dist');
run('git commit -q -m "Deploy The Cat Distribution System"', 'dist');
run(`git push -f -q ${remote} gh-pages`, 'dist');
console.log('\nPushed to gh-pages. GitHub Pages updates in a minute or two.');
