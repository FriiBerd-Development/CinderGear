# CINDERGEAR

A retro action-roguelite in a single HTML file. You are **Unit-09**, the last living spark in a frozen citadel. Descend 50 floors, burn through the Council's machines, and rekindle the world.

<p align="center">
  <a href="https://cindergear.github.io/">
    <img src="https://badgen.net/badge/CinderGear/Website/orange" alt="Play Now">
  </a>
  <a href="https://github.com/friiberd-development/CinderGear/releases">
    <img src="https://badgen.net/github/release/friiberd-development/CinderGear" alt="Latest Release">
  </a>
  <a href="https://github.com/friiberd-development/CinderGear/blob/main/LICENSE">
    <img src="https://badgen.net/github/license/friiberd-development/CinderGear" alt="License">
  </a>
</p>

> *Easy to learn, hard to master — levels get increasingly harder as you descend.*

| Platform | Link | Notes |
|---|---|---|
| **Windows** | [CinderGear-Setup.exe](https://github.com/FriiBerd-Development/CinderGear/releases/latest/download/CinderGear-Setup.exe) | Auto-updates · [Setup guide](#windows-app) |
| **Linux** | [AppImage](https://github.com/FriiBerd-Development/CinderGear/releases/latest/download/CinderGear-linux-x64.AppImage) · [.deb](https://github.com/FriiBerd-Development/CinderGear/releases/latest/download/CinderGear-linux-x64.deb) | Auto-updates · [Setup guide](#linux-app) |

<p align="center">
  <img src="docs/screenshots/play.png" width="380" alt="Gameplay on floor 8">
  <img src="docs/screenshots/shop.png" width="380" alt="The Tinker Shop">
</p>

---

## Current Version: CinderGear V11 + 36 Flames

### Patch Notes

**New**
- **28 new flames:** Fire, Special, Liquid and Gas flames, 36 in total. Each one has its own stats, look, shot style and glowing aura.
- **Abilities:** Every flame has 3 abilities: Skill (key 1), Utility (key 2) and Ultimate (key 3). Click the bar at the bottom of the screen to use them with the mouse. Ultimates charge as you fight.
- **Status effects and damage types:** Burn, freeze, shock, poison, stun and more. Enemies react to what hits them.
- **Duo combos:** In LAN co-op, certain flame pairs trigger a big shared bonus on the same target.
- **Roguelike mode:** 15 levels, one life, fast runs.
- **Fast Paced mode:** Quick arenas with no waiting around.

**Redesigned Start Screen**
- Title with two big buttons: Singleplayer and Multiplayer, plus a Quit button.
- A character select screen with stats and ability names. Pick Normal, Rogue or Fast there (press Q to switch). Multiplayer is LAN co-op.

**Changes**
- A short Friiberd Games splash now plays when the game opens. Press any key to skip it.
- Touch controls are removed. CinderGear is now a desktop game.
- The browser version is gone. Download the app for Windows or Linux instead.
- The second player in LAN co-op can now aim and shoot with the mouse.

---

## Features

- **50 floors:** Each is a `100×100` tile open world with rooms, corridors, vaults, water, and hazards.
- **Floor missions:** Defeat monsters, light beacons, collect gems, blow up barrels, or burn targets to unlock the key and reach the exit.
- **Bosses every 5 floors:** Each with an anime-style intro cutscene.
- **Fire-based combat:** Charged shots, elemental tiles, explosive barrels, steam, and arc-water.
- **Smart enemies:** A* pathfinding, patrol/hunt/lunge behaviors, telegraphed attacks, elites, and reinforcement waves.
- **Escalating difficulty:** Story, Normal, and Brutal modes.
- **Progression tools:** Shops, shrines, upgrades between floors, scout radar, and a fog-of-war minimap.
- **Seeded floors:** The same seed always generates the same layout.
- **Custom maps:** Build, share, play-test, or chain maps into a campaign.
- **Extra run modes:** Daily seeded run, endless, boss rush, and optional mutators.
- **LAN co-op:** Two-player multiplayer in the desktop app.
- **Tutorial floor:** Included for new players.
- **Zero external assets:** Chiptune audio and a PICO-8 style palette, all generated in code.

---

## Controls

| Key | Action |
|---|---|
| `WASD` / Arrow keys | Move |
| Mouse | Aim |
| Click / Hold | Shoot (hold to charge a stronger shot) |
| `Space` / Right-click | Dash toward the pointer |
| `E` | Interact |
| `N` | Toggle minimap |
| `V` | Full map of the explored floor (pauses the run) |
| `F` | Toggle fullscreen (also in Settings) |
| `T` | Toggle mission list |
| `L` | Lore book |
| `Esc` | Pause |
| `H` | Hub (daily run, endless, boss rush, mutators, stats, achievements, cosmetics) |
| `F1` | Debug panel |

*Move, shoot, dash, interact, pause, minimap, full map, fullscreen, and missions can be rebound in **Settings**.*

---

## LAN Co-op

Requires the **desktop app** (Windows or Linux) on both PCs on the same Wi-Fi or local network. The web version does not support multiplayer.

**Host**
1. Go to **Title Screen → Multiplayer → Host a game**.
2. Set a password and press **Start hosting** to get a 12-digit code. Allow the app through your firewall if Windows prompts you.
3. Share the code and password with your partner and keep the window open until they connect. The run starts automatically.

**Join**
1. Go to **Title Screen → Multiplayer → Join a game**.
2. Enter the host's 12-digit code and password, then press **Connect**.

Both players use the standard controls on their own PCs with their chosen flames. The host runs the simulation, manages shop/game-over screens, and sets the pace (the guest may feel slight latency on slow networks). Guests can leave with `Esc`.

*Troubleshooting:* Verify both devices are on the same network (not a guest Wi-Fi with device isolation), the host is still waiting, and the code/password match.

---

## Map Builder & Map Lab

### Map Builder
Click **MAP BUILDER** on the title screen (or press `B`) to edit directly on a lit, monster-free floor:
- Fly through walls with `WASD` (hold `Shift` for speed).
- Pick items in the left bar, left-click to place, right-click to erase.
- Supports blocks, shapes (rectangle, outline, fill), enemies, player start, exit, gems, beacons, and the ritual circle.
- Press `V` to open the full map and click to jump; press `H` to hide enemy markers.
- **Test** plays the map; **Save map** stores it in one of 30 slots; `Esc` returns to the Map Lab.

### Map Lab
Click **MAP LAB** on the title screen, select **Back to Lab** in the builder, or type `LAB` in the console:
- Tune generator settings: seed, floor (biome/enemy strength), rooms, water, clutter, enemy density, danger, boss arena, shrines, and mission types.
- Hand-edit on a top-down preview with undo support.
- Live reachability check ensures the exit and every mission are completable.
- 30 save slots, `CGM1:` share codes, and import/export via `.cindergear` files.
- **Play-test** never affects your shards, checkpoints, or best floor. Press `B` on the pause/end screen to return.

---

## Installation & Saves

### Saves
- **Browser:** Stored in `localStorage`. Use **Save** to export a `.cindergear` file or text code for backups/transfers. (Map files are imported separately via Map Lab.)
- **Desktop:** Stored directly in a `.cindergear` file (paths below).

### Windows App
1. Download `CinderGear-Setup.exe` from the [latest release](https://github.com/FriiBerd-Development/CinderGear/releases/latest) and run it.
2. *(Optional)* To transfer browser progress, export a `.cindergear` file using **Save**, then select it on the installer's import page (click **?** for steps).
3. Choose **Just me** (no admin required) or **All users** (requires admin).

Progress saves to the imported file or `%APPDATA%\CinderGear\save.cindergear` (a one-time `.backup` is created alongside it). The app fetches the latest release on startup and falls back to the cached copy when offline.

> **Note:** Releases are not code-signed yet, so Windows may display a warning — click **More info → Run anyway**. See the [Code Signing Policy](#code-signing-policy). Maintainer details are in [installer/README.md](installer/README.md).

### Linux App
1. Download `CinderGear-linux-x64.AppImage` (any distro) or `CinderGear-linux-x64.deb` (Debian/Ubuntu/Mint) from the [latest release](https://github.com/FriiBerd-Development/CinderGear/releases/latest).
2. Run the package:
   ```bash
   # AppImage
   chmod +x CinderGear-linux-x64.AppImage
   ./CinderGear-linux-x64.AppImage

   # .deb
   sudo apt install ./CinderGear-linux-x64.deb
