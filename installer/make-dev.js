// Turns this folder into the DEV (testing) build: its own name, icon, install folder and save folder,
// so it installs next to the normal CinderGear instead of replacing it. Run before building.
const fs = require('fs');
const pkgPath = 'package.json';
const pkg = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
pkg.productName = 'CinderGear DEV';
pkg.build.appId = 'com.friiberd.cindergear.dev';
pkg.build.deb = Object.assign({}, pkg.build.deb, { packageName: 'cindergear-dev' });
fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + '\n');
fs.copyFileSync('icon-dev.png', 'icon.png');
fs.copyFileSync('icon-dev.ico', 'icon.ico');
if (fs.existsSync('installer.nsi')) {
  // "CinderGear" on its own (not part of CinderGear-Setup, not inside the website address) becomes "CinderGear DEV"
  const t = fs.readFileSync('installer.nsi', 'utf8').replace(/(?<!\/)CinderGear(?![-\/\w])/g, 'CinderGear DEV');
  fs.writeFileSync('installer.nsi', t);
}
console.log('DEV build prepared');
