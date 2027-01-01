import test from 'node:test'
import assert from 'node:assert/strict'
import { schedule, preview, selectReviews, summarize, matchesAnswer, credit } from '../app/src/study/memory.ts'
const start = Date.UTC(2027, 0, 1, 12), minute = 60_000, day = 1440 * minute
const rate = (old, grade = 3, at = old?.due || start, ms) => schedule(old, grade, at, ms)

test('successful spaced answers extend the interval, misses restart learning, previews match reality', () => {
  const choices = preview(undefined, start)
  assert.deepEqual([1, 2, 3, 4].map(g => rate(undefined, g).due), choices)
  assert.equal(choices[0], start + 3 * minute)
  assert.ok(choices[1] > choices[0] && choices[1] < choices[2])
  assert.equal(choices[2], start + day)
  assert.ok(choices[3] > choices[2])
  const learned = rate(undefined)
  const reviewed = rate(JSON.parse(JSON.stringify(learned)))
  assert.ok(reviewed.due - learned.due > day)
  const forgot = rate(reviewed, 1)
  assert.equal(forgot.due, reviewed.due + 5 * minute)
  assert.ok(forgot.scheduler.lapses > 0)
  assert.ok(rate(forgot).due < rate(reviewed).due)
  assert.equal(credit(learned), undefined, 'one look cannot boost readiness')
  assert.equal(credit(reviewed), 1)
  assert.equal(credit(forgot), 0)
  assert.equal(credit(rate(forgot)), 0, 'a quick retry cannot erase a lapse')
})

test('old due dates survive the upgrade without inventing a recall history', () => {
  const old = {stage: 3, due: start + day}
  assert.equal(credit(old), 1)
  assert.equal(credit({stage: 0, due: start}), 0)
  assert.equal(rate(old, 4, start).due, old.due)
  assert.equal(summarize([old]).compared, 0)
  const afterPreview = rate(rate(old, 4, start))
  assert.equal(summarize([afterPreview]).compared, 0, 'Exposure alone is not a recorded first attempt')
  const next = rate(old)
  assert.ok(next.due > old.due)
  assert.equal(credit(next), 1, 'An upgrade must not drop earned credit after a successful review')
  assert.equal(credit(rate({stage: 0, due: start})), 0, 'A lapse still needs a delayed success')
  assert.equal(summarize([next]).compared, 0)
})

test('early practice never advances the schedule or creates proof of long-term recall', () => {
  const first = rate(undefined, 4, start, 4500)
  const previewed = rate(first, 3, first.due - minute, 1000)
  assert.equal(previewed.due, first.due)
  assert.equal(previewed.scheduler.reps, first.scheduler.reps)
  assert.equal(summarize([previewed]).compared, 0)
  const justSeen = rate(previewed)
  assert.equal(summarize([justSeen]).compared, 0)
  const earlyMiss = rate(first, 1, start + 2 * minute)
  assert.ok(earlyMiss.due < first.due)
  assert.equal(credit(earlyMiss), 0)
  const lastMinute = first.due - minute
  const nearlyDue = rate(first, 1, lastMinute)
  assert.equal(nearlyDue.due, first.due, 'An early miss should not postpone an imminent review')
  assert.equal(nearlyDue.scheduler.due, nearlyDue.due)
  assert.equal(preview(first, lastMinute)[0], nearlyDue.due)
})

test('compare the same cards after a full day, never retries, never all first attempts', () => {
  const missed = rate(undefined, 1)
  const retry = rate(missed)
  const recovered = rate(retry, 3, retry.due + day)
  const lost = rate(rate(undefined), 1)
  const retained = rate(rate(undefined))
  const s = summarize([rate(undefined), retry, recovered, lost, retained])
  assert.equal(s.compared, 3)
  assert.equal(s.first, 2)
  assert.equal(s.now, 2)
  assert.equal(s.gained, 1)
  assert.equal(s.lost, 1)
  assert.equal(summarize([rate(lost)]).now, 0)
  assert.equal(summarize([rate(rate(lost))]).now, 1)
})

test('speed compares paired correct attempts only, omitting misses, interruptions and outliers', () => {
  const run = (first, later, g = 3) => rate(rate(undefined, 3, start, first), g, start + day, later)
  const s = summarize([run(5000, 3000), run(6000, 4000), run(10000, 2000),
    run(3000, 1200, 1), run(4000, undefined), run(2000, 200000), run(6000, 20)])
  assert.equal(s.timed, 3)
  assert.equal(s.firstMs, 6000)
  assert.equal(s.nowMs, 3000)
  assert.equal(summarize([run(5000, 3000), run(6000, 4000)]).nowMs, 3500)
  assert.equal(summarize([]).nowMs, undefined)
})

test('a missed first try can still get a speed comparison after two correct delayed checks', () => {
  const missed = rate(undefined, 1)
  const retry = rate(missed, 3, missed.due, 500)
  const firstCorrect = rate(retry, 3, retry.due, 15000)
  assert.equal(summarize([firstCorrect]).timed, 0, 'A quick retry is not a fair speed baseline')
  let later = rate(firstCorrect, 3, firstCorrect.due, 9000)
  for (let n = 0; n < 36; n++) later = rate(later, 3, later.due, 8000)
  const stats = summarize([later])
  assert.equal(stats.first, 0)
  assert.equal(stats.gained, 1)
  assert.equal(stats.timed, 1)
  assert.equal(stats.firstMs, 15000)
  assert.equal(stats.nowMs, 8000)
  assert.equal(summarize([rate(later, 1)]).timed, 0, 'The latest check must still be correct')
})

test('the rolling log stays small without losing the baseline or recent evidence', () => {
  let item = rate(undefined, 1)
  for (let n = 0; n < 100; n++) item = rate(JSON.parse(JSON.stringify(item)))
  assert.ok(item.log.length <= 32)
  assert.equal(summarize([item]).gained, 1)
})

test('due and struggling cards come first, topics are interleaved, early reviews are opt-in', () => {
  const items = ['a', 'a', 'b', 'b', 'c', 'd', 'e'].map((id, i) => ({id, key: String(i)}))
  const records = {0: {due: start - 2}, 1: {due: start - 1}, 2: {due: start}, 3: {due: start + 1}}
  const pick = options => selectReviews(items, records, start, {limit: 10, ...options}).map(x => x.key)
  assert.deepEqual(pick({dueOnly: true}), ['0', '2', '1'])
  assert.deepEqual(pick({limit: 4, priority: x => x.id === 'd' ? 1 : 0}), ['0', '2', '1', '5'])
  assert.equal(pick({}).length, 6)
  assert.ok(!pick({}).includes('3'))
  assert.ok(pick({early: true}).includes('3'))
})

test('short answers accept equivalent spellings and aliases, not lists or fragments', () => {
  assert.ok(matchesAnswer('  R.P.O. ', ['RPO', 'Recovery point objective']))
  assert.ok(matchesAnswer('recovery-point objective', ['RPO', 'Recovery point objective']))
  assert.ok(matchesAnswer('cicd', ['CI/CD']))
  assert.ok(!matchesAnswer('RTO or RPO', ['RPO']))
  assert.ok(!matchesAnswer('I do not think RTO', ['RTO']))
  assert.ok(!matchesAnswer(' ', ['TLS']))
})
