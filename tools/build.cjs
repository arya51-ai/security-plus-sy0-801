// Rebuild the complete offline copy from the Markdown and original exercises.
const fs=require('node:fs'), path=require('node:path'), assert=require('node:assert/strict');
const {marked}=require('marked');
process.chdir(path.resolve(__dirname,'..'));
const read=p=>fs.readFileSync(p,'utf8').replaceAll('\r','');
const json=p=>JSON.parse(read(p));
// Store the same relative URLs on Windows and macOS.
const portable=p=>p.replaceAll(path.sep,'/');
const files=dir=>fs.readdirSync(dir,{recursive:true}).map(portable).sort().filter(p=>!path.basename(p).startsWith('.')&&fs.statSync(path.join(dir,p)).isFile()).map(p=>`${dir}/${p}`);
const stem=p=>path.basename(p,'.md');
const domains=['Foundations','General Security Concepts','Threats, Vulnerabilities, and Attacks','Security Architecture','Security Operations','Security Program Management and Oversight'];
const weights=[0,16,24,19,27,14];
// This is a learning order. Objective IDs come from the individual notes.
const topics=`cia-triad defense-in-depth authentication-authorization-accounting security-controls zero-trust-and-least-privilege non-repudiation-and-digital-signatures change-management hashing encryption public-key-infrastructure certificates obfuscation-and-crypto-tools
threats-and-vulnerabilities threat-actors-and-motivations threat-vectors-and-sources vulnerabilities-and-attack-surfaces social-engineering malware physical-attacks network-attacks application-attacks credential-attacks indicators-of-compromise ai-threats-and-vulnerabilities
architecture-models cloud operational-technology infrastructure-protection zero-trust-architecture secure-communication-and-access identity-management data-protection resilience-and-recovery
mitigating-controls asset-management vulnerability-management alerting-and-monitoring identity-and-access-management automation-and-orchestration incident-response digital-forensics logging-and-investigations
governance-risk-and-compliance policies risk-management third-party-risk compliance audits-and-assessments penetration-testing security-awareness`.split(/\s+/);
// The full source archive is local only. A public checkout can build the same study bank.
const blueprint='source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt';
const archive=fs.existsSync(blueprint)&&!process.argv.includes('--public');
const localOnly=p=>p===blueprint||/^(video-summaries\/transcripts\/|source-material\/comptia\/|source-material\/frameworks\/professor-messer-)/.test(p);
const raw=archive?[...files('source-material'),...files('video-summaries/transcripts')]:files('source-material').filter(p=>!localOnly(p));
const hasReference=p=>raw.includes(p)||(!archive&&localOnly(p));
const objectives=[3,6,4,8,6].flatMap((n,d)=>Array.from({length:n},(_,i)=>`${d+1}.${i+1}`));
const gloss=json('practice-questions/glossary.json');
if(archive){
  const official=read(blueprint);
  assert.deepEqual([...official.matchAll(/^\s*([1-5]\.[1-9]) /gm)].map(m=>m[1]),objectives);
  const acronyms=[...official.split('Security+ Acronym List')[1].split('Hardware and Software List')[0]
    .matchAll(/^([\w/-]+) {4,}(.+)$/gm)].filter(m=>m[1]!=='ACRONYM').map(m=>m[1]);
  assert.deepEqual(Object.keys(gloss),acronyms);
}
const terms=Object.entries(gloss).map(([k,{name,def,cue}])=>{
  assert.ok(name&&def?.length>20&&cue,`Glossary entry: ${k}`);
  assert.ok(!def.toLowerCase().includes(name.toLowerCase())&&!new RegExp(`\\b${k}\\b`,'i').test(def),`Clue reveals ${k}`);
  return {k,name,def,cue};
});
const md=files('study-notes').filter(p=>p.endsWith('.md'));
const primers=md.map(stem).filter(s=>s.startsWith('start-'));
const notes={}, questions={}, problems=[];
const expect=(ok,msg)=>{if(!ok)problems.push(msg)};
const sourceMap={};
const renderer=new marked.Renderer();
renderer.html=({text})=>text.replaceAll('<','&lt;');
function resolve(file,href){
  const target=portable(path.join(path.dirname(file),decodeURIComponent(href.split('#')[0])));
  expect(!target.startsWith('..')&&(fs.existsSync(target)||(!archive&&localOnly(target))),`${file} -> ${target}`);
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
    expect(body.length>1200&&/## .*trap/i.test(body)&&/## .*source/i.test(body)&&sources.some(s=>hasReference(s)&&s!==blueprint),`Evidence or depth: ${file}`);
    expect(!/outline only|^#+ (?:outline|placeholder)|^[- ]*(?:TODO|TBD)\b/im.test(body),`Placeholder: ${file}`);
  }
  expect(title&&body.length>400,`Short or untitled: ${file}`);
  if(core||primers.includes(id))sourceMap[id]=[...new Set(sources)];
  const text=body.replace(/^# .+\n/,'').trim().replace(/^(?:\*\*Domain:\*\*.*\n)?\*\*Objective:\*\*.*\n/,'');
  // Lessons open with teaching. Links to the source videos move down to Sources.
  const lead=text.match(/^\s*(?:(?:\*\*(?:Source videos?|Video summar(?:y|ies)|Local sources|Source limitation):\*\*.*|\[[^\n]+\)[ \t]*)\n(?:- .*\n)*\n*)+/)?.[0]||'';
  let html=render(file,text.slice(lead.length)).replace(/<h2>Sources<\/h2>([\s\S]*?)(?=<h2>|$)/gi,
    (_,list)=>`<details><summary>Sources and further reading</summary><div>${list}${lead?render(file,lead):''}</div></details>`);
  if(lead&&!/further reading/.test(html))html+=`<details><summary>Sources and further reading</summary><div>${render(file,lead)}</div></details>`;
  expect(!/^<p>(?:<a|<strong>(?:Source|Video|Local))/.test(html),`Lesson opens with links: ${file}`);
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
    expect(!/\b(?:instructor|professor|the video|in the lesson|the lesson['’]s)\b/i.test(chunk),`Question needs the video: ${qid}`);
    seen.add(prompt);
    // What each wrong option really is. The learner sees it on the option they picked.
    const not=options.map((_,n)=>chunk.match(new RegExp(`^\\*\\*Not ${'ABCD'[n]}:\\*\\* (.+)$`,'m'))?.[1].trim()||'');
    expect(not.every((x,n)=>n===answer?!x:x.length>=25),`Wrong-option notes: ${qid}`);
    questions[qid]={id,domain:notes[id]?.domain,set,prompt,options,answer,why,not};
  }
}
for(const file of [...sets,...summaries]){
  for(const [,link] of read(file).matchAll(/\]\(([^)]+)\)/g))if(!/^(?:https?:|#)/.test(link))resolve(file,link);
}
for(const id of [...topics,...primers,...Object.keys(notes)]){
  expect(Object.values(questions).some(q=>q.id===id),`Missing quiz: ${id}`);
}
const longest=Object.values(questions).filter(q=>q.options.every((o,i)=>i===q.answer||o.length<q.options[q.answer].length)).length;
expect(longest/Object.keys(questions).length<.34,`The correct option is the longest in ${longest} questions. That gives answers away.`);
const deck=json('practice-questions/recall.json'), cases=json('practice-questions/field-cases.json'), examTasks=json('practice-questions/exam-tasks.json');
const transfer=domains.map((_,d)=>json(`practice-questions/transfer/${d}.json`));
const course=[...primers,...topics];
const pairs=[];
const cards=course.flatMap(id=>{
  const {also,pair}=transfer[notes[id].domain][id]||{};
  assert.ok(deck[id]?.length===3&&also?.length===3,`Cards: ${id}`);
  assert.ok(pair?.prompt&&pair.why&&pair.cases.length===2&&pair.cases.every(([clue,answers])=>clue&&answers[0]),`Comparison: ${id}`);
  pairs.push({id,key:`pair:${id}`,...pair});
  return deck[id].map(([front,back],i)=>{
    expect(front&&back&&also[i][0]&&also[i][1]&&front!==also[i][0],`Recall prompt: ${id}:${i}`);
    return {id,front,back,key:id+':'+i,also:also[i]};
  });
});
for(const c of cases){
  expect(topics.includes(c.topic)&&c.tasks.length>=3&&c.handoff&&c.exhibit&&c.sources.length&&c.sources.every(hasReference),`Case: ${c.title}`);
  for(const t of c.tasks)expect(t.prompt&&t.options[t.answer]&&t.why,`Decision: ${c.title}`);
}
for(const t of examTasks){
  const match=t.kind==='match';
  expect(topics.includes(t.topic)&&t.brief&&t.prompt&&t.items.length>=5&&t.items.every(i=>i.text&&i.why)&&(match||t.kind==='order'),`Exam task: ${t.title}`);
  expect(!match||(t.items.every(i=>t.targets[i.answer])&&t.targets.every((_,i)=>t.items.some(x=>x.answer===i))),`Exam task answers: ${t.title}`);
}
for(const o of objectives)expect(topics.some(t=>notes[t]?.objective===o),`Missing objective ${o}`);
expect(primers.length===5&&cases.length===12&&topics.length===50&&objectives.length===27&&terms.length===106,'Curriculum totals');
expect(md.filter(f=>f.split('/').length===3&&!f.startsWith('study-notes/00')).every(f=>topics.includes(stem(f))),'Unmapped core topic');
if(archive)expect(raw.filter(p=>/^video.*\.txt$/.test(p)).length===39,'Transcript count');
if(problems.length)throw Error([...new Set(problems)].join('\n'));
const bank={domains,weights,topics,primers,notes,questions,cards,pairs,cases,examTasks,terms,blueprint};
const artwork=['lookout','desk','lab','summit','shelf',...domains.map((_,d)=>`chapter${d}`),...[...primers,...topics].map(id=>`lessons/${id}`)];
for(const name of artwork){
  const bytes=fs.readFileSync(`tools/art/${name}.webp`);
  assert.equal(bytes.toString('ascii',8,12),'WEBP',name);
}
fs.mkdirSync('app/src/generated/lessons',{recursive:true});
const generated={'app/src/generated/bank.json':JSON.stringify(bank)};
for(const name of artwork){
  const dest=`app/src/generated/${name}.webp`;
  if(process.argv.includes('--check'))assert(fs.readFileSync(dest).equals(fs.readFileSync(`tools/art/${name}.webp`)),`Rebuild ${dest}`);
  else fs.copyFileSync(`tools/art/${name}.webp`,dest);
}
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
  if(!archive||!fs.existsSync('MANIFEST.md'))return map;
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
- ${primers.length} primers, ${md.length-topics.length-primers.length-1} linked deep dives, ${terms.length} acronym entries and ${cases.length} field cases (${cases.reduce((n,c)=>n+c.tasks.length,0)} decisions).
- ${cards.length} flashcards with two prompts each, ${pairs.length} paired scenarios and a reverse acronym drill. See [Recall practice](canvas.html#memory).
- ${examTasks.length} exam-style tasks where you order steps or match items, for performance-based question practice.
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
const results={'PROGRESS.md':progress(),...(archive?{'MANIFEST.md':manifest}:{}),...generated};
for(const [file,content] of Object.entries(results)){
  if(process.argv.includes('--check'))assert(read(file)===content,`Rebuild ${file}`);
  else fs.writeFileSync(file,content);
}
console.log(`${md.length} notes, ${sets.length} sets, ${seen.size} unique prompts, ${objectives.length} objectives, ${raw.length} sources, ${terms.length} terms; checked links, keys, topics, cases, exam tasks and cards.`);
