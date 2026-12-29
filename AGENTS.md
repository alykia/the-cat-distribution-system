# For whoever works on this next

- Read README.md for the layout and checks, STATUS.md for what is open, docs/DESIGN.md for why things are as they are.
- Purrcel Post is a source to copy from. Never change it from here.
- Numbers and lists belong in `src/data`. `src/data` and `src/core` stay free of browser and three.js code.
- Save codes in `species.ts` and `variations.ts` are permanent. Add, never change or reuse.
- What the shop says an upgrade does must be exactly what it does (`npm test` checks luck).
- `finishTime.value` must move every frame or mutations stand still.
- After changing anything a player sees, look at it at 390×844, 375×667 and 1280×720.
- Never commit `public/sounds/effects.aac`.
