# CINDERGEAR

A retro action-roguelite in a single HTML file. You are **Unit-09**, the last living spark in a frozen citadel. Descend 50 floors, burn through the Council's machines and rekindle the world.

**Levels get increasingly harder, we put a lot of effort into making this easy to learn, hard to master!**

**Play it:** [Press Here](https://friiberd-development.github.io/CinderGear/)

No install, no build step, no backend. Everything is in `index.html`.


# Current Version: CinderGear 7

Patch notes:
1. **Full map:** press `V` during a run to see the whole explored floor with the exit, beacons, key and you. It pauses the run.
2. **Fullscreen:** press `F`, or use the button in Settings.
3. **Dash** now always goes where the pointer is aiming. Without a pointer (keyboard or touch) it uses your move keys.
4. **Map generation:** sealed one-tile pockets are walled off, so no gems or enemies end up where you can't reach.
5. **Map Lab** is now a **MAP LAB** button on the title screen, next to **MAP BUILDER**. The two bottom-left buttons are gone.
6. **Builder:** the top bar no longer overlaps. It shows `MAP OK` or the error count, with the first error underneath.

Full history in [CHANGELOG.md](CHANGELOG.md).

## NEXT VERSION: CinderGear 8
(earlier versions are possible if bugs are found)

## Features

- **50 floors**, each a 100x100 tile open world with rooms, corridors, vaults, water and hazards
- **Missions on every floor**, such as "defeat 9 monsters", light the beacons, collect gems, blow up barrels or burn things. Finish them to unlock the key, then reach the exit
- **Boss every 5 floors**, each with an anime-style intro cutscene
- **Fire-based combat:** charged shots, elemental tiles, explosive barrels, steam and arc-water
- **Enemies that think:** A* pathfinding, patrol / hunt / lunge behaviours, telegraphed attacks, elites and reinforcement waves
- **Difficulty that climbs** with depth, with a Story / Normal / Brutal setting
- **Shops, shrines and upgrades** between floors, plus a scout radar and a fog-of-war minimap
- **Seeded floors:** the same seed always generates the same floors
- **Your own maps:** build, share and play-test them in the game, or chain them into a campaign
- **Run modes:** daily seeded run, endless, boss rush and optional mutators
- **Gamepad support** and a tutorial floor
- **Chiptune audio and a PICO-8 style palette**, all generated in code. There are no external assets

## ScreenShots
<p>
<img src="docs/screenshots/play.png" width="300" alt="Gameplay on floor 8">
<img src="docs/screenshots/shop.png" width="300" alt="The Tinker Shop">
</p>




## Controls

| Key | Action |
|---|---|
| `WASD` / arrow keys | Move |
| Mouse | Aim |
| Click / hold | Shoot (hold to charge a stronger shot) |
| `Space` / right-click | Dash, in the direction the pointer is aiming |
| `E` | Interact |
| `N` | Toggle minimap |
| `V` | Full map of the explored floor (pauses the run) |
| `F` | Fullscreen (also in Settings) |
| `T` | Toggle mission list |
| `L` | Lore book |
| `Esc` | Pause |
| `H` | Hub (title screen): daily run, endless, boss rush, mutators, stats, achievements, cosmetics |
| `F1` | Debug panel |

Gamepad: left stick moves, right stick aims, R/ZR fire. In menus the left stick moves an on-screen cursor and A clicks.

Move, shoot, dash, use, pause, map, full map, fullscreen and missions can be rebound in **Settings**.

## Map Builder

Click **MAP BUILDER** on the title screen (or press `B`). You become a ghost on a real floor:

- no monsters, the whole floor is lit, and you fly through walls with `WASD` (hold `Shift` to go faster);
- pick an item in the left bar, then click the map. Right-click erases;
- blocks, shapes (rectangle, outline, fill), enemies, the player start, the exit, gems, beacons and the ritual circle;
- `V` opens the full map, and clicking it jumps you there. `H` hides the enemy markers;
- **Test** plays the map. **Save map** keeps it in one of 30 slots. `Esc` goes back to the Map Lab.

## Map Lab

Click **MAP LAB** on the title screen, use **Back to Lab** in the builder, or type `LAB` in the console:

- generator settings: seed, floor (biome and enemy strength), rooms, water, clutter, enemy density, danger, boss arena, shrines and which missions appear;
- the same hand-editing tools on a top-down preview, with undo;
- a live check that the exit is reachable and every mission can be done;
- 30 slots, `CGM1:` share codes, and `.cindergear` files you can download and import;
- **Play-test** never touches your shards, checkpoints or best floor. Press `B` on the pause or end screen to come back.

## Saves

Progress is saved in `localStorage`. The **Save** button exports it to a `.cindergear` file (or a text code) so you can back it up or move to another device. Map files are separate: import them from the Map Lab.

## Settings

Volume sliders, difficulty, screen shake and flash toggles, reduce motion, larger panel text, touch controls (auto, on, off), touch button size, a left-handed touch layout and key rebinding. `Esc` closes any panel.

## Debug panel

Type `DEBUG` in the in-game console (or press `F1`) to open a plain-text diagnostics panel:

- FPS, 1% lows, frame time, update and render time
- Main-thread busy % (an estimate; browsers can't read true CPU use), event-loop lag and JS heap
- Live graphs of the last 30 seconds
- Entity counts, A* stats, world and run info, and browser details
- Cheat toggles and instant actions
- Any row can be pinned so it stays on screen

## Run locally

1. Download `index.html`
2. Double-click it, or open it in any modern browser

## Host your own copy

1. Fork or create a public repo and upload `index.html` to the top level
2. Go to **Settings > Pages**, set the source to the `main` branch and `/ (root)`, then save
3. Visit `https://YOURORG.github.io/REPONAME/`

## Browser support

Any recent desktop browser (Chrome, Edge, Firefox, Safari) with HTML5 canvas and WebAudio. Touch controls exist for phones and tablets, but have only been tried in an emulator.

## Tech notes

- Single self-contained file with no dependencies
- 256x224 canvas scaled up with pixelated rendering
- Fixed-timestep game loop
- Procedural sprites and a bitmap font
- Windowed tile updates and enemy dormancy keep the 100x100 maps fast

## AI use
We allow Artificial intelligence to be used in our projects, as a bug fixer or to rearrange your code. We personally have used tools like Claude Sonnet 5.5 to optimize our game for any device, add mobile controls and rename our variables. 
A few rules though:
1. Pull requests cannot be made by AI (and must respect our template)
2. We have the right to close a pull request because of excessive AI use

## Contributing

This is an open-source project and contributions are welcome.

**Workflow:** `main` is the stable, live version (GitHub Pages is served from it). All pull requests go to the **`dev-testing`** branch. Changes are tested there, then merged into `main` by a maintainer.

1. Fork the repo and create a branch from `dev-testing`
2. Make your change in `index.html` and test it in a browser, using the `DEBUG` panel for performance
3. Open a pull request **targeting `dev-testing`**, describing what you changed and why

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide. Bug reports and balance feedback are welcome as issues; include the floor number and the seed (shown in the `DEBUG` panel) so it can be reproduced.

## License

Released under the [MIT License](LICENCE.md). You can use, modify and share the game freely, as long as the license notice stays with it.
