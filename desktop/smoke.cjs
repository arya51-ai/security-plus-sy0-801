// Fail until the desktop shell can launch the offline study bank.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

assert.ok(fs.existsSync(path.join(root, 'canvas.html')), 'canvas.html');
assert.match(read('canvas.html'), /id="bank"/);
assert.ok(fs.existsSync(path.join(__dirname, 'main.cjs')), 'desktop/main.cjs');
assert.ok(fs.existsSync(path.join(__dirname, 'package.json')), 'desktop/package.json');
const pkg = JSON.parse(read('desktop/package.json'));
assert.equal(pkg.main, 'main.cjs');
assert.equal(pkg.build.appId, 'ai.arya51.securityplus');
assert.ok(pkg.build.mac && pkg.build.win && pkg.build.linux);
assert.ok(fs.existsSync(path.join(__dirname, 'icons/icon.png')), 'icon');
assert.match(read('desktop/main.cjs'), /canvas\.html/);
assert.match(read('.github/workflows/release.yml'), /macos-latest/);
assert.match(read('.github/workflows/release.yml'), /windows-latest/);
assert.match(read('.github/workflows/release.yml'), /ubuntu-latest/);
assert.doesNotMatch(read('.gitignore'), /^!source-material\/comptia/m);
assert.match(read('.gitignore'), /source-material\/comptia/);
assert.match(read('.gitignore'), /video-summaries\/transcripts/);
console.log('Desktop packaging files are in place.');
