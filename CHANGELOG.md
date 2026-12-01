# Changelog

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
