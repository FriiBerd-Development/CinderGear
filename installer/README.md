# CinderGear Windows installer

Needs Node.js and NSIS (`makensis` on your PATH).

    cd installer
    npm ci
    npm run build

This writes `CinderGear-Setup.exe`.

The installed app downloads `index.html` from the `main` branch at each launch, so every push to `main` reaches players. Changes in this folder need a new setup file.

Tested on a Windows 11 PC
