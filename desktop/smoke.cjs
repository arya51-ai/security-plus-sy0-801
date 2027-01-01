// Fail until the desktop shell can launch the offline study bank.
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..');
const read = p => fs.readFileSync(path.join(root, p), 'utf8');

assert.ok(fs.existsSync(path.join(root, 'canvas.html')), 'canvas.html');
const html = read('canvas.html');
const embedded = html.match(/<script type="application\/json" id="bank">(.+?)<\/script>/s);
assert.ok(embedded, 'Dashboard must embed the offline course');
const bank = JSON.parse(embedded[1]);
assert.ok(bank.cards.length === 165 && bank.cards.every(c => c.also?.length === 2), 'Missing alternate flashcard prompts');
assert.equal(bank.pairs.length, 55, 'Each lesson needs a comparison');
const notices = JSON.parse(html.match(/<script type="application\/json" id="licenses">(.+?)<\/script>/s)[1]);
for (const credit of ['Open Spaced Repetition', 'Bilal Abdullah', 'Geist Project Authors', 'shadcn']) {
  assert.ok(notices.includes(credit), `Missing third-party notice: ${credit}`);
}
assert.ok(fs.existsSync(path.join(__dirname, 'main.cjs')), 'desktop/main.cjs');
assert.ok(fs.existsSync(path.join(__dirname, 'package.json')), 'desktop/package.json');
const pkg = JSON.parse(read('desktop/package.json'));
assert.equal(pkg.version, JSON.parse(read('app/package.json')).version);
if (process.env.GITHUB_REF_TYPE === 'tag') assert.equal(`v${pkg.version}`, process.env.GITHUB_REF_NAME);
assert.equal(pkg.main, 'main.cjs');
assert.equal(pkg.build.appId, 'ai.arya51.securityplus');
assert.equal(pkg.homepage, 'https://github.com/arya51-ai/security-plus-sy0-801');
assert.equal(pkg.author.email, 'aryamehta0903@gmail.com');
assert.ok(pkg.build.mac && pkg.build.win);
assert.match(read('desktop/main.cjs'), /requestSingleInstanceLock/);
assert.match(read('desktop/main.cjs'), /go\('#memory'\)/);
assert.ok(fs.existsSync(path.join(__dirname, 'icons/icon.png')), 'icon');
assert.match(read('desktop/main.cjs'), /canvas\.html/);
assert.match(read('.github/workflows/release.yml'), /npm run smoke/);
assert.match(read('.github/workflows/release.yml'), /macos-latest/);
assert.match(read('.github/workflows/release.yml'), /windows-latest/);
assert.doesNotMatch(read('.github/workflows/release.yml'), /dist:linux/);
assert.doesNotMatch(read('.gitignore'), /^!source-material\/comptia/m);
assert.match(read('.gitignore'), /source-material\/comptia/);
assert.match(read('.gitignore'), /video-summaries\/transcripts/);
console.log('Desktop packaging files are in place.');
