// Exercise the same file:// path as the learner. No server or real browser profile.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');
const path=require('node:path');
(async()=>{
  const browser=await chromium.launch(process.env.CHROME ? {executablePath:process.env.CHROME} : {});
  try {
    const page=await browser.newPage({viewport:{width:1360,height:960},offline:true});
    const errors=[];
    page.on('pageerror',err=>errors.push(err.message));
    page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push(r.url())});
    page.setDefaultTimeout(8000);
    const click=selector=>page.locator(selector).first().click();
    const go=async hash=>{await page.evaluate(h=>location.hash=h,hash);await page.waitForFunction(h=>document.querySelector('main')?.dataset.route===h,hash)};
    const fits=async()=>assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),page.url());
    await page.goto(pathToFileURL(path.resolve(__dirname,'../canvas.html')).href);
    assert.equal(await page.locator('#bank').count(),1,'Dashboard must embed lessons offline');
    const bank=await page.evaluate(()=>JSON.parse(document.querySelector('#bank').textContent));
    assert.equal(bank.topics.length,50);
    assert.equal(bank.primers.length,5);
    assert.equal(bank.cases.length,12);
    assert.equal(bank.cards.length,165);
    assert.equal(bank.pairs.length,55);
    assert.equal(new Set(bank.cards.map(c=>c.key)).size,165);
    assert.ok(bank.cards.every(c=>c.also[0]!==c.front && c.also[1].length>=25));
    assert.ok(bank.terms.length>=100);
    for(const {k,name,def} of bank.terms){
      assert.ok(!def.toLowerCase().includes(name.toLowerCase()) && !new RegExp(`\\b${k}\\b`,'i').test(def),`${k}: short-answer clue reveals the term`);
    }
    assert.equal(await page.locator('img.chapter').count(),6);
    assert.ok(await page.locator('[data-glass-host]').count(),'Liquid Glass controls must mount');
    assert.ok(await page.locator('canvas').count(),'Liquid Glass must draw a canvas');
    const checkArt=async()=>{
      assert.ok(await page.locator('img').count());
      await page.evaluate(()=>Promise.all([...document.images].map(im=>im.decode())));
      assert.ok(await page.evaluate(()=>[...document.images].every(im=>im.naturalWidth>0&&im.src.startsWith('data:image/webp;'))));
    };
    await checkArt();
    await fits();
    await page.screenshot({path:'/tmp/security-study.png',fullPage:true});
    await page.setViewportSize({width:375,height:812});
    await page.screenshot({path:'/tmp/security-mobile.png'});
    await page.setViewportSize({width:1360,height:960});
    // Regressions Arya reported: tiny tab icons, and a correct answer that did not turn green.
    for(const [w,h] of [[1360,960],[375,812]]){
      await page.setViewportSize({width:w,height:h});
      const icons=await page.$$eval('.study-tabs [role=tab] svg',els=>els.map(el=>{const r=el.getBoundingClientRect();return [r.width,r.height]}));
      assert.equal(icons.length,4);
      assert.ok(icons.every(([x,y])=>x>=28&&y>=28),`Tab icons at ${w}px: ${JSON.stringify(icons)}`);
    }
    await page.setViewportSize({width:1360,height:960});
    const rgb=(sel,prop)=>page.locator(sel).first().evaluate((el,p)=>{
      const c=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
      c.fillStyle=getComputedStyle(el)[p];c.fillRect(0,0,1,1);return [...c.getImageData(0,0,1,1).data].slice(0,3);
    },prop);
    const lum=c=>c.map(v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
    const contrast=(x,y)=>{const [hi,lo]=[lum(x),lum(y)].sort((m,n)=>n-m);return (hi+.05)/(lo+.05)};
    const checkGreen=async()=>{
      for(const sel of ['.choice.right','#feedback']){
        await page.waitForTimeout(250);
        const bg=await rgb(sel,'backgroundColor'),line=await rgb(sel,'borderTopColor'),ink=await rgb(sel,'color');
        assert.ok(bg[1]>bg[0]&&bg[1]>bg[2]&&line[1]>line[0]+40&&line[1]>line[2]+20,`${sel} must be green: ${bg} / ${line}`);
        assert.ok(contrast(bg,ink)>=7,`${sel} contrast ${contrast(bg,ink).toFixed(1)}`);
      }
      assert.ok(parseFloat(await page.locator('#feedback p').first().evaluate(el=>getComputedStyle(el).fontSize))>=17,'Explanation must be easy to read');
    };
    const warmUp=async()=>{
      await page.waitForSelector('[data-pretest], article');
      while(await page.locator('[data-pretest]').count()){
        await click('[data-option="0"]');
        await page.waitForSelector('#feedback');
        await click('[data-next], [data-open-lesson]');
        await page.waitForTimeout(60);
      }
      await page.waitForSelector('article');
    };
    await click('.hero .primary');
    await warmUp();
    await page.waitForSelector('article h2');
    await page.fill('#explain','The unsaved change lived only in memory, so a power loss drops it.');
    await click('#mark');
    await page.reload();
    assert.match(await page.locator('#mark').innerText(),/unread/);
    await go('learn');
    for (const [d,id] of [[1,'non-repudiation-and-digital-signatures'],[2,'malware']]){
      await click(`#domain${d} summary`);
      await click(`#domain${d} a[href="#pretest/${id}"], #domain${d} a[href="#note/${id}"]`);
      await warmUp();
      assert.ok((await page.locator('article').innerText()).length>850);
      await go('learn');
    }
    await go('drill/cia-triad');
    const answer=async()=>bank.questions[await page.locator('[data-qid]').getAttribute('data-qid')].answer;
    const size=Object.values(bank.questions).filter(q=>q.id==='cia-triad').length;
    for(let i=0;i<size;i++){
      const correct=await answer();
      await click(`[data-option="${i===0?(correct+1)%4:correct}"]`);
      assert.ok((await page.locator('#feedback').innerText()).length>20);
      if(i===0){
        await checkGreen();
        await page.click('.theme');await checkGreen();await page.click('.theme');
        assert.ok(await page.locator('.choice.wrong').count(),'The wrong pick must be marked');
      }
      await click(i===0?'[data-next]':i===1?'[data-guess]':'[data-sure]');
    }
    await page.waitForSelector('#results');
    assert.equal(await page.evaluate(()=>state.rounds[0].score),size-1);
    assert.equal(await page.evaluate(()=>Object.keys(state.shaky).length),1);
    // Scoring: latest answers decide the level. One miss and one guess out of the round.
    const expected=Math.round((size-1.5)/size*100);
    assert.match(await page.locator('#results .level').first().innerText(),new RegExp(`${expected}%`));
    await checkArt();
    await page.reload();
    await go('practice');
    await checkArt();
    await page.screenshot({path:'/tmp/security-practice.png'});
    await click('a[href="#drill/misses"]');
    await click(`[data-option="${await answer()}"]`);
    await click('[data-sure]');
    await page.waitForSelector('#results');
    assert.equal(await page.evaluate(()=>missed().length),0);
    const fixed=Math.round((size-.5)/size*100);
    assert.match(await page.locator('#results .level').first().innerText(),new RegExp(`${fixed}%`),'Fixing a mistake must raise the topic');
    await go('cards/all');
    await page.fill('#attempt','A guessed definition from memory.');
    await click('[data-flip]');
    await click('[data-again]');
    await go('learn');
    assert.ok(await page.locator('#today').count());
    await go('lab');
    await checkArt();
    await page.screenshot({path:'/tmp/security-lab.png'});
    assert.equal(bank.examTasks.length,12);
    for(const [i,t] of bank.examTasks.entries()){
      await go('task/'+i);
      if(t.kind==='order')for(let j=0;j<t.items.length;j++)await click(`[data-step="${j}"]`);
      else for(const [j,item] of t.items.entries())await click(`[data-item="${j}"] [data-target="${item.answer}"]`);
      await click('[data-check]');
      assert.equal(await page.evaluate(n=>state.tasks[n],i),`${t.items.length}/${t.items.length}`,t.title);
    }
    await go('task/0');
    for(const j of [1,0,2,3,4])await click(`[data-step="${j}"]`);
    await click('[data-check]');
    assert.equal(await page.evaluate(()=>state.tasks[0]),'3/5');
    await go('lab/0');
    const selects=page.locator('select');
    assert.equal(await selects.count(),bank.cases[0].tasks.length);
    for(const [i,t] of bank.cases[0].tasks.entries())await selects.nth(i).selectOption(String(t.answer));
    await page.fill('textarea','The record shows a change. Verify the request with the owner.');
    await click('[data-grade]');
    assert.ok((await page.locator('main').innerText()).includes(bank.cases[0].handoff));
    await go('glossary');
    await page.fill('input[type="search"]','RTO');
    const gloss=await page.locator('main').innerText();
    assert.match(gloss,/Recovery Time Objective/);
    assert.match(gloss,/target time to restore/);
    assert.match(gloss,/maximum tolerable downtime/);
    await go('glossary/drill');
    await click('[data-reveal]');
    assert.ok((await page.locator('.termcard .good p').innerText()).length>20);
    await click('[data-got]');
    await go('drill/diagnostic');
    assert.equal(await page.evaluate(()=>new Set(session.ids.map(k=>questions[k].id)).size),10);
    await page.keyboard.press('2');
    await page.waitForSelector('#feedback');
    await click('[data-sure], [data-next]');
    await go('learn');
    assert.equal(await page.locator('.daily .lit').count(),5);
    assert.match(await page.locator('.streak').innerText(),/1 day/);
    // Leaving an untimed round early keeps what was answered.
    const before=await page.evaluate(()=>Object.values(state.history).reduce((n,h)=>n+h.tries,0));
    await go('drill/quick');
    await click(`[data-option="${await answer()}"]`);
    await click('[data-sure]');
    await go('learn');
    assert.equal(await page.evaluate(()=>Object.values(state.history).reduce((n,h)=>n+h.tries,0)),before+1);
    // Endless: never repeats, starts with open mistakes, and keeps only what was answered.
    await go('drill/endless');
    const seen=new Set();
    for(let i=0;i<14;i++){
      const k=await page.locator('[data-qid]').getAttribute('data-qid');
      assert.ok(!seen.has(k),'Endless repeated '+k);seen.add(k);
      const a=await answer();
      await click(`[data-option="${i%4?a:(a+1)%4}"]`);
      assert.equal(await page.locator('.choice').count(),4,'Old options must leave the screen');
      if(i%4===0)assert.ok((await page.locator('.choice.wrong .whynot').innerText()).length>25,'The wrong pick explains itself');
      await click(i%4?'[data-sure]':'[data-next]');
    }
    await click('[data-finish]');
    await page.waitForSelector('#results');
    assert.equal(await page.evaluate(()=>state.rounds[0].ids.length),14);
    assert.ok(await page.evaluate(()=>state.rounds[0].xp>=100));
    // A lesson asks one question partway through, and it counts.
    await go('note/malware');
    const tries=()=>page.evaluate(()=>Object.values(state.history).reduce((n,h)=>n+h.tries,0));
    const t0=await tries();
    await click('#checkin [data-option="1"]');
    await page.waitForSelector('#checkin #feedback');
    assert.equal(await tries(),t0+1);
    assert.ok(await page.locator('article .figure img').count(),'Every lesson has a drawing');
    await go('learn');
    await page.waitForSelector('#readiness .big');
    assert.match(await page.locator('#readiness .big').innerText(),/^\d+%$/);
    await go('practice');
    assert.equal(await page.locator('#ready .line').count(),4);
    const previous=await page.evaluate(()=>Object.values(state.history).reduce((n,h)=>n+h.tries,0));
    await go('drill/exam');
    const dist=await page.evaluate(()=>session.ids.reduce((a,id)=>{const q=bank.questions[id]||bank.notes[bank.examTasks[id.slice(5)].topic];a[q.domain-1]++;return a},[0,0,0,0,0]));
    assert.deepEqual(dist,[14,22,17,24,13]);
    // Three exam tasks open the mock. Work on them is kept, and the layout stays put after going back.
    assert.equal(await page.evaluate(()=>session.ids.findIndex(k=>!k.startsWith('task:'))),3);
    const first=bank.examTasks[(await page.locator('[data-qid]').getAttribute('data-qid')).slice(5)];
    const steps=()=>page.$$eval('.focus [data-step], .focus [data-item]',els=>els.map(el=>el.dataset.step||el.dataset.item));
    const layout=await steps();
    if(first.kind==='order')for(let j=0;j<first.items.length;j++)await click(`[data-step="${j}"]`);
    else for(const [j,item] of first.items.entries())await click(`[data-item="${j}"] [data-target="${item.answer}"]`);
    assert.equal(await page.locator('.choice.right,.chip.right,#feedback').count(),0,'A mock must not give answers away');
    await click('[data-next]');
    await click('[data-prev]');
    assert.deepEqual(await steps(),layout);
    await click('[data-summary]');
    await click('[data-jump="3"]');
    await click('[data-option="0"]');
    assert.equal(await page.locator('#feedback').count(),0);
    await click('[data-next]');
    await page.reload();
    await page.waitForSelector('[data-qid]');
    assert.equal(await page.evaluate(()=>session.i),4);
    await click('[data-flag]');
    await click('[data-summary]');
    assert.match(await page.locator('[data-jump="4"]').innerText(),/Flagged/);
    await click('[data-jump="4"]');
    await page.evaluate(()=>session.end=Date.now()-1000);
    await page.waitForSelector('#results');
    assert.equal(await page.evaluate(()=>state.rounds[0].ids.length),90);
    assert.ok(await page.evaluate(()=>state.rounds[0].score>=1&&state.mocks.length===1));
    assert.equal(await page.evaluate(()=>Object.values(state.history).reduce((n,h)=>n+h.tries,0)),previous+1);
    await page.setViewportSize({width:375,height:812});
    for(const route of ['learn','practice','lab','glossary','glossary/drill','cards/all','drill/quick','score/0',...bank.examTasks.map((_,i)=>'task/'+i),...bank.cases.map((_,i)=>'lab/'+i),...Object.keys(bank.notes).map(id=>'note/'+id)]){
      await go(route);
      await fits();
    }
    assert.deepEqual(errors,[]);
    console.log(`Offline OK: ${bank.topics.length} topics, ${Object.keys(bank.questions).length} MCQs, ${bank.cards.length} cards, ${bank.pairs.length} comparisons, ${bank.terms.length} terms, ${bank.cases.length} cases, ${bank.examTasks.length} exam tasks. Icons, green answers, scoring, review, timed mock, persistence and mobile passed.`);
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
