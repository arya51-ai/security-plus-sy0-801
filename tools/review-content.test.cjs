const test = require('node:test');
const assert = require('node:assert/strict');
const {existsSync, readdirSync} = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '../practice-questions');
const cards = require('../practice-questions/recall.json');
const prompts = new Set();

function checkCard([question, answer]) {
  assert.match(question, /\?$/, question);
  assert.ok(question.length >= 18 && question.length <= 215, question);
  assert.ok(answer.length >= 25 && answer.length <= 275, answer);
  assert.doesNotMatch(question + answer, /\b(?:instructor|the video|the lesson|placeholder|TODO)\b/i);
  assert.ok(!prompts.has(question), `Repeated card: ${question}`);
  prompts.add(question);
}

for (let d = 0; d <= 5; d++) {
  test(`Domain ${d}: each concept has two prompts and a comparison`, () => {
    const prefix = d ? `d${d}-` : '';
    const ids = readdirSync(root)
      .filter(p => p.startsWith(prefix || 'start-') && p.endsWith('.md'))
      .map(p => p.slice(prefix.length, -3)).sort();
    const file = path.join(root, 'transfer', `${d}.json`);
    assert.ok(existsSync(file), `Missing comparison and alternate cards for domain ${d}`);
    const extra = require(file);
    assert.deepEqual(Object.keys(extra).sort(), ids);
    for (const id of ids) {
      assert.equal(cards[id]?.length, 3, id);
      const {also, pair} = extra[id];
      assert.equal(also.length, cards[id].length, id);
      [...cards[id], ...also].forEach(checkCard);
      assert.match(pair.prompt, /\?$/, id);
      assert.ok(pair.why.length >= 30 && pair.why.length <= 260, id);
      assert.equal(pair.cases.length, 2, id);
      assert.notEqual(pair.cases[0][0], pair.cases[1][0], id);
      const used = new Set();
      for (const [clue, answers] of pair.cases) {
        assert.ok(clue.length >= 10 && clue.length <= 180, clue);
        assert.ok(answers.length && answers[0].length <= 42, id);
        const words = value => ` ${value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()} `;
        for (const answer of answers) {
          if (answer.length < 2) continue;
          assert.ok(!words(`${pair.prompt} ${clue}`).includes(words(answer)), `${id}: clue supplies "${answer}"`);
        }
        const normalized = answers.map(a => a.toLowerCase().replace(/[^a-z0-9]/g, ''));
        for (const key of normalized) assert.ok(key && !used.has(key), `${id}: ambiguous ${key}`);
        normalized.forEach(a => used.add(a));
      }
    }
  });
}
