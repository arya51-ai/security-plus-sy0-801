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
    assert.equal(bank.cards.length,150);
    assert.ok(bank.terms.length>=100);
    assert.equal(await page.locator('img.chapter').count(),6);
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
    await click('.hero .primary');
    await page.waitForSelector('[data-pretest], article h2');
    if(await page.locator('[data-pretest]').count()){
      await click('[data-option="0"]');
      await click('[data-next]');
      if(await page.locator('[data-option]').count()){
        await click('[data-option="0"]');
        await click('[data-next]');
      }
      await click('[data-open-lesson]');
    }
    await page.waitForSelector('article h2');
    await page.fill('#explain','The unsaved change lived only in memory, so a power loss drops it.');
    await click('#mark');
    await page.reload();
    assert.match(await page.locator('#mark').innerText(),/unread/);
    await go('learn');
    for (const [d,id] of [[1,'non-repudiation-and-digital-signatures'],[2,'malware']]){
      await click(`#domain${d} summary`);
      await click(`#domain${d} a[href="#pretest/${id}"], #domain${d} a[href="#note/${id}"]`);
      await page.waitForSelector('[data-pretest], article');
      if(await page.locator('[data-pretest]').count()){
        await click('[data-option="0"]');
        await click('[data-next]');
        if(await page.locator('[data-option]').count()){
          await click('[data-option="0"]');
          await click('[data-next]');
        }
        await click('[data-open-lesson]');
      }
      await page.waitForSelector('article');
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
      if(await page.locator('[data-sure]').count())await click(i===0?'[data-guess]':'[data-sure]');
      await click('[data-next]');
    }
    await page.waitForSelector('#results');
    assert.equal(await page.evaluate(()=>state.rounds[0].score),size-1);
    await checkArt();
    await page.reload();
    await go('practice');
    await checkArt();
    await page.screenshot({path:'/tmp/security-practice.png'});
    await click('a[href="#drill/misses"]');
    await click(`[data-option="${await answer()}"]`);
    await click('[data-sure]');
    await click('[data-next]');
    await page.waitForSelector('#results');
    assert.equal(await page.evaluate(()=>missed().length),0);
    await go('cards/all');
    await page.fill('#attempt','A guessed definition from memory.');
    await click('[data-flip]');
    await click('[data-again]');
    await go('learn');
    assert.ok(await page.locator('#today').count());
    await go('lab');
    await checkArt();
    await page.screenshot({path:'/tmp/security-lab.png'});
    await go('lab/0');
    const selects=page.locator('select');
    assert.equal(await selects.count(),bank.cases[0].tasks.length);
    for(const [i,t] of bank.cases[0].tasks.entries())await selects.nth(i).selectOption(String(t.answer));
    await page.fill('textarea','The record shows a change. Verify the request with the owner.');
    await click('[data-grade]');
    assert.ok((await page.locator('main').innerText()).includes(bank.cases[0].handoff));
    await go('glossary');
    await page.fill('input[type="search"]','RTO');
    assert.match(await page.locator('main').innerText(),/Recovery Time Objective/);
    await go('drill/diagnostic');
    assert.equal(await page.evaluate(()=>new Set(session.ids.map(k=>questions[k].id)).size),10);
    await page.keyboard.press('2');
    await page.waitForSelector('#feedback');
    await click('[data-sure]');
    await go('learn');
    assert.equal(await page.locator('.daily .lit').count(),5);
    const previous=await page.evaluate(()=>Object.values(state.history).reduce((n,h)=>n+h.tries,0));
    await go('drill/exam');
    const dist=await page.evaluate(()=>session.ids.reduce((a,id)=>{a[bank.questions[id].domain-1]++;return a},[0,0,0,0,0]));
    assert.deepEqual(dist,[14,22,17,24,13]);
    await click('[data-option="0"]');
    assert.equal(await page.locator('#feedback').count(),0);
    await click('[data-next]');
    await page.reload();
    await page.waitForSelector('[data-qid]');
    assert.equal(await page.evaluate(()=>session.i),1);
    await click('[data-flag]');
    await click('[data-summary]');
    assert.match(await page.locator('[data-jump="1"]').innerText(),/Flagged/);
    await click('[data-jump="1"]');
    await page.evaluate(()=>session.end=Date.now()-1000);
    await page.waitForSelector('#results');
    assert.equal(await page.evaluate(()=>state.rounds[0].ids.length),90);
    assert.equal(await page.evaluate(()=>Object.values(state.history).reduce((n,h)=>n+h.tries,0)),previous+1);
    await page.setViewportSize({width:375,height:812});
    for(const route of ['learn','practice','lab','glossary','cards/all','drill/quick',...bank.cases.map((_,i)=>'lab/'+i),...Object.keys(bank.notes).map(id=>'note/'+id)]){
      await go(route);
      await fits();
    }
    assert.deepEqual(errors,[]);
    console.log(`Offline OK: ${bank.topics.length} topics, ${Object.keys(bank.questions).length} MCQs, ${bank.cards.length} cards, ${bank.terms.length} terms, ${bank.cases.length} cases. Review, timed mock, persistence and mobile passed.`);
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
