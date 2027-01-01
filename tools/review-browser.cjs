// Exercise the real packed file with a private browser profile and a controllable study clock.
const {chromium} = require('playwright');
const assert = require('node:assert/strict');
const {pathToFileURL} = require('node:url');
const path = require('node:path');
const file = pathToFileURL(path.resolve(__dirname, '../canvas.html')).href;
const day = 86_400_000;

(async () => {
  const browser = await chromium.launch(process.env.CHROME ? {executablePath: process.env.CHROME} : {});
  try {
    const page = await browser.newPage({offline:true, reducedMotion:'reduce', viewport:{width:1280, height:840}});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('request', r => { if (/^https?:/.test(r.url())) errors.push(r.url()); });
    page.setDefaultTimeout(5000);
    await page.addInitScript(() => {
      const start = Date.UTC(2027, 0, 1, 12);
      Date.now = () => start + Number(sessionStorage.getItem('offset') || 0);
      const now = performance.now.bind(performance);
      window.readingTime = 0;
      performance.now = () => now() + window.readingTime;
    });
    const jump = offset => page.evaluate(ms => sessionStorage.setItem('offset', ms), offset);
    const spend = ms => page.evaluate(duration => { window.readingTime += duration; }, ms);
    const go = async route => {
      await page.goto(`${file}#${route}`);
      await page.waitForSelector(`main[data-route="${route}"]`);
    };
    const key = () => page.getAttribute('[data-recall-key]', 'data-recall-key');
    const stats = id => page.evaluate(k => window.state.recall[k], id);
    const fits = async () => assert.ok(await page.evaluate(() =>
      document.documentElement.scrollWidth <= innerWidth), `Overflow on ${page.url()}`);
    const snap = async name => {
      if (process.env.STUDY_SHOTS) await page.screenshot({path:`/tmp/study-${name}.png`});
    };

    await go('practice');
    assert.ok(await page.locator('a[href="#memory"]').count(), 'Practice needs a visible memory entry');
    await page.locator('a[href="#memory"]').first().click();
    await page.waitForSelector('#memory');
    assert.equal(await page.locator('[data-compared]').getAttribute('data-compared'), '0');
    await snap('empty');
    await go('cards/due');
    await page.waitForSelector('[data-no-reviews]');
    await go('cards/cia-triad');
    const first = await key();
    assert.match(first, /^cia-triad:[0-2]$/);
    const oldPrompt = await page.innerText('.prompt');
    await page.fill('#attempt', 'My own explanation');
    await page.reload();
    assert.equal(await key(), first);
    assert.equal(await page.inputValue('#attempt'), 'My own explanation');
    await page.click('[data-flip]');
    await snap('compare');
    await page.keyboard.press('3');
    const good = await stats(first);
    assert.equal(good.scheduler.reps, 1);
    const second = await key();
    assert.notEqual(second, first);
    await page.click('[data-blank]');
    assert.equal(await page.locator('[data-known]').count(), 0, 'Blank cannot become a success');
    await page.reload();
    assert.equal(await key(), second);
    await page.click('[data-continue]');
    assert.equal((await stats(second)).log.length, 1, 'Reloading feedback cannot add a second trial');
    assert.equal((await stats(second)).log[0].grade, 1);
    // Advance before rating the third card so it cannot tie the first card's due time.
    await jump(60_000);
    await page.fill('#attempt','Another response');
    await page.click('[data-flip]');
    await page.click('[data-known]');
    await page.waitForSelector('[data-recap]');
    assert.match(await page.innerText('[data-recap]'), /2 of 3/);

    await go('cards/due');
    await page.waitForSelector('[data-no-reviews]');
    await jump(3 * 60_000);
    await page.evaluate(() => window.dispatchEvent(new Event('focus')));
    assert.equal(await page.locator('[data-review-now]').count(), 1, 'An open queue needs to notice a newly due retry');
    await page.click('[data-review-now]');
    assert.equal(await key(), second, 'Only the missed card should be due');
    await page.fill('#attempt','Now I can explain it');
    await page.click('[data-flip]');
    await page.click('[data-known]');
    await go('memory');
    assert.equal(await page.getAttribute('[data-compared]', 'data-compared'), '0', 'Retries on day one cannot boost retention');
    await jump(day);
    await go('cards/due');
    assert.equal(await key(), first);
    assert.notEqual(await page.innerText('.prompt'), oldPrompt, 'Test the same idea in a different setting');
    await page.fill('#attempt','Same idea, different situation');
    await page.click('[data-flip]');
    await page.click('[data-known]');
    assert.ok((await stats(first)).due > good.due + day);

    await go('note/resilience-and-recovery');
    await page.locator('article a[href="#cards/pair-resilience-and-recovery"]').first().click();
    await page.waitForSelector('[data-case="0"]');
    const pairKey = await key();
    const caseAnswers = () => page.evaluate(() => {
      const pair = window.bank.pairs.find(p => p.key === document.querySelector('[data-recall-key]').dataset.recallKey);
      return [...document.querySelectorAll('[data-case]')].map(input =>
        pair.cases.find(([text]) => input.labels[0].textContent.includes(text))[1][0]);
    });
    const answers = await caseAnswers();
    assert.equal(await page.locator('.good').count(), 0);
    await page.fill('[data-case="0"]', answers[0].toLowerCase());
    await page.fill('[data-case="1"]', 'not the answer');
    await page.click('[data-flip]');
    assert.equal((await stats(pairKey)).log[0].grade, 1, 'One match is not full understanding');
    assert.match(await page.innerText('[data-verdict]'), /1 of 2/);
    await snap('contrast');
    await page.click('[data-continue]');

    await go('cards/speed');
    const firstSpeed = await key();
    const answer = async () => (await key()).split(':')[1];
    await page.fill('[data-short]', (await answer()).toLowerCase());
    await page.keyboard.press('Enter');
    await page.waitForSelector('[data-continue]');
    assert.equal((await stats(firstSpeed)).log[0].grade, 3);
    await page.click('[data-continue]');
    const interrupted = await key();
    await page.reload();
    await page.fill('[data-short]', await answer());
    await page.click('[data-flip]');
    assert.equal((await stats(interrupted)).log[0].ms, undefined, 'Reloads must not create speed records');
    await page.click('[data-continue]');
    await page.fill('[data-short]', 'wrong');
    await page.click('[data-flip]');
    assert.equal((await stats(await key())).log[0].grade, 1);
    await page.click('[data-continue]');
    await go('glossary/drill');
    const term = await key();
    await page.click('[data-reveal]');
    await page.click('[data-got]');
    assert.ok((await stats(term)).due > 0);
    await go('memory');
    await page.reload();
    assert.equal(await page.getAttribute('[data-compared]', 'data-compared'), '1');
    await snap('progress');
    for (const [width, height] of [[375,812], [812,375], [768,1024], [320,740]]) {
      await page.setViewportSize({width,height});
      for (const route of ['practice','memory','cards/pairs','cards/speed','cards/0','cards/due']) {
        await go(route);
        await fits();
      }
    }
    await page.setViewportSize({width:375, height:812});
    await go('cards/pairs');
    await snap('phone');
    await page.click('.theme');
    await go('memory');
    await snap('light');

    await page.evaluate(() => localStorage.setItem('sy0801.study.v1', JSON.stringify({
      read:{cloud:true}, history:{}, recall:{'cloud:0':{stage:2,due:Date.now()-1}},
      terms:{AAA:{due:Date.now()+3600000}}, labs:{}, rounds:[], active:{}, xp:123
    })));
    // A hash change isn't an app restart. Boot from the old data before navigating.
    await page.reload();
    await go('cards/due');
    assert.equal(await key(), 'cloud:0');
    assert.equal(await page.evaluate(() => state.read.cloud && state.xp), 123);
    assert.ok(await stats('term:AAA'));
    await page.click('[data-blank]');
    assert.equal((await stats('cloud:0')).log[0].grade, 1);

    // Simulate two full study days in this disposable profile. Use the same
    // items in a different order and check the numbers the learner sees.
    await go('memory');
    await page.evaluate(() => localStorage.removeItem('sy0801.study.v1'));
    await page.reload();
    await page.setViewportSize({width:1280, height:1050});
    await page.click('.theme');
    const practicePair = async (id, ms, miss = false) => {
      await go(`cards/pair-${id}`);
      await page.waitForSelector('[data-case="0"]');
      const [a, b] = await caseAnswers();
      await spend(ms);
      await page.fill('[data-case="0"]', a);
      await page.keyboard.press('Enter');
      await page.keyboard.type(miss ? 'unsure' : b);
      await page.keyboard.press('Enter');
      await page.waitForSelector('[data-continue]');
      assert.equal((await stats(await key())).log.at(-1).grade, miss ? 1 : 3);
      await page.click('[data-continue]');
      return [a, b];
    };
    const sprints = async retest => {
      await go('cards/speed');
      const seen = [];
      for (let i = 0; i < 8; i++) {
        const k = await key();
        seen.push(k);
        const correct = retest ? i !== 7 : i >= 3;
        await spend(retest ? 3500 : 6500);
        await page.fill('[data-short]', correct ? await answer() : 'unsure');
        await page.keyboard.press('Enter');
        await page.waitForSelector('[data-continue]');
        const last = (await stats(k)).log.at(-1);
        assert.equal(last.delayed, retest);
        assert.equal(last.grade, correct ? 3 : 1);
        await page.click('[data-continue]');
      }
      return seen.sort();
    };
    const initial = await sprints(false);
    const original = await practicePair('resilience-and-recovery', 17500);
    const pairTime = (await stats(pairKey)).log[0].ms;
    assert.ok(pairTime >= 17500, 'Time both correct cases as one response');
    await practicePair('cia-triad', 8000, true);
    await jump(2 * day);
    assert.deepEqual(await sprints(true), initial);
    assert.deepEqual(await practicePair('resilience-and-recovery', 10000), original.reverse());
    await practicePair('cia-triad', 6000);
    await go('memory');
    const aggregate = await page.innerText('[data-compared="10"]');
    assert.match(aggregate, /60%/);
    assert.match(aggregate, /90%/);
    const speed = await page.innerText('[data-timed="4"]');
    const cases = await page.innerText('[data-timed-pairs="1"]');
    assert.match(cases, new RegExp((pairTime / 1000).toFixed(1) + ' s'));
    assert.ok(cases.includes('What changed?') && speed.includes('Acronym sprint'));
    await snap('retest');
    await page.setViewportSize({width:320, height:740});
    await fits();
    assert.ok(await page.evaluate(() => document.querySelector('[data-compared]').getBoundingClientRect().top <
      document.querySelector('.recall-map').getBoundingClientRect().top), 'Progress must precede the growing topic list on phones');
    const before = await stats(pairKey);
    const xp = await page.evaluate(() => state.xp);
    await go('cards/pair-resilience-and-recovery');
    await page.getByText('Practice early', {exact:true}).click();
    const [a, b] = await caseAnswers();
    await page.fill('[data-case="0"]', a);
    await page.fill('[data-case="1"]', b);
    await page.click('[data-flip]');
    const after = await stats(pairKey);
    assert.equal(after.due, before.due);
    assert.deepEqual(after.log, before.log);
    assert.equal(await page.evaluate(() => state.xp), xp);
    assert.deepEqual(errors, []);
    console.log('Offline recall passed: matched 24h checks, retries, early practice, alternate prompts, typed pairs, both speed measures, old saves, reloads and small screens.');
  } finally {
    await browser.close();
  }
})().catch(e => {console.error(e);process.exitCode=1});
