// Rebuild the complete offline copy from the Markdown and original exercises.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {marked}=require('marked');
process.chdir(path.resolve(__dirname,'..'));
const read=p=>fs.readFileSync(p,'utf8').replaceAll('\r','');
const json=p=>JSON.parse(read(p));
const files=dir=>fs.readdirSync(dir,{recursive:true}).sort().filter(p=>!path.basename(p).startsWith('.')&&fs.statSync(path.join(dir,p)).isFile()).map(p=>`${dir}/${p}`);
const stem=p=>path.basename(p,'.md');
const domains=['Foundations','General Security Concepts','Threats, Vulnerabilities, and Attacks','Security Architecture','Security Operations','Security Program Management and Oversight'];
const weights=[0,16,24,19,27,14];
// This is a learning order. Objective IDs come from the individual notes.
const topics=`cia-triad defense-in-depth authentication-authorization-accounting security-controls zero-trust-and-least-privilege non-repudiation-and-digital-signatures change-management hashing encryption public-key-infrastructure certificates obfuscation-and-crypto-tools
threats-and-vulnerabilities threat-actors-and-motivations threat-vectors-and-sources vulnerabilities-and-attack-surfaces social-engineering malware physical-attacks network-attacks application-attacks credential-attacks indicators-of-compromise ai-threats-and-vulnerabilities
architecture-models cloud operational-technology infrastructure-protection zero-trust-architecture secure-communication-and-access identity-management data-protection resilience-and-recovery
mitigating-controls asset-management vulnerability-management alerting-and-monitoring identity-and-access-management automation-and-orchestration incident-response digital-forensics logging-and-investigations
governance-risk-and-compliance policies risk-management third-party-risk compliance audits-and-assessments penetration-testing security-awareness`.split(/\s+/);
const raw=[...files('source-material'),...files('video-summaries/transcripts')];
const blueprint=raw.find(s=>s.endsWith('Objectives_2.0.txt'));
const official=read(blueprint);
const objectives=[...official.matchAll(/^\s*([1-5]\.[1-9]) /gm)].map(m=>m[1]);
const terms=[...official.split('Security+ Acronym List')[1].split('Hardware and Software List')[0]
 .matchAll(/^([\w/-]+) {4,}(.+)$/gm)].filter(m=>m[1]!=='ACRONYM').map(m=>m.slice(1));
