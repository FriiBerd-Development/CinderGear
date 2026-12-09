# CinderGear development history

A record of what has been built and changed with Claude's help, from earlier sessions up to this one. Versions are numbered by the maintainer in the README; items below are grouped by session and by theme, not by version number.

## Earlier sessions (before December 2026)

Recorded from what was shared at the time, so some detail is thin.

- CinderGear is a single self-contained `index.html` (HTML canvas, 256x224 logical resolution), served from `main` through GitHub Pages, MIT licensed.
- Workflow: work lands on `dev-testing`, then goes to `main`.
- Requested earlier: an in-world Map Builder (ghost mode that flies through walls and shows the full map, opened from a title-screen button) and shop trinkets that can be bought with the mouse cursor, with a custom cursor in menus.
- By the start of December the README listed the game as version 6.9, with version 7 planned. The 7 changelog entry was still undated.

## Session of 2 December 2026: audit and the "v8" feature drop

**Audit.** The whole game was read and tested headlessly. No crashes over 50 floors, and every floor was reachable. One real bug was found: a damaged or hand-edited save in `localStorage` could stop the game from loading or crash the Map Lab.

**Fixes**
- Saves are repaired on load (types forced for bank, best floor, unlocked flames, selection, lore, maps and checkpoints), and saved maps are sanitised.
- `Tab` only opens the debug console during a run, and the debug label no longer says "(Tab)".

**New features (all on `dev-testing`, later merged to `main`)**
- **Hub** (`H` or the MORE button on the title screen): daily run, endless, boss rush, mutators, stats, achievements and cosmetics.
- **Daily run:** a seed and one forced mutator per date, with the best result recorded per day.
- **Mutators:** optional run modifiers (glass, no dash, swarm, starved, iron, pricey), each raising shard rewards by 25%.
- **Endless mode:** continue past floor 50 with scaling bosses, without touching best floor or checkpoints.
- **Boss rush:** only the boss floors (5, 10, ... 50), with a shop and a starter kit between bosses.
- **Run recap** on the game-over and win screens, plus lifetime stats.
- **Achievements** (16) and **cosmetics** (shot colours and trails) unlocked by them.
- **Tutorial floor:** guided steps, saved once completed, with an achievement.
- **Custom campaigns:** chain Map Lab maps into a campaign with a shop between maps and `CGC1:` share codes.
- **Three new flames:** prism (split shots), leech (siphon) and tempest (fast fire).
- **Four biome enemies:** frostling (floors 11+), arcer (21+), cinderling (31+) and wraith (41+), with new sprites and AI. Boss scaling continues past floor 50.
- **Three new mission types:** combo, ember and dash-hit.
- **Docs:** README and CHANGELOG updated.

**Gamepad support, then removed.** Gamepad support with an on-screen menu cursor was built and tested with a simulated controller. A Switch Pro Controller seen by the browser as a generic "Wireless Gamepad" with non-standard axes never produced usable stick input, and an early version of the menu cursor briefly overrode the real mouse (fixed). At the maintainer's request gamepad support was removed from `dev-testing` and `main`.

## Session of 3 to 4 December 2026: polish and economy

- **Snow floor** for the second biome (floors 11 to 20), so it stands apart from the blue brick walls.
- **Tutorial banner** moved to the bottom of the screen so it no longer covers the mission list; its hint now says the list is on the left; the mode tag no longer overlaps the exit box.
- **Merge conflict fix:** `main` was merged into `dev-testing` so the open pull request could merge.
- **Economy rebalance:** gems were far too plentiful (about 60 or more per floor against prices of 5 to 12). Enemy drops, loose gems, crates, bosses and shrines were all cut, rerolls rose to 5 gems, and the GEMS mission is capped and never asks for more gems than the floor holds. After feedback that it was too tight, supply was raised again: enemies drop a gem about 14% of the time (elites always), floors hold 3 + floor/8 loose gems, crates give 2, bosses 5 and shrines 8 to 10. All values sit in one `ECON` line.
- **36 new shop upgrades** (50 in total), all with real effects:
  Overclock, Long Barrel, Heavy Slag, Lucky Spark, Executioner, Rear Vent, Wide Bore, Quick Charge, Twin Blast, Concussion, Ash Plating, Long Grace, Ember Heart, Scavenger, Ember Keeper, Scorched Skin, First Aegis, Last Stand, Slow Burn, Runner Soles, Long Dash, Quick Recovery, Ram Plating, Phase Step, Haggler, Loaded Dice, Prospector, Lucky Coin, Bounty Hunter, Boss Tithe, Floor Feed, Interest, Flame Nova, Static Shock, Adrenaline and Vacuum.
- A play-test sweep gave this improvement list: stale "V7" label, two loading screens, a hard-to-skip prologue, utility buttons covering title text, noisy fog dither, minimap covering play area and a quiet first floor. Only some of those were acted on; the rest are still open (see below).

## Session of 7 to 9 December 2026: mobile controls

- **Aim stick:** a right-hand stick replaces the FIRE button. Dragging sets the aim direction, a quick flick fires one shot, holding charges a blast and releasing fires it, and a dotted guide shows where it will go. Tested with simulated touch input.
- **Menu buttons on touch:** Back, Retry and Quit appear on menus, shops, end screens and the pause screen, so the game can be restarted and left without a keyboard. The Dash button hides while in menus.
- **Layout:** Save, Settings and Debug buttons move to the top on touch devices so they no longer overlap the controls; the controls respect phone notches and safe areas; page scrolling and double-tap zoom are suppressed.
- **Touch hints** on the title screen replace the keyboard controls, and getting hit vibrates the phone.
- **Merge:** the maintainer's commits on `dev-testing` (README tools section and PR merges) were merged in before pushing.

## Session of 9 December 2026: Kid NOVA

- Added the **Kid NOVA** flame for 100,000 shards: an adult-looking character sprite (long dark messy hair, pale face, dark jacket) with near-invincibility, huge fuel pool, no passive drain, fast regen, high speed and damage.
- Added a `SHARDS <N>` console command for testing.
- Found that a save with 11K shards could not buy anything because all eight existing flames were already owned.

## Still open

- `CONTRIBUTING.md` milestone list is out of date.
- CI only syntax-checks the script; a headless smoke test would catch save and gameplay regressions.
- Title and loading screens still say "V7"; there are still two loading screens before a first run; the prologue can only be skipped with Escape and has no hint saying so.
- Unexplored areas are drawn as dithered noise; the minimap covers part of the play area.
- Mobile: tested only in a desktop browser with simulated touch and emulated phone sizes, never on a real phone. Map Lab and Settings are normal web page panels and can be awkward on small screens.
- Several shop upgrades share an icon letter, and the top HUD only fits about a dozen owned-upgrade icons (the pause screen shows all of them).
- No gamepad support (removed).
