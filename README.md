# CINDERGEAR

A retro action-roguelite in a single HTML file. You are **Unit-09**, the last living spark in a frozen citadel. Descend 50 floors, burn through the Council's machines and rekindle the world.

**Levels get increasingly harder, we put a lot of effort into making this easy to learn, hard to master!**

**Play it:** [Press Here](https://friiberd-development.github.io/CinderGear/)

**Windows app:** [Download CinderGear-Setup.exe](https://github.com/FriiBerd-Development/CinderGear/releases/latest/download/CinderGear-Setup.exe) (see [Windows app](#windows-app))

**Linux app:** [AppImage](https://github.com/FriiBerd-Development/CinderGear/releases/latest/download/CinderGear-linux-x64.AppImage) or [.deb](https://github.com/FriiBerd-Development/CinderGear/releases/latest/download/CinderGear-linux-x64.deb) (see [Linux app](#linux-app))

The web version needs no install, no build step and no backend. Everything is in `index.html`.

# Current Version: CinderGear V10 + Multiplayer

## Patch notes

**New**
- **LAN co-op (desktop app only):** play as a team of two over the same Wi-Fi or network. The host picks a password and gets a 12-digit code, and the friend enters the code and the password to join. See [LAN co-op](#lan-co-op).
- Both players share the floors, upgrades and shards, but each has their own fuel bar. A player who runs out of fuel is downed, and their partner can stand next to them for 2 seconds to revive them. The run only ends when both are down.
- Enemies are tougher in co-op and chase whichever player is closest.

**Redesigned title screen**
- A cleaner menu with Singleplayer and Multiplayer.
- Pick your flame from a grid on the right. Selecting a locked flame opens a popup with its price and your shard balance, so you can buy it right there.
- Builder, Map Lab and More are now small icons in the corner.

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
- **LAN co-op** for two players in the desktop app
- **Tutorial floor**
- **Chiptune audio and a PICO-8 style palette**, all generated in code. There are no external assets

## Screenshots
<p>
<img src="docs/screenshots/play.png" width="300" alt="Gameplay on floor 8">
<img src="docs/screenshots/shop.png" width="300" alt="The Tinker Shop">
</p>

## Helpful Tools: 
Diagram: [![Architecture diagram](https://gitdiagram.com/diagram-badge.svg)](https://gitdiagram.com/friiberd-development/cindergear?utm_source=readme&utm_medium=badge)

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

Move, shoot, dash, use, pause, map, full map, fullscreen and missions can be rebound in **Settings**.

## LAN co-op

Two players, same world, on the same Wi-Fi or network. It needs the **desktop app** (Windows or Linux) on both PCs; the web version doesn't have multiplayer.

**Host**
1. Title screen, **Multiplayer**, **Host a game**.
2. Pick a password and press **Start hosting**. A 12-digit code appears. If Windows asks about the firewall, press **Allow**.
3. Tell your friend the code and the password, and keep the window open until they join. The run starts on its own.

**Join**
1. Title screen, **Multiplayer**, **Join a game**.
2. Type the host's code and the password, then press **Connect**.

Player 1 (the host) uses the normal controls. Player 2 uses the same keys on their own PC and plays with their own flame. The host runs the game, so the guest feels a small delay on a slow network. Shop and game-over screens are controlled by the host. The guest can leave with `Esc`.

If it can't connect, check that you're on the same network (not a guest Wi-Fi that isolates devices), that the host is still waiting, and that the code and password are right.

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

In the browser, progress is saved in `localStorage`. The **Save** button exports it to a `.cindergear` file (or a text code) so you can back it up or move to another device. Map files are separate: import them from the Map Lab.

In the Windows app, progress is saved to a `.cindergear` file instead (see below).

## Windows app

1. Download `CinderGear-Setup.exe` from the [latest release](https://github.com/FriiBerd-Development/CinderGear/releases/latest) and run it.
2. To bring your progress from the web version, press **Save** in the browser, choose **Download .cindergear file**, then pick that file on the installer's import page (the **?** button shows these steps). You can skip this step.
3. Choose **Just me** (no admin needed) or **All users** (Windows asks for admin).

The app saves your progress to the imported file, or to `%APPDATA%\CinderGear\save.cindergear` if you imported none. The original file is also copied once to a `.backup` next to it. The app loads the game from the latest release each time it starts, so new versions arrive when a release is published. Offline, it uses the last copy it downloaded.

The installer isn't code-signed yet, so Windows may warn you: click **More info → Run anyway**. See the [Code signing policy](#code-signing-policy) and the [Privacy policy](#privacy-policy). Details for maintainers are in [installer/README.md](installer/README.md).

## Linux app

The web version already runs in any Linux browser. For a standalone window with the same auto-updating and save file as the Windows app:

1. Download `CinderGear-linux-x64.AppImage` (any distro) or `CinderGear-linux-x64.deb` (Debian, Ubuntu, Mint) from the [latest release](https://github.com/FriiBerd-Development/CinderGear/releases/latest).
2. **AppImage:** make it runnable and start it:

       chmod +x CinderGear-linux-x64.AppImage
       ./CinderGear-linux-x64.AppImage

   **.deb:** `sudo apt install ./CinderGear-linux-x64.deb`, then start CinderGear from your app menu.
3. Your progress is saved to `~/.config/CinderGear/save.cindergear`. To bring a save over from the web version, copy your exported `.cindergear` file to that path before the first launch.

Press **F11** for fullscreen. If an AppImage won't start, install FUSE 2 (`sudo apt install libfuse2`) or run it with `--appimage-extract-and-run`.

## Code signing policy

Status: we have applied to the [SignPath Foundation](https://signpath.org/) open-source program. Once the application is approved, the Windows installer (`CinderGear-Setup.exe`) in our [releases](https://github.com/FriiBerd-Development/CinderGear/releases) will be signed with free code signing provided by [SignPath.io](https://signpath.io/), certificate by [SignPath Foundation](https://signpath.org/). Until then, releases are unsigned and Windows may warn you.

Only builds made by our GitHub Actions workflow from the source in this repository are signed. The web version is not a signed program.

Team roles:

| Role | Who | What they may do |
|---|---|---|
| Authors | Contributors, through pull requests | Propose changes to the code |
| Reviewers | [theo-friiberd](https://github.com/theo-friiberd) | Review and merge pull requests |
| Approvers | [theo-friiberd](https://github.com/theo-friiberd) | Approve each release before it is signed |

All team members use multi-factor authentication on GitHub and on SignPath.

## Privacy policy

The full policy is in [PRIVACY.md](PRIVACY.md). In short:

The Windows app and the web version don't collect, store or send any personal information to us. Your progress stays on your device, in your browser or in your `.cindergear` file.

LAN co-op connects your PC straight to your friend's PC on your own network, and nothing goes through us.

Apart from that, the only network request the Windows app makes is downloading the game file (`index.html`) from this project's GitHub releases when it starts, so GitHub sees that request as it would for any download from its site. This program will not transfer any information to other networked systems unless specifically requested by the user or the person installing or operating it.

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

**Workflow:** `main` is the stable version (GitHub Pages is served from it). The Windows app only updates when a maintainer publishes a [release](https://github.com/FriiBerd-Development/CinderGear/releases). All pull requests go to the **`dev-testing`** branch. Changes are tested there, then merged into `main` by a maintainer.

1. Fork the repo and create a branch from `dev-testing`
2. Make your change in `index.html` and test it in a browser, using the `DEBUG` panel for performance
3. Open a pull request **targeting `dev-testing`**, describing what you changed and why

See [CONTRIBUTING.md](CONTRIBUTING.md) for the full guide. Bug reports and balance feedback are welcome as issues; include the floor number and the seed (shown in the `DEBUG` panel) so it can be reproduced.

