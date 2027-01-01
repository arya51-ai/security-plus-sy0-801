'use strict';
const $=s=>document.querySelector(s);
const bank=JSON.parse($('#bank').textContent);
const {domains,weights,notes,topics,primers,questions,cards,cases,terms}=bank;
const course=[...primers,...topics], main=$('main');
const all=Object.keys(questions), pool=all.filter(k=>questions[k].domain>0);
const colors=['#7aefc3','#8fbfff','#ffab89','#c69aff','#7aefc3','#ffd488'];
const shapes={
  book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5Q17 3 12 6v15',
  shield:'M12 2 3 6v6q0 6 9 10 9-4 9-10V6Z M8 12l3 3 5-6',
  alert:'M10 4Q12 1 14 4L22 19Q23 21 20 21H4Q1 21 2 19Z M12 9v5m0 3v.2',
  layers:'m2 7 10-5 10 5-10 5Z M2 12l10 5 10-5M2 17l10 5 10-5',
  pulse:'M2 12h5l3-9 4 18 3-9h5',
  file:'M5 2h9l5 5v15H5Z M14 2v6h5M9 12h6M9 16h4',
  arrow:'M4 12h16m-7-7 7 7-7 7',chev:'m9 5 7 7-7 7',back:'M20 12H4m7-7-7 7 7 7',
  check:'m4 12 5 5L20 6',cards:'M7 5h14v16H7Z M3 17V2h14M11 10h6m-6 4h4',
  clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  star:'m13 2-9 12h7l-1 8 10-13h-8Z',
  lab:'M8 2h8m-6 0v8L3 20q0 2 2 2h14q2 0 2-2l-7-10V2M7 15h10',
  rewind:'M3 5v6h6 M3 11a9 9 0 1 1 2 7',
  compass:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M16 8l-3 6-6 2 3-6Z'
};
const paths=['book','shield','alert','layers','pulse','file'];
function art(name,cls='scene'){
  const image=$('#art').content.getElementById('art-'+name).cloneNode();
  image.removeAttribute('id');image.className=cls;
  return image.outerHTML;
}
function banner(image,kicker,title,copy){
  return `<section class="hero banner ${image}">${art(image)}<div class="intro"><div class="eyebrow">${kicker}</div><h1>${title}</h1><p>${copy}</p></div></section>`;
}
const today=()=>new Date().toDateString();
function daily(){
  const n=state.daily?.date===today()?state.daily.keys.length:0;
  return `<a class="daily" href="#drill/quick" aria-label="Daily five, ${n} of 5 answered in finished rounds. Start a quick round.">
    <span class="between"><strong>${n===5?'Daily five complete':'Daily five'}</strong><span class="label">${n===5?icon('check'):n+' / 5'}</span></span>
    <span class="ticks">${[1,2,3,4,5].map(i=>`<i class="${n>=i?'lit':''}"></i>`).join('')}</span>
    <span class="meta">${n===5?'Five questions down. Take a break or play again.':'Finish a round to log five different questions.'}</span></a>`;
}
const icon=k=>`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><path d="${shapes[k]}"/></svg>`;
const badge=k=>`<span class="icon">${icon(k)}</span>`;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const fmt=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/`([^`]+)`/g,'<code>$1</code>');
const link=(to,text,cls='btn')=>`<a href="#${to}" class="${cls}">${text}</a>`;
const cta=(to,text)=>link(to,text+' '+icon('arrow'),'btn primary');
const trail=(to,text)=>`<div class="trail">${link(to,icon('back')+text,'')}</div>`;
const count=(n,noun)=>`${n} ${noun}${n===1?'':'s'}`;
const percent=(n,d)=>d?Math.round(n/d*100)+'%':'—';
const bar=(label,n,d)=>`<div class="meter"><span>${label}</span><span>${n} / ${d}</span></div><div class="track"><span style="width:${d?n/d*100:0}%"></span></div>`;
const domainTopics=d=>d?topics.filter(id=>notes[id].domain===d):primers;
const topicQs=id=>all.filter(k=>questions[k].id===id);
const shuffle=list=>{
  const result=[...list];
  for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]]}
  return result;
};
const key='sy0801.study.v1';
let state={read:{},history:{},recall:{},labs:{},rounds:[],active:{},pretest:{},explain:{},shaky:{},terms:{}};
let session,clock,deck,route;
function warn(){
  $('#notice').hidden=false;
  $('#notice').textContent='Browser storage unavailable. You can study, but new progress may not survive a reload.';
}
try{Object.assign(state,JSON.parse(localStorage.getItem(key)||'{}'))}catch{warn()}
state.pretest??={};state.explain??={};state.shaky??={};state.terms??={};
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{warn()}}
const missed=()=>all.filter(k=>state.history[k]?.last===false);
const shaky=()=>all.filter(k=>state.shaky[k]);
const done=list=>list.filter(id=>state.read[id]).length;
const due=()=>cards.filter(c=>state.recall[c.key]?.due<=Date.now());
const nextLesson=()=>course.find(id=>!state.read[id]);
const lessonHref=id=>!state.read[id]&&!state.pretest[id]&&topicQs(id).length?'pretest/'+id:'note/'+id;
function weakTopics(){
  return topics.map(id=>{
    const ks=topicQs(id).filter(k=>state.history[k]);
    const n=ks.filter(k=>state.history[k].first).length;
    return {id,n,d:ks.length,pct:ks.length?n/ks.length:1};
  }).filter(t=>t.d>=2&&t.pct<0.7).sort((a,b)=>a.pct-b.pct).slice(0,5);
}
function todayPlan(){
  const weak=weakTopics();
  const next=nextLesson();
  return `<section class="panel" id="today"><div class="eyebrow">Today</div>
    <div class="stack mt">
    ${next?link(lessonHref(next),'Next lesson · '+esc(notes[next].title),'chip'):''}
    ${due().length?link('cards/all','Due cards · '+due().length,'chip'):''}
    ${missed().length?link('drill/misses','Missed questions · '+missed().length,'chip'):''}
    ${shaky().length?link('drill/shaky','Guessed right · '+shaky().length,'chip'):''}
    ${weak.length?link('drill/weak','Weak topics · '+weak.length,'chip'):''}
    ${link('glossary/drill','Glossary recall · 8 terms','chip')}
    ${!next&&!due().length&&!missed().length&&!shaky().length&&!weak.length?'<p class="muted">Nothing due. Read the next lesson or take a short mix.</p>':''}
    </div></section>`;
}
function heading(text,sub){return `<h1>${text}</h1><p class="muted mt">${sub}</p>`}
function feature(to,symbol,title,subtitle,d=0){
  return `<a class="row" style="--tint:${colors[d]}" href="#${to}">${badge(symbol)}<span><strong>${title}</strong><span class="meta">${subtitle}</span></span>${icon('chev')}</a>`;
}
function topicLine(id){
  const n=notes[id];
  return `<a href="#${lessonHref(id)}" class="line"><span>${esc(n.title)}<span class="meta">${n.objective?'Objective '+n.objective+' · ':''}${n.minutes} min · ${count(topicQs(id).length,'question')}</span></span>${state.read[id]?'<small class="good">Read</small>':''}${icon('chev')}</a>`;
}
function domainBlock(d){
  const ids=domainTopics(d);
  return `<details id="domain${d}" style="--tint:${colors[d]}" ${state.open===d?'open':''}>
    <summary class="row chapter-row"><span class="location">${art('chapter'+d,'chapter')}</span><span><strong>${domains[d]}</strong><span class="meta">${d?'Domain '+d:'Optional primer'} · ${done(ids)} of ${ids.length} read</span></span>
    <span class="weight">${done(ids)===ids.length?icon('check'):d?weights[d]+'%':'Start'}</span>${icon('chev')}</summary>
    ${ids.map(topicLine).join('')}
    <div class="line">${link('drill/domain-'+d,'Practice this section','chip')}${d?link('cards/'+d,'Recall cards','chip'):''}</div>
  </details>`;
}
function learn(){
  const resume=course.includes(state.last)&&!state.read[state.last]?state.last:
    course.slice(Math.max(0,course.indexOf(state.last))).find(id=>!state.read[id])||nextLesson();
  const fresh=resume===primers[0]&&!state.last;
  const title=fresh?'Your first shift.':resume?esc(notes[resume].title):'Put it all together.';
  const action=resume?lessonHref(resume):'practice';
  const info=fresh?'Pine Lake Motel just lost power. What happened to the file you were editing?':
    resume?`${domains[notes[resume].domain]} · ${notes[resume].minutes} min read · ${count(topicQs(resume).length,'question')}`:'Try a timed round, then revisit the decisions you missed.';
  const misses=missed().length;
  main.innerHTML=`<section class="hero welcome">${art(resume?'lookout':'summit')}<div class="intro">
    <div class="eyebrow">${icon('compass')}${fresh?'Foundations · Lesson 1 of 5':resume?'Up next':'All lessons read'}</div>
    <h1>${title}</h1><p>${info}</p><div class="actions">${cta(action,fresh?'Start lesson':resume?'Continue':'Practice')}
    ${misses?link('drill/misses','Review mistakes · '+misses):link('drill/diagnostic','Take a diagnostic')}</div></div></section>
    <div class="layout"><section><div class="barhead"><h2>Study map</h2><small>Exam weight</small></div>
    <div class="stack">${domains.map((_,d)=>domainBlock(d)).join('')}</div>
    <div class="gap">${link('note/how-to-pass','Exam format & study strategy','chip')}</div></section>
    <aside><div class="barhead"><h2>Your progress</h2></div>
    ${todayPlan()}
    <div class="panel progress gap">${daily()}${bar('Core lessons read',done(topics),topics.length)}${bar('Field cases completed',Object.keys(state.labs).length,cases.length)}</div>
    <h2 class="gap">Quick practice</h2><div class="panel flush mt">
    ${feature('drill/quick','star','Five-minute mix','5 questions · one per domain',5)}
    ${feature('cards/all','cards','Flashcards',due().length?`${due().length} due for review`:'10 cards · recall before revealing',3)}
    ${feature('lab','lab','Field lab','Work through a real-world case',1)}
    ${feature('glossary/drill','book','Glossary recall','8 acronyms · say the meaning first',4)}</div>
    <h2 class="gap">Find a lesson</h2><input class="search" id="find" type="search" aria-label="Search lessons" placeholder="Try “zero trust” or “4.7”"><div id="matches"></div>
    <div class="label">${icon('check')}Study bank complete · 50/50 topics</div></aside></div>`;
  main.querySelectorAll('details').forEach((el,d)=>el.ontoggle=()=>{if(el.open)state.open=d;else if(state.open===d)delete state.open});
  $('#find').oninput=e=>{
    const query=e.target.value.trim().toLowerCase();
    const ids=Object.keys(notes).filter(id=>`${notes[id].title} ${notes[id].objective} ${id} ${notes[id].html.replace(/<[^>]*>/g,' ')}`.toLowerCase().includes(query));
    $('#matches').innerHTML=!query?'':ids.map(topicLine).join('')||'No match. Try an objective number.';
  };
}
function readNote(id){
  const n=notes[id], pos=course.indexOf(id), next=pos>=0?course[pos+1]:null;
  if(pos>=0)state.last=id;
  state.open=n.domain;save();
  const lab=cases.findIndex(c=>c.topic===id);
  const quiz=cta('drill/'+id,'Quiz me · '+topicQs(id).length);
  main.innerHTML=`${trail('learn','Study map')}<div class="reader"><article>
    <div class="eyebrow" style="--tint:${colors[n.domain]}">${n.objective?n.objective+' · ':''}${domains[n.domain]}</div>
    <h1>${esc(n.title)}</h1><div class="actions">${quiz}${topics.includes(id)?link('cards/'+id,'Flashcards'):''}</div>
    ${n.html}
    <div class="callout gap"><strong>Close the notes. Explain it back.</strong><br>What clue matters most? Change one fact that would change your answer.
    <textarea id="explain" class="mt" placeholder="Write the idea in your own words.">${esc(state.explain[id]||'')}</textarea></div>
    <div class="actions">${quiz}<button id="mark">${state.read[id]?'Mark unread':'Mark as read'}</button></div>
    ${next?`<div class="gap">${link('note/'+next,'Next: '+esc(notes[next].title)+' '+icon('arrow'),'chip')}</div>`:''}
    </article><aside class="panel">${art('chapter'+n.domain,'bookplate')}<div class="eyebrow">${icon('clock')}${n.minutes} min read</div>
    <h3>Lesson tools</h3><div class="stack mt">${link('glossary','Look up an acronym','chip')}${lab>=0?link('lab/'+lab,'Try the field case','chip'):''}
    <a class="chip" target="_blank" href="${n.file}">Original Markdown</a>
    ${next?link('note/'+next,'Next lesson '+icon('arrow'),'chip'):''}</div></aside></div>`;
  const sections=[...main.querySelectorAll('article h2')];
  if(sections.length>2){
    const jump=document.createElement('select');
    jump.setAttribute('aria-label','Jump to section');
    jump.className='mt';
    jump.add(new Option('Jump to section…',''));
    sections.forEach((h,i)=>jump.add(new Option(h.textContent,i)));
    jump.onchange=()=>{if(jump.value){const h=sections[+jump.value];h.tabIndex=-1;h.focus();h.scrollIntoView();jump.value=''}};
    main.querySelector('article .actions').after(jump);
  }
  $('#explain').oninput=e=>{state.explain[id]=e.target.value;save()};
  $('#mark').onclick=e=>{state.read[id]=!state.read[id];e.currentTarget.textContent=state.read[id]?'Read ✓ · Undo':'Mark as read';save()};
}
function pretest(id){
  if(!Object.hasOwn(notes,id)||state.read[id]||state.pretest[id]||!topicQs(id).length){location.hash='note/'+id;return}
  const ids=draw(topicQs(id),Math.min(2,topicQs(id).length));
  let i=0,chosen;
  function paint(){
    if(i>=ids.length){
      state.pretest[id]=true;save();
      main.innerHTML=`<section class="narrow" data-pretest>${trail('learn','Study map')}
        <div class="panel"><h1>Now read the lesson</h1><p class="muted mt">You already tried the idea. The lesson should feel more specific now.</p>
        <div class="actions"><button class="primary" data-open-lesson>Open lesson</button></div></div></section>`;
      $('[data-open-lesson]').onclick=()=>location.hash='note/'+id;
      return;
    }
    const q=questions[ids[i]], answered=chosen!==undefined;
    main.innerHTML=`<section class="narrow question" data-pretest data-qid="${ids[i]}">${trail('learn','Study map')}
      ${bar('Pretest · '+esc(notes[id].title),i+1,ids.length)}
      <p class="muted">Answer before you read. A miss here is useful.</p>
      <h2>${fmt(q.prompt)}</h2>
      <div class="stack">${q.options.map((option,j)=>`<button class="choice ${answered?(j===q.answer?'right':chosen===j?'wrong':''):''}" data-option="${j}" ${answered?'disabled':''}><b>${'ABCD'[j]}</b><span>${fmt(option)}</span></button>`).join('')}</div>
      ${answered?`<div id="feedback" class="panel" role="status"><p>${fmt(q.why)}</p></div><div class="actions"><button class="primary" data-next>${i===ids.length-1?'Continue':'Next question'}</button></div>`:''}</section>`;
    main.querySelectorAll('[data-option]').forEach((el,j)=>el.onclick=()=>{chosen=j;paint()});
    if($('[data-next]'))$('[data-next]').onclick=()=>{i++;chosen=undefined;paint()};
  }
  paint();
}

const modes={
  diagnostic:['Diagnostic','10 questions · two per domain. Get a starting point, not a pass prediction.','compass'],
  quick:['Five-minute mix','5 questions · one per domain, with instant explanations.','star'],
  misses:['Review mistakes','Retry up to 15 missed questions. A correct answer clears it from this queue.','rewind'],
  shaky:['Guessed right','Retry questions you got right without being sure.','compass'],
  weak:['Weak topics','A mixed round from the topics with the lowest first-try scores.','alert'],
  exam:['Timed mock','90 questions · 90 minutes. Weighted multiple choice only. Use Field lab for applied practice.','clock']
};
function practice(){
  const started=Object.keys(state.active).filter(k=>!modes[k]);
  const weak=missed();
  const tried=pool.filter(k=>state.history[k]);
  main.innerHTML=`${banner('desk',icon('clock')+' Practice','Choose your round.','Start with five questions or set aside 90 minutes for a weighted mock.')}
    <div class="layout"><section>
    ${started.length?`<h2>Continue</h2><div class="panel flush mt">${started.map(k=>feature('drill/'+k,'rewind',esc(state.active[k].title),`${state.active[k].i} of ${state.active[k].ids.length} complete`)).join('')}</div><br>`:''}
    <div class="grid">${Object.entries(modes).map(([k,[title,desc,symbol]],i)=>`<section class="tile" style="--tint:${colors[i]}">${badge(symbol)}<h3>${title}</h3>
    <p>${desc}${k==='exam'?' The clock runs even if you leave. Answers appear at the end.':''}</p>
    ${state.active[k]?cta('drill/'+k,'Resume'):k==='misses'&&!weak.length?'<span class="good">No mistakes waiting</span>':link('drill/'+k,k==='misses'?`Review · ${weak.length}`:k==='exam'?'Start timer':'Start round','btn'+(i?'':' primary'))}</section>`).join('')}</div>
    <div class="panel flush gap">${feature('drill/weak','alert','Weak topics',weakTopics().length?`${weakTopics().length} topics under 70% on first tries`:'Shows up after a few misses',2)}${feature('cards/all','cards','Flashcards',`${cards.length} cards · ${due().length} due`,3)}${feature('lab','lab','Field lab',`${cases.length} workplace cases`,1)}</div>
    </section><aside><h2>First attempts</h2><p class="muted mt">Correct on the first try, by domain. Select a domain to practice.</p>
    <div class="panel flush mt">${domains.slice(1).map((name,i)=>{
      const ks=tried.filter(k=>questions[k].domain===i+1),n=ks.filter(k=>state.history[k].first).length;
      return `<a class="line" href="#drill/domain-${i+1}"><span>${name}<span class="meta">${n} of ${ks.length} correct</span></span><strong>${percent(n,ks.length)}</strong>${icon('chev')}</a>`;
    }).join('')}</div>
    <div class="gap">${bar('Unique questions tried',tried.length,pool.length)}</div>
    <h2 class="gap">Recent rounds</h2><div class="mt">${state.rounds.slice(0,6).map((r,i)=>`<a class="line" href="#score/${i}"><span>${esc(r.title)}<span class="meta">${new Date(r.date).toLocaleDateString()}</span></span>${r.score}/${r.ids.length}</a>`).join('')||'<p class="muted">Finish a round to see results.</p>'}</div>
    </aside></div>`;
}
function draw(list,n){
  // Choose unseen items first without duplicating a question within a round.
  return shuffle(list).sort((a,b)=>(state.history[a]?.tries||0)-(state.history[b]?.tries||0)).slice(0,n);
}
function sampleDomain(mode,d,n){
  const candidates=pool.filter(k=>questions[k].domain===d);
  const group=k=>questions[k].id;
  const scenario=candidates.filter(k=>questions[k].set.startsWith('d'));
  const sorted=draw(mode==='quick'?candidates:scenario,Infinity);
  const distinct=[...new Set(sorted.map(group))];
  // Cover different topics before taking a second item from the same lesson.
  const first=distinct.slice(0,n).map(id=>sorted.find(k=>group(k)===id));
  return first.concat(sorted.filter(k=>!first.includes(k))).slice(0,n);
}
function makeRound(mode){
  let title=modes[mode]?.[0],ids=[];
  if(['quick','diagnostic','exam'].includes(mode)){
    const sizes=mode==='exam'?[14,22,17,24,13]:Array(5).fill(mode==='quick'?1:2);
    ids=shuffle(sizes.flatMap((n,d)=>sampleDomain(mode,d+1,n)));
  }else if(mode==='misses')ids=draw(missed(),15);
  else if(mode==='shaky')ids=draw(shaky(),15);
  else if(mode==='weak'){
    const idsWeak=weakTopics().map(t=>t.id);
    ids=draw(all.filter(k=>idsWeak.includes(questions[k].id)),10);
  }
  else if(mode.startsWith('domain-')){
    const d=Number(mode.slice(7));title=domains[d];
    ids=draw(all.filter(k=>questions[k].domain===d),10);
  }else if(mode.startsWith('set-')){
    ids=shuffle(all.filter(k=>questions[k].set===mode.slice(4)));
    title=notes[questions[ids[0]]?.id]?.title;
  }else if(Object.hasOwn(notes,mode)){
    ids=shuffle(topicQs(mode));title=notes[mode].title;
  }
  return {mode,title,ids,i:0,answers:{},flags:{},confidence:{},end:mode==='exam'?Date.now()+5400000:null};
}
function startRound(mode){
  if(!Object.hasOwn(state.active,mode)||!state.active[mode].ids.every(id=>questions[id])){
    session=makeRound(mode);
    if(!session.ids.length){location.hash='practice';return}
    state.active[mode]=session;save();
  }else session=state.active[mode];
  session.confidence??={};
  showQuestion();
  if(session.end){
    function tick(){
      const secs=Math.ceil((session.end-Date.now())/1000);
      if(secs<=0){finish(true);return}
      if($('#clock'))$('#clock').textContent=Math.floor(secs/60)+':'+String(secs%60).padStart(2,'0');
    }
    clock=setInterval(tick,500);tick();
  }
}
function showQuestion(){
  const {i,ids,answers,flags,title,end}=session;
  const k=ids[i],q=questions[k],chosen=answers[k],answered=chosen!==undefined;
  const reveal=answered&&!end,last=i===ids.length-1;
  main.innerHTML=`<section class="narrow question" data-qid="${k}">
    <div class="between">${trail('practice',end?'Leave · timer continues':'Save & leave')}<strong id="clock" class="clock"></strong></div>
    ${bar(esc(title),i+1,ids.length)}
    <h2>${fmt(q.prompt)}</h2>
    <div class="stack">${q.options.map((option,j)=>{
      const cls=reveal?(j===q.answer?'right':chosen===j?'wrong':''):chosen===j?'selected':'';
      return `<button class="choice ${cls}" data-option="${j}" aria-pressed="${chosen===j}" ${reveal?'disabled':''}><b>${'ABCD'[j]}</b><span>${fmt(option)}</span></button>`;
    }).join('')}</div>
    ${reveal?`<div id="feedback" class="panel" role="status"><h3 class="${chosen===q.answer?'good':'bad'}">${chosen===q.answer?'Correct':'Correct answer: '+'ABCD'[q.answer]}</h3><p class="mt">${fmt(q.why)}</p><div class="mt">${link('note/'+q.id,esc(notes[q.id].title),'chip')}</div>
      <div class="actions"><button data-guess class="${session.confidence[k]==='guess'?'selected':''}">Guessed</button><button data-sure class="${session.confidence[k]==='sure'?'selected':''}">Sure</button></div></div>`:''}
    <div class="actions">
    ${end?`${i?'<button data-prev>Back</button>':''}<button data-flag>${flags[k]?'Unflag':'Flag'}</button><button data-summary>Review</button>`:''}
    ${answered||end?`<button class="primary" data-next ${reveal&&!session.confidence[k]?'disabled':''}>${last?(end?'Review answers':'See results'):answered?'Next question':'Skip'}</button>`:''}
    </div><p class="shortcut muted mt">Press 1–4 to answer${reveal?' · Enter to continue':''}</p></section>`;
  main.querySelectorAll('[data-option]').forEach((el,j)=>el.onclick=()=>{
    if(end&&Date.now()>=end)return finish(true);
    answers[k]=j;save();showQuestion();
    if(!end)$('[data-next]')?.focus();
  });
  if(reveal){
    $('[data-guess]').onclick=()=>{session.confidence[k]='guess';save();showQuestion()};
    $('[data-sure]').onclick=()=>{session.confidence[k]='sure';save();showQuestion()};
  }
  if(end){
    if(i)$('[data-prev]').onclick=()=>move(i-1);
    $('[data-flag]').onclick=()=>{flags[k]=!flags[k];save();showQuestion()};
    $('[data-summary]').onclick=reviewExam;
  }
  if($('[data-next]'))$('[data-next]').onclick=()=>last?(end?reviewExam():finish(false)):move(i+1);
}
function move(i){session.i=i;save();showQuestion();scrollTo(0,0);main.focus()}
function reviewExam(){
  main.innerHTML=`<div class="narrow"><div class="between"><h1>Check your round</h1><strong class="clock" id="clock"></strong></div>
    <p class="mt">${Object.keys(session.answers).length} of ${session.ids.length} answered. Unanswered questions count as incorrect.</p>
    <div class="actions"><button class="primary" id="submit">Submit round</button><button id="return">Keep working</button></div>
    <div class="actions">${session.ids.map((k,i)=>`<button data-jump="${i}" class="chip ${session.answers[k]===undefined?'bad':'good'}">${i+1} ${session.flags[k]?'· Flagged':session.answers[k]===undefined?'· Blank':'· Answered'}</button>`).join('')}</div></div>`;
  main.querySelectorAll('[data-jump]').forEach(el=>el.onclick=()=>move(+el.dataset.jump));
  $('#return').onclick=showQuestion;$('#submit').onclick=()=>finish(false);scrollTo(0,0);
}
function finish(timeout){
  clearInterval(clock);
  const {mode,ids,answers,title}=session;
  if(state.daily?.date!==today())state.daily={date:today(),keys:[]};
  state.daily.keys=[...new Set([...state.daily.keys,...Object.keys(answers)])].slice(0,5);
  let score=0;
  for(const k of ids){
    if(!Object.hasOwn(answers,k))continue;
    const ok=answers[k]===questions[k].answer;
    if(ok)score++;
    const h=state.history[k]??={tries:0,first:ok};
    h.tries++;h.last=ok;
    if(ok&&session.confidence?.[k]==='guess')state.shaky[k]=true;
    else delete state.shaky[k];
  }
  const r={mode,ids,answers,title,score,date:Date.now(),timeout};
  state.rounds.unshift(r);state.rounds.length=Math.min(20,state.rounds.length);
  delete state.active[mode];save();location.replace('#score/0');
}
function score(r){
  const {mode,title,score,ids,answers}=r;
  const wrong=ids.filter(k=>answers[k]!==questions[k].answer);
  const lesson=mode.startsWith('set-')?questions[ids[0]].id:mode;
  const target=wrong.length?questions[wrong[0]].id:mode==='diagnostic'?topics[0]:course[course.indexOf(lesson)+1];
  const targetLink=target&&(wrong.length||course.includes(lesson)||mode==='diagnostic')?link('note/'+target,(wrong.length?'Revisit: ':'Next: ')+esc(notes[target].title)):'';
  const blanks=ids.length-Object.keys(answers).length;
  main.innerHTML=`<section class="narrow" id="results">${trail('practice','Practice')}
    ${banner(score===ids.length?'summit':'desk',esc(title)+' · '+(r.timeout?'Time up':'Complete'),`${score} / ${ids.length} correct`,`${percent(score,ids.length)} this round. Not a CompTIA scaled score.`)}
    <div class="panel mt">
    ${blanks?`<p class="mt">${blanks} unanswered. They count against this score, but not as attempts.</p>`:''}
    ${domains.map((name,d)=>{
      const ks=ids.filter(k=>questions[k].domain===d);
      return ks.length?`<div class="mt">${bar(name,ks.filter(k=>!wrong.includes(k)).length,ks.length)}</div>`:'';
    }).join('')}
    <div class="actions">${targetLink}${missed().length?cta('drill/misses','Review mistakes'):link('lab','Try a field case')}${link('learn','Study map')}</div>
    ${course.includes(lesson)&&!state.read[lesson]?'<button class="chip mt" id="readAfter">Mark lesson as read</button>':''}</div>
    <h2 class="gap">Answer review</h2><div class="stack mt">${[...wrong,...ids.filter(k=>!wrong.includes(k))].map(k=>{
      const q=questions[k],ok=!wrong.includes(k);
      return `<details><summary class="row"><span class="${ok?'good':'bad'}">${ok?'Correct':answers[k]===undefined?'Skipped':'Missed'}</span><span>${fmt(q.prompt)}</span>${icon('chev')}</summary>
      <div class="panel"><p>Your answer: ${fmt(q.options[answers[k]]??'No answer')}</p><strong class="good">Correct: ${fmt(q.options[q.answer])}</strong>
      <p class="mt">${fmt(q.why)}</p><div class="mt">${link('note/'+q.id,esc(notes[q.id].title),'chip')}</div></div></details>`;
    }).join('')}</div></section>`;
  if($('#readAfter'))$('#readAfter').onclick=e=>{state.read[lesson]=true;save();e.currentTarget.textContent='Read ✓';e.currentTarget.disabled=true};
}
function openDeck(mode){
  const list=cards.filter(c=>mode==='all'||String(notes[c.id].domain)===mode||c.id===mode);
  if(!list.length){location.hash='practice';return}
  const order=c=>state.recall[c.key]?.due??Date.now();
  const queue=shuffle(list).sort((a,b)=>order(a)-order(b)).slice(0,10);
  deck={queue,total:queue.length,known:0};
  flip(false);
}
function flip(revealed){
  const c=deck.queue[0];
  const back=trail('practice','Practice');
  if(!c){
    main.innerHTML=`<section class="narrow">${back}<div class="hero banner">${$('#ridge').innerHTML}<div class="intro">${heading(`${deck.known} of ${deck.total} recalled`,'Cards marked “again” come first next time. Recalled cards return after 1, 3, 7, then 14 days.')}</div></div><div>
      <div class="actions"><button class="primary" id="more">Another round</button>${link('learn','Study map')}</div></div></section>`;
    $('#more').onclick=()=>openDeck('all');return;
  }
  main.innerHTML=`<section class="narrow">${back}${bar('Recall',deck.total-deck.queue.length+1,deck.total)}
    <div class="panel flash ${revealed?'revealed':''}">${art('chapter'+notes[c.id].domain,'flash-art')}<div class="eyebrow">Objective ${notes[c.id].objective}</div>
    <h2>${esc(c.front)}</h2>${revealed?`<p>${esc(c.back)}</p>${deck.attempt?`<p class="muted">You wrote: ${esc(deck.attempt)}</p>`:''}${link('note/'+c.id,'Open lesson','textlink')}`:`<textarea id="attempt" placeholder="Write the answer before you reveal it.">${esc(deck.attempt||'')}</textarea>`}</div>
    <div class="actions center">${revealed?'<button data-again>Again</button><button class="primary" data-known>Got it</button>':'<button class="primary" data-flip disabled>Reveal answer</button>'}</div></section>`;
  function rate(ok){
    const stage=ok?Math.min(4,(state.recall[c.key]?.stage||0)+1):0;
    state.recall[c.key]={stage,due:Date.now()+[0,1,3,7,14][stage]*86400000};
    save();deck.queue.shift();if(ok)deck.known++;flip(false);
  }
  if(revealed){$('[data-again]').onclick=()=>{deck.attempt='';rate(false)};$('[data-known]').onclick=()=>{deck.attempt='';rate(true)}}
  else {
    const box=$('#attempt'), revealBtn=$('[data-flip]');
    const sync=()=>{deck.attempt=box.value;revealBtn.disabled=box.value.trim().length<3};
    box.oninput=sync;sync();
    revealBtn.onclick=()=>flip(true);
  }
}
function lab(index){
  if(!index||!cases[+index]){
    main.innerHTML=`${banner('lab',icon('lab')+` Field lab · ${Object.keys(state.labs).length} / ${cases.length} cases`,'On the night shift.','Read the evidence, make a decision and write a handoff for the morning crew.')}
      <div class="grid gap">${cases.map((c,i)=>{
        const d=notes[c.topic].domain;
        return `<section class="tile" style="--tint:${colors[d]}"><span class="label">${icon(paths[d])}Domain ${d} · ${c.tasks.length} decisions</span><h2>${esc(c.title)}</h2><p>${esc(c.brief)}</p>
        ${link('lab/'+i,state.labs[i]?'Retry · last score '+state.labs[i]:'Open case '+icon('arrow'))}</section>`;
      }).join('')}</div>`;
    return;
  }
  const c=cases[+index];
  main.innerHTML=`<section class="narrow">${trail('lab','All field cases')}
    ${heading(esc(c.title),esc(c.brief))}<div class="panel gap"><h3>Evidence · simulated</h3><pre class="mt">${esc(c.exhibit)}</pre></div>
    <form>${c.tasks.map((t,i)=>`<label class="decision"><strong>${i+1}. ${esc(t.prompt)}</strong>
      <select required><option value="">Choose a response</option>${t.options.map((o,j)=>`<option value="${j}">${esc(o)}</option>`).join('')}</select></label>`).join('')}
    <div class="gap"><label for="handoff"><strong>Shift handoff</strong> · Compare your reasoning after you submit</label>
    <textarea required id="handoff" class="mt" placeholder="What do you know? What’s still uncertain? Who should do what next?"></textarea>
    <small>Use only the fictional evidence above. Your text is not stored or graded.</small></div>
    <div class="actions"><button class="primary" data-grade>Check decisions</button></div></form>
    <div id="debrief" class="gap" aria-live="polite"></div></section>`;
  $('form').onsubmit=e=>{
    e.preventDefault();
    if(!$('#handoff').value.trim()){$('#handoff').value='';$('#handoff').reportValidity();return}
    const inputs=main.querySelectorAll('select');
    let n=0;
    const rows=c.tasks.map((t,i)=>{
      const ok=+inputs[i].value===t.answer;
      inputs[i].disabled=true;if(ok)n++;
      return `<div class="result"><strong class="${ok?'good':'bad'}">${i+1}. ${ok?'Correct':'Revisit'} · ${esc(t.options[t.answer])}</strong><p>${esc(t.why)}</p></div>`;
    }).join('');
    $('#handoff').readOnly=true;
    state.labs[index]=`${n}/${c.tasks.length}`;save();$('[data-grade]').hidden=true;
    $('#debrief').innerHTML=`<h2 class="barhead">${state.labs[index]} decisions correct</h2>${rows}
      <div class="callout"><strong>Model handoff</strong><p class="mt">${esc(c.handoff)}</p></div>
      <div class="actions">${link('note/'+c.topic,'Study the lesson')}${cta('lab','All cases')}</div>
      <div class="actions">${c.sources.map(s=>`<a class="chip" target="_blank" href="${encodeURI(s)}">${esc(s.split('/').pop())}</a>`).join('')}</div>`;
    $('#debrief').scrollIntoView();
  };
}
function glossary(mode){
  if(mode==='drill')return glossaryDrill();
  main.innerHTML=`<section class="narrow">${heading('Glossary',`${terms.length} exam acronyms. Each card has the expansion, a plain definition, and a memory cue.`)}
    <div class="actions"><button class="primary" id="drillTerms">Practice 8 terms</button></div>
    <input type="search" id="term" class="search" aria-label="Find a term" placeholder="Search by acronym, expansion, or definition">
    <div class="letters" id="letters"></div>
    <div class="termgrid" id="terms"></div></section>`;
  const letters=[...new Set(terms.map(t=>t.k[0].toUpperCase()))];
  $('#letters').innerHTML=`<button class="chip" data-letter="">All</button>`+letters.map(l=>`<button class="chip" data-letter="${l}">${l}</button>`).join('');
  let letter='';
  function filter(){
    const s=$('#term').value.trim().toLowerCase();
    const rows=terms.filter(t=>(!letter||t.k[0].toUpperCase()===letter)&&`${t.k} ${t.name} ${t.def} ${t.cue}`.toLowerCase().includes(s));
    $('#terms').innerHTML=rows.map(t=>`<article class="termcard"><div class="between"><b>${esc(t.k)}</b><span class="meta">${esc(t.name)}</span></div><p>${esc(t.def)}</p><small>${esc(t.cue)}</small></article>`).join('')||'<div class="panel">No match. Try a shorter word.</div>';
  }
  $('#term').oninput=filter;
  $('#letters').onclick=e=>{
    const btn=e.target.closest('[data-letter]');
    if(!btn)return;
    letter=btn.dataset.letter;
    $('#letters').querySelectorAll('[data-letter]').forEach(el=>el.classList.toggle('selected',el===btn));
    filter();
  };
  $('#drillTerms').onclick=()=>location.hash='glossary/drill';
  filter();
}
function glossaryDrill(){
  const known=state.terms||{};
  const queue=shuffle(terms).sort((a,b)=>(known[a.k]?.due||0)-(known[b.k]?.due||0)).slice(0,8);
  let i=0, shown=false, got=0;
  function paint(){
    if(i>=queue.length){
      main.innerHTML=`<section class="narrow">${trail('glossary','Glossary')}<div class="panel"><h1>${got} of ${queue.length} recalled</h1><p class="muted mt">Missed terms come back first next time.</p><div class="actions"><button class="primary" id="againTerms">Another 8</button>${link('learn','Study map')}</div></div></section>`;
      $('#againTerms').onclick=glossaryDrill;return;
    }
    const t=queue[i];
    main.innerHTML=`<section class="narrow">${trail('glossary','Glossary')}${bar('Glossary recall',i+1,queue.length)}
      <article class="panel termcard flash"><div class="eyebrow">${esc(t.k)}</div><h2>${shown?esc(t.name):'What does this acronym mean?'}</h2>
      ${shown?`<p>${esc(t.def)}</p><small>${esc(t.cue)}</small>`:'<small>Say the expansion and the meaning before you check.</small>'}</article>
      <div class="actions center">${shown?'<button data-miss>Missed</button><button class="primary" data-got>Got it</button>':'<button class="primary" data-reveal>Reveal</button>'}</div></section>`;
    if(!shown)$('[data-reveal]').onclick=()=>{shown=true;paint()};
    else {
      const rate=ok=>{
        state.terms??={};
        state.terms[t.k]={due:Date.now()+(ok?3:0)*86400000};
        if(ok)got++;
        save();i++;shown=false;paint();
      };
      $('[data-miss]').onclick=()=>rate(false);
      $('[data-got]').onclick=()=>rate(true);
    }
  }
  paint();
}
function render(){
  clearInterval(clock);
  route=location.hash.slice(1)||'learn';
  const [view,id]=route.split('/');
  const section=({note:'learn',pretest:'learn',score:'practice',drill:'practice',cards:'practice'})[view]||view;
  document.querySelectorAll('nav a').forEach(a=>{
    if(a.hash==='#'+section)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  if(view==='note'&&Object.hasOwn(notes,id))readNote(id);
  else if(view==='pretest'&&id)pretest(id);
  else if(view==='practice')practice();
  else if(view==='drill'&&id)startRound(id);
  else if(view==='score'&&state.rounds[+id])score(state.rounds[+id]);
  else if(view==='cards')openDeck(id);
  else if(view==='lab')lab(id);
  else if(view==='glossary')glossary(id);
  else learn();
  main.dataset.route=route;
  document.title=(main.querySelector('h1')?.textContent||'Practice')+' · Security+ SY0-801';
  main.focus();scrollTo(0,0);
}
window.addEventListener('hashchange',render);
window.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,textarea,select,[contenteditable]'))return;
  const shortcut=/^[1-4]$/.test(e.key)?`[data-option="${Number(e.key)-1}"]`:e.code==='Space'?'[data-flip]':null;
  const button=shortcut&&$(shortcut);
  if(button&&!button.disabled){e.preventDefault();button.click()}
});
render();
