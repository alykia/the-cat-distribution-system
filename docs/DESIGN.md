# Design and plans

## Decisions

- **You are the courier** from Purrcel Post (white, cap and bag), so the player is a cat among cats and needs no new model.
- **Three small islands** joined by bridges. Everything is a few seconds away; the locked manor sits under a cloud in plain sight.
- **The second place is the Haunted Manor**: the ghost, skeleton and vampire bodies exist nowhere else, so opening it changes what you can find, not only the scenery.
- **A cat is yours the moment the ring is tapped.** It is saved first and shown after, so closing the game mid-reveal loses nothing.
- **Missing the ring costs nothing.** Good timing makes Rare or better 1.2 times as likely, perfect 1.5 times.
- **The well fills by elapsed time up to a limit**, with the same sum whether you are playing or away.
- **The first eight finds are arranged** (which kind, not a purchase) so everyone meets different cats and a mutation early. After that, 12 finds without a Rare make the next one Rare or better.
- **Nobody is ever lost.** A full sanctuary sends cats to the collection, which has no limit. Rehoming a special cat asks first.
- Nothing is sold for real money, and there is nothing random to buy.

## Places

| Place | State | Material already in Purrcel Post |
|---|---|---|
| The Meadow | in the game | garden kit |
| The Haunted Manor | in the game, 18,000 coins | gothic kits, spooky cats |
| The Garden | planned | garden kit, flower gear |
| The Moonlight Grove | planned | bedtime kits |
| The Alien Zone | planned | space kit, antennas |
| The Robot Factory | planned | robots kit |
| The Royal Kingdom | planned | medieval kits, crown, helmet, cloak |

A place is one entry in `src/data/environments.ts` (size, light, odds, hiding places, scenery), its species in `species.ts`, its
prizes in `rewards.ts` and a bridge. A new kind of hiding place also needs a case in `src/view/spots.ts`.

## Prepared, not built

- **Events** (meteor shower, weather, seasonal cats): `Game.modifiers` changes luck, mutations, size and income, for one place or all. An event adds one and takes it away. Limited species need a "when" on the species and a rule for the Catdex, so that nobody misses one for good.
- **Daily and weekly goals**: `Game.on` reports every find, purchase and prize, which is what goals count.
- **Shop for real money**: cosmetics only (decoration packs, accessories, effects). It would add to `state.decor` or a new list, never to odds. No paid random boxes.
- **Visiting friends**: a sanctuary is the placed decorations plus the active cats, about 200 characters. No stealing, ever.

## Meta Horizon

Not started. What is known now:

- `src/data` and `src/core` are plain TypeScript without browser code.
- A save with 800 cats is under the 10,000 characters a Horizon player variable can hold; a test keeps it so. Saving there has to happen on the server, behind the `SaveStore` interface.
- Look at again for the port: the fur (drawn in layers by a custom shader), the mutation shaders, and the reveal that darkens the world with a second drawing pass. None has been tried in Horizon Studio.
- The interface keeps clear of the edges with safe areas; Horizon's own buttons at the top still need checking on a phone.
- Follow the team's `horizon-port` skill.
