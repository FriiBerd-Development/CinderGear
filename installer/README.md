# CinderGear Windows app and installer

**Players:** download `CinderGear-Setup.exe` from the [latest release](https://github.com/FriiBerd-Development/CinderGear/releases/latest) and run it. You don't need Node.js or NSIS.

## How it works

- The installer offers to import a `.cindergear` save from the web version, then asks for a **Just me** install (no admin) or **All users** (Windows asks for admin).
- The app is the game in a window. Progress is saved to the imported `.cindergear` file, or to `%APPDATA%\CinderGear\save.cindergear` if none was imported.
- At each launch the app downloads `index.html` from the **latest GitHub release**, so the game only updates when a maintainer publishes a release. Offline, it uses the last copy it downloaded.
- The installer, icon and app code only change with a new `CinderGear-Setup.exe`.

## Publishing a release (maintainers)

1. Merge what you want to ship into `main`.
2. On GitHub, open **Releases → Draft a new release**.
3. Create a new tag such as `v8.0`, add a title and notes, and click **Publish release**.
4. A workflow then attaches `index.html` (about a minute) and `CinderGear-Setup.exe` (a few minutes) to the release. Check the **Actions** tab for a green run.

Installed apps pick up the new game the next time they start. The release marked **Latest** is the one players get, so don't publish a release marked as a pre-release unless you mean to hold it back.

## Building it yourself

Only needed to work on the installer. It needs Node.js and NSIS (`makensis` on your PATH).

    cd installer
    npm ci
    npm run build

This writes `CinderGear-Setup.exe`. Pushes to `dev-testing` also build it on GitHub, and the file is under **Actions → the run → Artifacts**.

The installer is not code-signed yet, so Windows SmartScreen may show a warning: click **More info → Run anyway**.

Tested on a Windows 11 PC
