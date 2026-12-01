# CINDERGEAR: ABYSSAL DESCENT

A retro action-roguelite in a single HTML file. You are **Unit-09**, the last living spark in a frozen citadel. Descend 50 floors, burn through the Council's machines and rekindle the world.

**Play it:** [Press Here](https://friiberd-development.github.io/CinderGear/)

No install, no build step, no backend. Everything is in `index.html`.

# Current Version: CinderGear 6.57
Patch notes:
1. Enemies: the sapper (a bomb-walker that explodes) and the summoner (a caster that spawns clockwork minions).
2. Missions: elite hunts and a ritual circle you must hold while waves come.
3. Settings button (bottom left): volume sliders, screen shake and cutscene-flash toggles, and touch mode.
4. Touch controls: a stick plus Fire, Dash, Use, OK, Map and Pause buttons. I checked how they look, but haven't used them on a real phone.
5. .cindergear files: the Save panel downloads and loads them for saves, and the format already has room for maps.
6. General bug fixes, such as FPS counter always showing 60 FPS

## NEXT VERSION: CinderGear 7
(possible earlier versions are possible in case bugs are found)

## Screenshots

![Title screen](docs/screenshots/title.png)
![Gameplay on floor 8](docs/screenshots/play.png)
![Map Lab](docs/screenshots/lab.png)
![Simplified map editor](docs/screenshots/simple.png)

## Features

- **50 floors**, each a 100x100 tile open world with rooms, corridors, vaults, water and hazards
- **Missions on every floor**, such as "defeat 9 monsters", light the beacons, collect gems, blow up barrels or burn things. Finish them to unlock the key, then reach the exit
- **Boss every 5 floors**, each with an anime-style intro cutscene
- **Anime cutscenes:** speed lines, flashes, screen shake and sound-effect lettering
- **Fire-based combat:** charged shots, elemental tiles, explosive barrels, steam and arc-water
- **Enemies that think:** A* pathfinding, patrol / hunt / lunge behaviours, telegraphed attacks, elites and reinforcement waves
- **Difficulty that climbs:** enemy count, speed, aggression and damage all grow with depth
- **Shops, shrines and upgrades** between floors, plus a scout radar and a fog-of-war minimap
- **Seeded floors:** the same seed always generates the same floors
- **Chiptune audio and a PICO-8 style palette**, all generated in code. There are no external assets

## Controls

| Key | Action |
|---|---|
| `WASD` / arrow keys | Move |
| Mouse | Aim |
| Click / hold | Shoot (hold to charge a stronger shot) |
| `E` | Interact |
| `N` | Toggle minimap |
| `T` | Toggle mission list |
| `Esc` | Pause |
| `F1` | Debug panel |

## Debug panel

Type `DEBUG` in the in-game console (or press `F1`) to open a plain-text diagnostics panel:

- FPS, 1% lows, frame time, update and render time
- Main-thread busy % (an estimate; browsers can't read true CPU use), event-loop lag and JS heap
- Live graphs of the last 30 seconds
- Entity counts, A* stats, world and run info, and browser details
- Cheat toggles and instant actions
- Any row can be pinned so it stays on screen

## Saves

Progress is saved by default in `localStorage` but now allows **exporting your saves to a `.cindergear` file**


## Settings

The **Settings** button has volume sliders, a difficulty choice (Story, Normal, Brutal), reduce-motion and larger-text options, touch layout options (size and left-handed), and **key rebinding** for movement, shoot, dash, use, pause, map and missions. Esc closes any panel.

## Map Lab

Press the **Map Lab** button (bottom left) or type `LAB` in the console. You can:

- tweak the generator: seed, floor (biome and enemy strength), rooms, water, clutter, enemy density, danger, boss arena, shrines and which missions appear;
- hand-edit the result: paint tiles, move the spawn and exit, place or erase enemies (including elites), gems, beacons and the ritual circle;
- see a live check that the exit is reachable and every mission can be done;
- keep up to 30 maps, share one as a short `CGM1:` code, or download them as a `.cindergear` file and import them elsewhere;
- **Play-test** a map. Play-tests never touch your shards, checkpoints or best floor. Press `B` on the pause or end screen to return to the Lab.

## Run locally

1. Download `index.html`
2. Double-click it, or open it in any modern browser

## Host your own copy

1. Fork or create a public repo and upload `index.html` to the top level
2. Go to **Settings > Pages**, set the source to the `main` branch and `/ (root)`, then save
3. Visit `https://YOURORG.github.io/REPONAME/`

## Browser support

Any recent desktop browser (Chrome, Edge, Firefox, Safari) with HTML5 canvas and WebAudio. 
**Mobile support has been introduced!**

## Tech notes

- Single self-contained file with no dependencies
- 256x224 canvas scaled up with pixelated rendering
- Fixed-timestep game loop
- Procedural sprites and a bitmap font
- Windowed tile updates and enemy dormancy keep the 100x100 maps fast

## Contributing

This is an open-source project and contributions are welcome.

**Workflow:** `main` is the stable, live version (GitHub Pages is served from it). All pull requests go to the **`dev-testing`** branch. Changes are tested there, then merged into `main` by a maintainer.

1. Fork the repo and create a branch from `dev-testing`
2. Make your change in `index.html` and test it in a browser, using the `DEBUG` panel for performance
3. Open a pull request **targeting `dev-testing`**, describing what you changed and why

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide.

Bug reports and balance feedback are welcome as issues. If you report a bug, include the floor number and the seed (shown in the `DEBUG` panel) so it can be reproduced.

## License

Released under the [MIT License](LICENCE.md). You can use, modify and share the game freely, as long as the license notice stays with it.
