// Bundle the React study UI into one offline canvas.html.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
process.chdir(path.resolve(__dirname,'..'));
const bank=fs.readFileSync('app/src/generated/bank.json','utf8').replaceAll('<','\\u003c');
const npm=process.env.npm_execpath ? [process.execPath, process.env.npm_execpath] : ['npm'];
const built=spawnSync(npm[0],[...npm.slice(1),'run','build'],{cwd:'app',stdio:'inherit'});
assert.equal(built.status,0,'Vite build failed');
let html=fs.readFileSync('app/dist/index.html','utf8');
assert(html.includes('<div id="root">'),'Built page is missing the app root');
const notices=['LICENSE','app/NOTICES.md','app/node_modules/@fontsource-variable/geist/LICENSE','app/dist/.vite/license.md']
  .map(f=>fs.readFileSync(f,'utf8').replaceAll('\r','')).join('\n\n');
const licenses=JSON.stringify(notices).replaceAll('<','\\u003c');
html=html.replace('</body>',()=>`<script type="application/json" id="bank">${bank}</script>
<script type="application/json" id="licenses">${licenses}</script>
</body>`);
if(!html.includes('Content-Security-Policy')){
  html=html.replace('<head>','<head>\n  <meta http-equiv="Content-Security-Policy" content="default-src \'none\'; style-src \'unsafe-inline\'; script-src \'unsafe-inline\'; img-src data: blob:; font-src data:; base-uri \'none\'; form-action \'none\'">');
}
if(process.argv.includes('--check'))assert(fs.readFileSync('canvas.html','utf8').replaceAll('\r','')===html,'Rebuild canvas.html');
else fs.writeFileSync('canvas.html',html);
console.log('Packed offline canvas.html');
