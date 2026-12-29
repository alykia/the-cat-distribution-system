# The Cat Distribution System

A cosy 3D cat-collecting game. Walk up to a hiding place, throw a treat, tap the ring, meet a cat. Cats live in your
sanctuary, visitors leave coins, coins buy better treats, more room and new places with stranger cats.

**Designed by Alykia.** Made at Sauce Games. Cats, places, music and sounds come from Purrcel Post.

**Play: https://alykia.github.io/the-cat-distribution-system/** (phones and computers; progress is saved in your browser).

To publish a new version there: `npm run deploy` (builds and pushes to the `gh-pages` branch).

## Run it

```
npm install
npm run assets   # copies the sound recordings that may not be kept in a repo (needs Purrcel Post on this computer)
npm run dev      # http://localhost:5190
npm run build    # static site in dist/, relative paths, works in any sub-folder and in an iframe
```

Drag anywhere to walk (or WASD / arrows). The big button does whatever you are standing next to (or Space).

## How it is put together

| Folder | What | Knows about |
|---|---|---|
| `src/data` | Every number and list: species, colours, sizes, mutations, odds, prices, places, decorations, prizes | nothing |
| `src/core` | The rules: rolling cats, income, sanctuary, shop, Catdex, saves, walking | `data` |
| `src/platform` | Where a save is kept (the browser for now) | `core` |
| `src/view` | three.js: cats, fur, mutations, islands, camera, particles, thumbnails | `data`, `core` types |
| `src/ui` | HUD, menus, timing ring, discovery card, joystick | `core`, `view` thumbnails |
| `src/audio` | Sounds, meows, music | nothing |
| `src/app` | Puts it together: the world, attracting a cat, placing decorations, start-up | everything |

`data` and `core` use no browser or three.js code, so they can move to Horizon as they are.

**To balance the game** change `src/data`, then run `npm run balance`: 40 simulated players show when each purchase, place and
rarity arrives. **To add a cat** add a line to `species.ts` with a new two-letter save code (codes never change once released).

## Checks

| Command | Checks |
|---|---|
| `npm test` | Odds, luck, income, shop, Catdex, saves (also damaged ones), walking |
| `node tools/play.mjs 390x844 p` | The whole loop, from the first box to the manor and a reload |
| `node tools/menus.mjs` | Every kind of menu button, by its effect |
| `node tools/built.mjs 390x844 b` | The build in a sub-folder and iframe, real time, real touches (run `npm run build` first) |
| `node tools/live.mjs` | The published link: first cat, then a reload |
| `node tools/scenes.mjs`, `tools/cost.mjs` | A full sanctuary: pictures, draw calls |
| `node tools/reveals.mjs 390x844 r long balloon/giant` | Pictures of chosen finds |
| `/tools/cats.html` on the dev server | Every species, mutation and accessory on one sheet |

The browser checks need the dev server running and Chrome installed; pictures go to `shots/`.

## Assets

Models, music and meows were copied from `alykia/purrcel-post-3d` (see `public/models/SOURCE.txt`). Music was made with Suno.
Meows are CC0 from freesound.org (Luke100000, Vrymaa, KVV_Audio). `public/sounds/effects.aac` holds Sonniss GDC recordings: fine
inside a published game, not in a repository, so it is ignored by git. Without it the game falls back to simple tones.
A build that is published must be made on a computer that has the file.

More: [design and plans](docs/DESIGN.md), [where things stand](STATUS.md).
