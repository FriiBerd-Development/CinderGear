# Changelog

## 8

- 8 new soundtracks: hub theme, game-over theme, Kid NOVA's own theme (plays while NOVA is equipped), and a B-side for each biome (floors 6-10 of every 10).

**New**
- **Hub** (`H` or the HUB button on the title screen): daily run, endless mode, boss rush, mutators, stats, achievements and cosmetics.
- **Daily run:** one seed and one forced mutator per date. Your best result per day is recorded.
- **Mutators:** optional run modifiers, each raising shard rewards by 25%.
- **Endless mode:** continue past floor 50 with scaling bosses. Does not touch your best floor or checkpoints.
- **Boss rush:** fight only the boss floors, with a shop after each boss.
- **Lifetime stats, achievements and cosmetic flames and trails.**
- **Run recap** on the game-over and win screens.
- **Tutorial floor** (once completed it is saved and gives an achievement).
- **Custom campaigns:** chain Map Lab maps into a campaign, with `CGC1:` share codes.
- **4 new enemies** (frostling, arcer, cinderling, wraith), **3 new flames** (prism, leech, tempest) and **3 new mission types**.

**Changes**
- **Ricochet** upgrade: fireballs bounce off walls twice. Kid NOVA's shots bounce four times.
- **Kid NOVA** (100,000 shards): an adult-looking character with long dark messy hair, pale face and a dark jacket. Takes 97% less damage, never loses fuel passively, regains 6 fuel per second, +600 max fuel, 35% faster, 5x damage, 2x fire rate, piercing and split shots.
- New console commands `SETSHARDS <N>` and `SETGEMS <N>` set your shards and your current gems exactly; `SHARDS <N>` (type it in the debug console, Tab during a run) adds shards for testing.
- **Better touch controls:** a right-hand aim stick (flick = shot, hold = charged blast, with a dotted aim guide) replaces the FIRE button. Back, Retry and Quit buttons appear on menus, end screens and the pause screen. Save, Settings and Debug move to the top on touch devices, the layout respects phone notches, the title shows touch hints, and getting hurt vibrates the phone.
- **Economy rebalance:** gems are far scarcer. Enemies drop one about 14% of the time (elites always), floors hold 3 + floor/8 loose gems, crates give 2, bosses 5, shrines 8-10 (was 15-20), rerolls cost 5, and the GEMS mission is capped at 6 and never asks for more gems than the floor holds.
- **37 new shop upgrades** (51 total): Overclock, Long Barrel, Heavy Slag, Lucky Spark, Executioner, Rear Vent, Wide Bore, Quick Charge, Twin Blast, Concussion, Ash Plating, Long Grace, Ember Heart, Scavenger, Ember Keeper, Scorched Skin, First Aegis, Last Stand, Slow Burn, Runner Soles, Long Dash, Quick Recovery, Ram Plating, Phase Step, Haggler, Loaded Dice, Prospector, Lucky Coin, Bounty Hunter, Boss Tithe, Floor Feed, Interest, Flame Nova, Static Shock, Adrenaline and Vacuum.
- Brine Aqueducts (floors 11-20) now has a snow floor, so it no longer blends into the walls.

**Fixes**
- A damaged or hand-edited save in localStorage no longer blocks the game or crashes the Map Lab. Bad fields are repaired on load.
- `Tab` no longer steals focus from the debug console.

## 7

**New**
- **Full map:** `V` opens the whole explored floor (exit, beacons, key, you) and pauses the run. `V`, `N` or `Esc` closes it.
- **Fullscreen:** `F`, or a button in Settings.
- Both keys can be rebound in Settings. `F` and `V` can no longer be assigned to other actions.

**Changes**
- **Dash** goes toward the pointer, even while you hold a move key the other way. With no pointer on the canvas it falls back to the move keys.
- The Map Lab opens from a **MAP LAB** button on the title screen. The bottom-left Map Lab and Simplified Map Editor buttons are removed.
- Builder top bar: no more overlapping text. The right side shows `MAP OK` or the error count, and the first error appears below the bar.

**Fixes**
- Map generation: sealed one-tile pockets are walled off, and gems, embers or enemies placed in unreachable spots are removed. Secret vaults stay sealed on purpose.

## 6.9 (2026-12-01)

**Map Builder and Map Lab**
- **Map Builder:** a new button on the title screen (or press `B`) drops you into a real floor as a ghost. There are no monsters, you fly through walls, and the whole floor is lit. Click to place blocks, enemies, gems, beacons, the ritual circle, the player start and the exit; right-click erases. Press `V` for a full-map view and click it to jump anywhere. Dots show where the hidden enemies will be.
- **Map Lab:** a panel for the generator settings (seed, floor, rooms, water, clutter, enemy density, danger, boss arena, shrines, missions), with tile painting, rectangle, outline and fill tools, undo, and a live check that the exit and every mission can be reached.
- 30 map slots, `CGM1:` share codes and `.cindergear` map files.
- Play-test any map. Play-tests and the builder never change your shards, checkpoints or best floor. `B` on the pause or end screen returns to the builder or Lab.

**Menus**
- Shop: click a trinket to buy it, and hover to select. Click reroll or descend the same way.
- A flame-arrow cursor in menus (the crosshair stays in play).

**Settings and accessibility**
- Key rebinding for movement, shoot, dash, use, pause, map and missions.
- Difficulty: Story, Normal or Brutal.
- Reduce motion (on by default if your system asks for it), larger panel text, focus outlines, `Esc` closes panels.
- Touch layout: button size and a left-handed layout.

**Combat**
- Boss attacks now have their own warnings: aim lines for the spread, a dotted line and landing marker for the charge, and an expanding ring for the radial volley.

**Repo**
- Labels, milestones and a PR auto-labeler. Screenshots in the README.

## 6.57

- New enemies: the sapper (a bomb-walker that explodes) and the summoner (a caster that spawns clockwork minions).
- New missions: elite hunts and a ritual circle you must hold while waves come.
- Settings button: volume sliders, screen shake and cutscene-flash toggles, and touch mode.
- Touch controls: a stick plus Fire, Dash, Use, OK, Map and Pause buttons. Not tested on a real phone yet.
- `.cindergear` save files: download and load your progress from the Save panel.
- A* pathfinding lines drawn as real lines in the debug view.
- Bug fixes, such as the FPS counter always showing 60 FPS.

## 6.0

- 100x100 tile floors with rooms, corridors, vaults, water and hazards.
- Missions on every floor that gate the key, and much harder difficulty.
- Anime-style boss intros and cutscenes.
- The `DEBUG` console command and plain-text debug panel.
- A* pathfinding for enemies.
