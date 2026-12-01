# Contributing to CinderGear

Thanks for helping with CINDERGEAR: ABYSSAL DESCENT! This guide explains how to contribute.

## What we welcome

- **Bug fixes:** crashes, broken floors, unwinnable missions, visual glitches
- **Balance changes:** difficulty, enemy stats, damage and fuel tuning
- **New content:** enemies, bosses, mission types, cutscenes, biomes
- **Performance and tooling:** speed-ups, the `DEBUG` panel, tests, CI

If you plan a big change, open an issue first so we can agree on it before you spend the time.

## Branches and workflow

- `main` is the stable, live version. GitHub Pages is served from it. Please don't open pull requests against it.
- `dev-testing` is where all pull requests go. Changes are tested there first.
- The maintainer reviews and merges every pull request, then merges `dev-testing` into `main` once it has been tested.

Steps:

1. Fork the repo.
2. Create a branch from `dev-testing`.
3. Make your change in `index.html`.
4. Test it (see below).
5. Open a pull request **targeting `dev-testing`** and fill in the template.

## Code rules

Please keep to these so the game stays easy to run and share:

- **One HTML file.** Everything lives in `index.html`. No build step, no libraries and no external asset files.
- **Works offline.** No external network calls, fonts, scripts or analytics.
- **Keep the style.** New art and UI must use the existing PICO-8 palette and pixel look. Sprites are drawn in code, like the rest of the game.
- **Keep saves compatible.** Don't break existing `localStorage` saves. If you add save fields, give them safe defaults so older saves still load.
- **Keep the debug tools working.** If you add a new system, consider adding a row to the `DEBUG` panel for it.

## Testing

Before opening a pull request:

1. Open `index.html` in a browser.
2. Play the floors your change affects. The `DEBUG` panel can warp you to any floor (type `DEBUG` in the console or press `F1`).
3. Check the browser console (press `F12`) for errors.
4. Check the `DEBUG` panel for performance problems, such as a drop in FPS or a rise in frame time.
5. Make sure the game still loads from the title screen and a new run still starts.

In your pull request, list what you tested and on which floors.

## Reporting bugs

Use the issue templates. For a bug, include:

- the floor number
- the run seed (shown in the `DEBUG` panel)
- steps to reproduce
- your browser and device

The same seed always generates the same floors, so a seed lets us reproduce your bug.

## Balance feedback

If something feels too hard, too easy or unfair, use the Balance feedback template. Say which floor, enemy, boss or mission it is, and what you'd change.

## Pull request checklist

- [ ] Targets `dev-testing`
- [ ] Tested in a browser with no console errors
- [ ] Still a single self-contained `index.html`
- [ ] No external network calls
- [ ] Matches the existing art style
- [ ] Existing saves still load
- [ ] Description explains what changed and why

## License

By contributing, you agree that your contributions will be released under the project's [MIT License](LICENCE.md).

## Labels and milestones

Issues and pull requests use a few label groups:

- **type:** `bug`, `enhancement`, `type: feature`, `type: polish`, `type: refactor`, `type: performance`, `balance`, `documentation`
- **area:** `area: map-lab`, `area: generator`, `area: enemies`, `area: ui`, `area: audio`, `area: saves`, `area: controls`, `area: ci`
- **priority:** `priority: high`, `priority: medium`, `priority: low`
- **status:** `status: needs testing` (on `dev-testing`, waiting for a hand test), `status: blocked`, `status: needs info`

Milestones group work into releases: v6.1 (Map Lab polish), v6.2 (controls and accessibility), v6.3 (balance pass), and Backlog for undated ideas. New contributors can start with `good first issue`.