assert.equal(terms[0][0],'AAA');assert.equal(terms.at(-1)[0],'XDR');
const md=files('study-notes').filter(p=>p.endsWith('.md'));
const primers=md.map(stem).filter(s=>s.startsWith('start-'));
const notes={}, questions={}, problems=[];
const expect=(ok,msg)=>{if(!ok)problems.push(msg)};
const sourceMap={};
const renderer=new marked.Renderer();
renderer.html=({text})=>text.replaceAll('<','&lt;');
function resolve(file,href){
  const target=path.normalize(path.join(path.dirname(file),decodeURIComponent(href.split('#')[0])));
  expect(!target.startsWith('..')&&fs.existsSync(target),`${file} -> ${target}`);
  return target;
}
function render(file,body){
  return marked.parse(body,{renderer,breaks:true}).replace(/href="([^"]+)"/g,(match,href)=>{
    if(/^https?:\/\//.test(href))return `${match} target="_blank" rel="noopener noreferrer"`;
    if(href.startsWith('#'))return match;
    const p=resolve(file,href);
    if(md.includes(p))return `href="#note/${stem(p)}"`;
    if(p.startsWith('practice-questions/')&&p.endsWith('.md'))return `href="#drill/set-${stem(p)}"`;
    return `href="${encodeURI(p)}" target="_blank" rel="noopener noreferrer"`;
  }).replaceAll('<table>','<div class="scroll"><table>').replaceAll('</table>','</table></div>');
}
for(const file of md){
  const body=read(file), id=stem(file), domain=Number(file.split('/')[1].slice(0,2));
  assert(!notes[id],file);
  const title=body.match(/^# (.+)$/m)?.[1].trim();
  const objective=body.match(/^\*\*Objective.*?(\d\.\d)/m)?.[1]||'';
  const sources=[...body.matchAll(/\]\(([^)]+(?:\.txt|\.pdf)(?:#[^)]*)?)\)/g)]
    .filter(m=>!m[1].startsWith('http')).map(m=>resolve(file,m[1]));
  const core=topics.includes(id);
  if(core){
    expect(objectives.includes(objective)&&objective[0]===String(domain),`Objective: ${file}`);
    expect(body.length>1200&&/## .*trap/i.test(body)&&/## .*source/i.test(body)&&sources.some(s=>raw.includes(s)&&s!==blueprint),`Evidence or depth: ${file}`);
    expect(!/outline only|^#+ (?:outline|placeholder)|^[- ]*(?:TODO|TBD)\b/im.test(body),`Placeholder: ${file}`);
  }
  expect(title&&body.length>400,`Short or untitled: ${file}`);
  if(core||primers.includes(id))sourceMap[id]=[...new Set(sources)];
  const text=body.replace(/^# .+\n/,'').trim().replace(/^(?:\*\*Domain:\*\*.*\n)?\*\*Objective:\*\*.*\n/,'');
  const html=render(file,text).replace(/<h2>Sources<\/h2>([\s\S]*?)(?=<h2>|$)/gi,
    '<details class="gap"><summary class="row">Sources and further reading</summary><div class="panel">$1</div></details>');
  notes[id]={file,domain,title,objective,html,minutes:Math.max(1,Math.ceil(text.replace(/## Sources[\s\S]*/i,'').split(/\s+/).length/180))};
}
const sets=files('practice-questions').filter(p=>p.endsWith('.md'));
const summaries=files('video-summaries').filter(p=>p.endsWith('.md'));
const seen=new Set();
for(const file of sets){
  const set=stem(file),body=read(file);
  const chunks=body.split(/^## +(?:Q(?:uestion)?\s*)?\d+[.):]?\s*$/im);
  const intro=chunks.shift();
  const linked=[...intro.matchAll(/\]\(([^)]*study-notes\/[^)]+\.md)\)/g)].map(m=>stem(m[1]));
  const video=Number(set.slice(0,2));
  const id=/^d[1-5]-/.test(set)?set.slice(3):set.startsWith('start-')?set:
    linked.find(x=>notes[x])|| (set==='01-1-non-repudiation'?topics[5]:video===1?'how-to-pass':
      video<=15?topics[[0,0,1,0,2,5,4,3,6,6,9,10,8,8,7,11][video]]:topics[video<=17?12:video===18?13:video<=33?14:15]);
  expect(notes[id],`Unmapped set ${set} -> ${id}`);
  expect(chunks.length>=2&&chunks.length===(body.match(/\*\*Answer:\*\*/g)||[]).length,`Question headings: ${file}`);
  for(const [i,chunk] of chunks.entries()){
    const prompt=chunk.split(/^- A[.)] /m)[0].trim();
    const matches=[...chunk.matchAll(/^- ([A-D])[.)] (.+)$/gm)];
    const options=matches.map(m=>m[2].trim());
    const answer='ABCD'.indexOf(chunk.match(/\*\*Answer:\*\*\s*([A-D])\b/)?.[1]);
    const why=chunk.match(/\*\*Explanation:\*\*\s*(.+)/)?.[1]?.trim();
    const qid=`${set}:${i+1}`;
    expect(prompt&&matches.map(m=>m[1]).join('')==='ABCD'&&new Set(options).size===4&&answer>=0&&why?.length>10,`Question: ${qid}`);
    expect(!seen.has(prompt),`Duplicate prompt: ${qid}`);
    seen.add(prompt);
    questions[qid]={id,domain:notes[id]?.domain,set,prompt,options,answer,why};
  }
}
for(const file of [...sets,...summaries]){
  for(const [,link] of read(file).matchAll(/\]\(([^)]+)\)/g))if(!/^(?:https?:|#)/.test(link))resolve(file,link);
}
for(const id of [...topics,...primers,...Object.keys(notes)]){
  expect(Object.values(questions).some(q=>q.id===id),`Missing quiz: ${id}`);
}
const deck=json('practice-questions/recall.json'), cases=json('practice-questions/field-cases.json');
const cards=topics.flatMap(id=>{
  expect(deck[id]?.length===3,`Cards: ${id}`);
  return (deck[id]||[]).map(([front,back],i)=>({id,front,back,key:id+':'+i}));
});
for(const c of cases){
  expect(topics.includes(c.topic)&&c.tasks.length>=3&&c.handoff&&c.exhibit&&c.sources.length&&c.sources.every(p=>raw.includes(p)),`Case: ${c.title}`);
  for(const t of c.tasks)expect(t.prompt&&t.options[t.answer]&&t.why,`Decision: ${c.title}`);
}
for(const o of objectives)expect(topics.some(t=>notes[t]?.objective===o),`Missing objective ${o}`);
expect(primers.length===5&&cases.length===12&&topics.length===50&&objectives.length===27,'Curriculum totals');
expect(md.filter(f=>f.split('/').length===3&&!f.startsWith('study-notes/00')).every(f=>topics.includes(stem(f))),'Unmapped core topic');
expect(raw.filter(p=>/^video.*\.txt$/.test(p)).length===39,'Transcript count');
if(problems.length)throw Error([...new Set(problems)].join('\n'));
const bank={domains,weights,topics,primers,notes,questions,cards,cases,terms,blueprint};
const data=JSON.stringify(bank).replaceAll('<','\\u003c');
const artwork=['lookout','desk','lab','summit',...domains.map((_,d)=>`chapter${d}`)];
const assets=artwork.map(name=>{
  const bytes=fs.readFileSync(`tools/art/${name}.webp`);
  assert.equal(bytes.toString('ascii',8,12),'WEBP',name);
  return `<img id="art-${name}" src="data:image/webp;base64,${bytes.toString('base64')}" alt="">`;
});
const page=read('tools/study.html').replace('<template id="ridge">',()=>`<template id="art">${assets.join('\n')}</template>\n<template id="ridge">`)
  .replace('/*STYLE*/',()=>read('tools/study.css'))
  .replace('/*APP*/',()=>read('tools/study.js')).replace('/*BANK*/',()=>data);
assert(page.includes(data));
const readManifest=readOldManifest();
const rawEntries=raw.map(file=>{
  const old=readManifest.get(file);
  const area=file.split('/')[1];
  const metadata=file.endsWith('.txt')?read(file).slice(0,650):'';
  const title=old?.[0]||metadata.split('\n')[0].replace(/^(?:Title:|#)\s*/i,'').replaceAll('|','/').slice(0,130)||stem(file);
  const domain=old?.[1]||(/^d\d$/.test(area)?domains[Number(area[1])]:area==='primer'?'Foundations':'All videos');
  const url=metadata.match(/https?:\/\/[^\s<>"]+/)?.[0];
  const label=url&&!old?`[${title}](<${url}>)`:title;
  return `| [${file}](${file}) | ${label} | ${domain} | ${file.includes('/37-code-')?'Partial: ending missing':'Raw'} |`;
});
function readOldManifest(){
  const map=new Map();
  for(const line of read('MANIFEST.md').split('\n')){
    const m=line.match(/^\| [`[]([^`\]]+)[`\]](?:\([^)]*\))? \| (.+?) \| (.+?) \|/);
    if(m&&!/^source-material\/(d\d|primer)\//.test(m[1]))map.set(m[1],[m[2],m[3]]);
  }
  return map;
}
function progress(){
  const qs=Object.values(questions);
  const table=domains.slice(1).map((domain,i)=>{
    const count=topics.filter(id=>notes[id].domain===i+1).length;
    return `| ${domain} | ${weights[i+1]}% | ${count}/${count} | ${qs.filter(q=>q.domain===i+1).length} | 100% |`;
  });
  return `# Security+ SY0-801 · Content progress

**100% written** · 50/50 core topics · ${objectives.length} objective groups · 0 outline files

| Domain | Exam weight | Notes | Questions | Written |
| --- | ---: | ---: | ---: | ---: |
${table.join('\n')}

- ${qs.length} multiple-choice questions total, including ${qs.filter(q=>!q.domain).length} orientation and beginner questions outside the five domains.
- ${primers.length} primers, ${md.length-topics.length-primers.length-1} linked deep dives, ${cards.length} recall cards, ${terms.length} acronym entries and ${cases.length} field cases (${cases.reduce((n,c)=>n+c.tasks.length,0)} decisions).
- Counts describe this bank, not your readiness or the percentage of possible exam questions covered.
- Check personal results in [Practice](canvas.html#practice). The [official CompTIA V8 page](https://www.comptia.org/en-us/certifications/security/v8/) says its examples are not exhaustive.

## Objective map

Each row connects the lesson, its original drill and the raw references listed in the lesson. Cards use the corresponding lesson's evidence. Field cases cite their own files. Scenario details and practice scores are illustrative.

| Objective | Lesson | Practice | Local references |
| --- | --- | --- | ---: |
${[...primers,...topics].map(id=>{
  const n=notes[id],drills=[...new Set(qs.filter(q=>q.id===id).map(q=>q.set))];
  const links=drills.map(s=>`[${s==='desk-briefing'?'Desk briefing':s.startsWith('d')?'Scenarios':s.startsWith('start-')?'Primer quiz':s.startsWith('01-1')?'Extra practice':'Practice '+s.split('-')[0]}](practice-questions/${s}.md)`);
  return `| ${n.objective||'Primer'} | [${n.title}](${n.file}) | ${links.join(' · ')} | ${sourceMap[id].length} |`;
}).join('\n')}
`;
}
const manifest=`# Source manifest · SY0-801 V8

${raw.length} local source files. Use the [objective map](PROGRESS.md) to find the notes, section references and practice for each topic.

- [CompTIA V8](https://www.comptia.org/en-us/certifications/security/v8/) defines scope. The saved objectives are document 2.0. The acronym list comes from its appendix.
- 39 saved Professor Messer transcripts. **37, Code Vulnerabilities, ends mid-sentence.** The remaining 38 have closing material, not a word-for-word accuracy guarantee. Both index copies are listed.
- Domain folders contain supplemental source excerpts. Their headers identify the source. Local filenames, not external URLs, are the lookup keys.
- The cases, examples, flashcards and questions are independent exercises, not live exam items. Source text stays separate from the teaching material.

| File | Topic / original source | Domain | Status |
| --- | --- | --- | --- |
${rawEntries.join('\n')}
`;
const results={'PROGRESS.md':progress(),'MANIFEST.md':manifest,'canvas.html':page};
for(const [file,content] of Object.entries(results)){
  if(process.argv.includes('--check'))assert(read(file)===content,`Rebuild ${file}`);
  else fs.writeFileSync(file,content);
}
console.log(`${md.length} notes, ${sets.length} sets, ${seen.size} unique prompts, ${objectives.length} objectives, ${raw.length} sources, ${terms.length} terms; checked links, keys, topics, cases and cards.`);
