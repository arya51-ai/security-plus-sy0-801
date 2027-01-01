import bank from '../generated/bank.json'
import lookout from '../generated/lookout.webp'
import desk from '../generated/desk.webp'
import labArt from '../generated/lab.webp'
import summit from '../generated/summit.webp'
import chapter0 from '../generated/chapter0.webp'
import chapter1 from '../generated/chapter1.webp'
import chapter2 from '../generated/chapter2.webp'
import chapter3 from '../generated/chapter3.webp'
import chapter4 from '../generated/chapter4.webp'
import chapter5 from '../generated/chapter5.webp'
import shelf from '../generated/shelf.webp'
import { credit, type Records } from './memory'
import type { ReviewRun } from './review'

export type Note = {file:string; domain:number; title:string; objective?:string; html:string; minutes:number}
export type Question = {id:string; domain:number; set:string; prompt:string; options:string[]; answer:number; why:string; not:string[]}
export type Card = {id:string; front:string; back:string; key:string; also:[string,string]}
export type Pair = {id:string; key:string; prompt:string; cases:[string,string[]][]; why:string}
export type Term = {k:string; name:string; def:string; cue:string}
export type CaseTask = {prompt:string; options:string[]; answer:number; why:string}
export type FieldCase = {title:string; brief:string; topic:string; exhibit:string; handoff:string; sources:string[]; tasks:CaseTask[]}
export type ExamTask = {title:string; topic:string; kind:'order'|'match'; brief:string; prompt:string; targets?:string[]; items:{text:string; answer?:number; why:string}[]}
export type Round = {mode:string; title:string; ids:string[]; i:number; answers:Record<string,number>; flags:Record<string,boolean>; confidence:Record<string,string>; end:number|null; score?:number; date?:number; timeout?:boolean; logged?:Record<string,boolean>; work?:Record<string,number[]>; xp?:number; promoted?:string}
export type StudyState = {
  read: Record<string, boolean>
  history: Record<string, {tries:number; first:boolean; last?:boolean}>
  recall: Records
  decks: Record<string, ReviewRun>
  labs: Record<string, string>
  tasks: Record<string, string>
  rounds: Round[]
  active: Record<string, Round>
  pretest: Record<string, boolean>
  explain: Record<string, string>
  shaky: Record<string, boolean>
  terms: Record<string, {due:number}>
  last?: string
  open?: number
  daily?: {date:string; keys:string[]}
  streak?: {date:string; days:number}
  xp?: number
  mocks?: number[]
}

export const domains = bank.domains as string[]
export const weights = bank.weights as number[]
export const notes = bank.notes as Record<string, Note>
export const topics = bank.topics as string[]
export const primers = bank.primers as string[]
export const questions = bank.questions as Record<string, Question>
export const cards = bank.cards as Card[]
export const pairs = bank.pairs as Pair[]
export const cases = bank.cases as FieldCase[]
export const terms = bank.terms as Term[]
export const examTasks = bank.examTasks as ExamTask[]
export const course = [...primers, ...topics]
export const all = Object.keys(questions)
export const pool = all.filter(k => questions[k].domain > 0)
const lessonFiles = import.meta.glob<string>('../generated/lessons/*.webp', {eager: true, import: 'default'})
/** One drawing per lesson, by lesson id. */
export const lessonArt = Object.fromEntries(Object.entries(lessonFiles).map(([file, url]) => [file.split('/').pop()!.slice(0, -5), url]))
export const art: Record<string, string> = {lookout, desk, lab: labArt, summit, chapter0, chapter1, chapter2, chapter3, chapter4, chapter5, shelf}
export const modes: Record<string, [string, string]> = {
  quick: ['Five-minute mix', '5 questions, one per domain'],
  endless: ['Endless', 'One at a time, picked from your mistakes, weak topics and new ground. Stop whenever.'],
  diagnostic: ['Diagnostic', '10 questions, two per domain. A starting point, not a pass prediction.'],
  weak: ['Weak topics', '10 questions from the topics that need the most work'],
  misses: ['Review mistakes', 'Questions you got wrong last time'],
  shaky: ['Guessed right', 'Questions you got right without being sure'],
  exam: ['Timed mock', '90 items in 90 minutes, weighted like the exam, with three hands-on tasks. Answers appear at the end.'],
}

/** The timed mock mixes exam tasks in with questions. Their ids look like `task:4`. */
export const taskOf = (k: string): ExamTask | undefined => k.startsWith('task:') ? examTasks[+k.slice(5)] : undefined
export const topicOf = (k: string) => taskOf(k)?.topic ?? questions[k]?.id
export const isRight = (k: string, answer: number | undefined) => answer === (taskOf(k)?.items.length ?? questions[k].answer)
export const taskScore = (t: ExamTask, work: number[]) => t.items.filter((item, i) => work[i] === (t.kind === 'order' ? i : item.answer)).length
const taskFilled = (t: ExamTask, work: number[]) => t.items.every((_, i) => (work[i] ?? -1) >= 0)

const key = 'sy0801.study.v1'
const listeners = new Set<() => void>()
export let storageWarning = false
export let state: StudyState = {read:{}, history:{}, recall:{}, decks:{}, labs:{}, tasks:{}, rounds:[], active:{}, pretest:{}, explain:{}, shaky:{}, terms:{}}
export let session: Round | undefined

try { Object.assign(state, JSON.parse(localStorage.getItem(key) || '{}')) } catch { storageWarning = true }
state.pretest ??= {}
state.explain ??= {}
state.shaky ??= {}
state.terms ??= {}
state.recall ??= {}
state.decks ??= {}
for (const [k, term] of Object.entries(state.terms)) state.recall[`term:${k}`] ??= term
state.tasks ??= {}
state.xp ??= Object.values(state.history).filter(h => h.last !== false).length * 10

let version = 0
export const getVersion = () => version
export function subscribe(fn: () => void) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}
function emit() { version++; listeners.forEach(fn => fn()) }
export function save() {
  try { localStorage.setItem(key, JSON.stringify(state)) } catch { storageWarning = true }
  emit()
}
export function refresh() { emit() }

export const today = () => new Date().toDateString()
export const missed = () => all.filter(k => state.history[k]?.last === false)
export const shaky = () => all.filter(k => state.shaky[k])
export const done = (list: string[]) => list.filter(id => state.read[id]).length
export const draws = (id: string) => draw(topicQs(id), 2)
export const nextLesson = () => course.find(id => !state.read[id])
export const topicQs = (id: string) => all.filter(k => questions[k].id === id)
export const domainTopics = (d: number) => d ? topics.filter(id => notes[id].domain === d) : primers
export const lessonHref = (id: string) => !state.read[id] && !state.pretest[id] && topicQs(id).length ? 'pretest/' + id : 'note/' + id
export const count = (n: number, noun: string) => `${n} ${noun}${n === 1 ? '' : 's'}`
export const percent = (n: number, d: number) => d ? Math.round(n / d * 100) + '%' : '—'
/** Latest question answers plus half-weight evidence from delayed recall or an outstanding lapse. */
const checks = [...cards, ...pairs]
export type Level = 'new' | 'weak' | 'close' | 'strong'
export const levelNames: Record<Level, string> = {new: 'Not enough data', weak: 'Weak', close: 'Getting there', strong: 'Strong'}
export function mastery(id: string) {
  let points = 0, weight = 0, tried = 0
  for (const k of topicQs(id)) {
    const h = state.history[k]
    if (!h) continue
    tried++
    weight += 1
    points += h.last === false ? 0 : state.shaky[k] ? 0.5 : 1
  }
  for (const c of checks) {
    const r = c.id === id ? state.recall[c.key] : undefined
    if (!r) continue
    const earned = credit(r)
    if (earned === undefined) continue
    weight += 0.5
    points += earned * 0.5
  }
  const score = weight ? points / weight : 0
  const level: Level = tried < 3 ? 'new' : score < 0.7 ? 'weak' : score < 0.85 ? 'close' : 'strong'
  return {id, tried, score, level}
}
export const levels = () => topics.map(mastery)
export function levelCounts(ids = topics) {
  const counts: Record<Level, number> = {strong: 0, close: 0, weak: 0, new: 0}
  for (const id of ids) counts[mastery(id).level]++
  return counts
}
/** How much of the exam is covered by what you can answer now. Each domain counts for its share of the exam.
    Five questions tried in a topic are needed for its full value. An estimate, not a CompTIA score. */
export function readiness() {
  return Math.round(weights.slice(1).reduce((sum, w, i) => {
    const list = domainTopics(i + 1).map(mastery)
    return sum + w * list.reduce((n, t) => n + t.score * Math.min(1, t.tried / 5), 0) / list.length
  }, 0))
}
export const readyChecks = (): [string, boolean, string][] => {
  const good = (state.mocks || []).filter(n => n >= 80).length
  return [
    ['Read every lesson', done(topics) === topics.length, `${done(topics)} of ${topics.length}`],
    ['Reach 80% readiness', readiness() >= 80, `${readiness()}%`],
    ['Finish every exam task', Object.keys(state.tasks).length >= examTasks.length, `${Object.keys(state.tasks).length} of ${examTasks.length}`],
    ['Score 80% on two timed mocks', good >= 2, `${Math.min(2, good)} of 2`],
  ]
}
/** Experience is effort. It never goes down, unlike the topic ratings, which follow your latest answers. */
export const ranks: [number, string][] = [[0, 'New hire'], [150, 'Help desk'], [400, 'Junior analyst'], [900, 'SOC analyst'], [1600, 'Incident responder'], [2600, 'Threat hunter'], [4000, 'Security engineer'], [6000, 'Security architect'], [8500, 'CISO']]
export const xp = () => (state.xp || 0) + done(course) * 25
export function rank() {
  const now = xp(), i = ranks.findLastIndex(([need]) => now >= need), next = ranks[i + 1]
  return {title: ranks[i][1], now, next: next?.[1], left: next ? next[0] - now : 0, part: next ? (now - ranks[i][0]) / (next[0] - ranks[i][0]) * 100 : 100}
}
/** Topics below Strong, ordered by the exam points they are likely to cost. */
export function weakTopics() {
  const cost = (t: ReturnType<typeof mastery>) => {
    const d = notes[t.id].domain
    return (1 - t.score) * weights[d] / domainTopics(d).length
  }
  return levels().filter(t => t.level === 'weak' || t.level === 'close')
    .sort((a, b) => Number(a.level === 'close') - Number(b.level === 'close') || cost(b) - cost(a)).slice(0, 5)
}
export function shuffle<T>(list: T[]) {
  const result = [...list]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }
  return result
}
function draw(list: string[], n: number) {
  return shuffle(list).sort((a, b) => (state.history[a]?.tries || 0) - (state.history[b]?.tries || 0)).slice(0, n)
}
function sampleDomain(mode: string, d: number, n: number) {
  const candidates = pool.filter(k => questions[k].domain === d)
  const group = (k: string) => questions[k].id
  const scenario = candidates.filter(k => questions[k].set.startsWith('d'))
  const sorted = draw(mode === 'quick' ? candidates : scenario, Infinity)
  const distinct = [...new Set(sorted.map(group))]
  const first = distinct.slice(0, n).map(id => sorted.find(k => group(k) === id)!).filter(Boolean)
  return first.concat(sorted.filter(k => !first.includes(k))).slice(0, n)
}
/** Endless practice picks as it goes: open mistakes and guesses, then weak topics, then new questions from lessons you have read. */
function adaptive(used: string[]) {
  const fresh = (list: string[]) => list.filter(k => !used.includes(k))
  const weak = weakTopics().map(t => t.id)
  const unseen = fresh(pool.filter(k => !state.history[k]))
  const read = unseen.filter(k => state.read[questions[k].id])
  const lists = [fresh([...missed(), ...shaky()]), fresh(pool.filter(k => weak.includes(questions[k].id))), read.length ? read : unseen]
  const roll = Math.random()
  const order = roll < 0.35 ? [0, 1, 2] : roll < 0.6 ? [1, 2, 0] : [2, 1, 0]
  return draw(order.map(i => lists[i]).find(l => l.length) || fresh(pool), 1)[0]
}
export function makeRound(mode: string): Round {
  let title = modes[mode]?.[0] || mode, ids: string[] = []
  if (['quick', 'diagnostic', 'exam'].includes(mode)) {
    const sizes: number[] = mode === 'exam' ? [14, 22, 17, 24, 13] : Array(5).fill(mode === 'quick' ? 1 : 2)
    // Like the real exam, the hands-on tasks come first. Each one takes a place from its own domain.
    const tasks = mode === 'exam' ? shuffle(examTasks.map((_, i) => 'task:' + i)).slice(0, 3) : []
    tasks.forEach(k => sizes[notes[topicOf(k)].domain - 1]--)
    ids = [...tasks, ...shuffle(sizes.flatMap((n, d) => sampleDomain(mode, d + 1, n)))]
  } else if (mode === 'endless') {
    ids = [adaptive([])]
  } else if (mode === 'misses') ids = draw(missed(), 15)
  else if (mode === 'shaky') ids = draw(shaky(), 15)
  else if (mode === 'weak') {
    const idsWeak = weakTopics().map(t => t.id)
    ids = draw(all.filter(k => idsWeak.includes(questions[k].id)), 10)
  } else if (mode.startsWith('domain-')) {
    const d = Number(mode.slice(7)); title = domains[d]
    ids = draw(all.filter(k => questions[k].domain === d), 10)
  } else if (mode.startsWith('set-')) {
    ids = shuffle(all.filter(k => questions[k].set === mode.slice(4)))
    title = notes[questions[ids[0]]?.id]?.title || title
  } else if (Object.hasOwn(notes, mode)) {
    ids = shuffle(topicQs(mode)); title = notes[mode].title
  }
  return {mode, title, ids, i: 0, answers: {}, flags: {}, confidence: {}, work: {}, xp: 0, end: mode === 'exam' ? Date.now() + 5400000 : null}
}
export function startRound(mode: string) {
  if (!Object.hasOwn(state.active, mode) || !state.active[mode].ids.every(topicOf)) {
    session = makeRound(mode)
    if (!session.ids.length) { location.hash = 'practice'; return }
    state.active[mode] = session
    save()
  } else session = state.active[mode]
  session.confidence ??= {}
  expose()
  refresh()
}
export function answerQuestion(index: number) {
  if (!session) return
  if (session.end && Date.now() >= session.end) { finishRound(true); return }
  session.answers[session.ids[session.i]] = index
  save()
}
/** Save the work on an exam task. It counts as answered once every item has a place. */
export function workTask(work: number[]) {
  const k = session?.ids[session.i], t = k ? taskOf(k) : undefined
  if (!session || !k || !t) return
  if (session.end && Date.now() >= session.end) { finishRound(true); return }
  session.work = {...session.work, [k]: work}
  if (taskFilled(t, work)) session.answers[k] = taskScore(t, work)
  else delete session.answers[k]
  save()
}
/** Count an answer once per round. Untimed rounds count it as you go, so leaving early loses nothing. */
function logAnswer(k: string) {
  if (!session || !Object.hasOwn(session.answers, k)) return
  session.logged ??= {}
  if (session.logged[k]) return
  session.logged[k] = true
  const t = taskOf(k), before = rank()
  if (t) {
    state.tasks[k.slice(5)] = `${session.answers[k]}/${t.items.length}`
    earn(session.answers[k] * 5)
  } else record(k, isRight(k, session.answers[k]), session.confidence?.[k] === 'guess')
  const after = rank()
  session.xp = (session.xp || 0) + after.now - before.now
  if (after.title !== before.title) session.promoted = after.title
}
export function earn(points: number) { state.xp = (state.xp || 0) + points }
/** Everything one answer changes: history, guesses, experience, the daily five and the streak. */
export function record(k: string, ok: boolean, guess = false) {
  // Fixing a mistake is worth the most, because that is where the learning is.
  earn(!ok ? 2 : state.history[k]?.last === false ? 15 : guess ? 5 : 10)
  const h = state.history[k] ??= {tries: 0, first: ok}
  h.tries++; h.last = ok
  if (ok && guess) state.shaky[k] = true
  else delete state.shaky[k]
  if (state.daily?.date !== today()) state.daily = {date: today(), keys: []}
  const was = state.daily.keys.length
  state.daily.keys = [...new Set([...state.daily.keys, k])].slice(0, 5)
  if (was < 5 && state.daily.keys.length === 5) {
    const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1)
    state.streak = {date: today(), days: state.streak?.date === yesterday.toDateString() ? state.streak.days + 1 : 1}
  }
}
/** Days in a row with five questions answered. It stays visible until a full day is missed. */
export function streak() {
  const yesterday = new Date(); yesterday.setDate(yesterday.getDate() - 1)
  return state.streak && [today(), yesterday.toDateString()].includes(state.streak.date) ? state.streak.days : 0
}
/** Correct answers in a row, up to the current question. */
export function combo() {
  if (!session) return 0
  let n = 0
  for (let i = session.i; i >= 0; i--) {
    const k = session.ids[i]
    if (!isRight(k, session.answers[k])) break
    n++
  }
  return n
}
export function nextQuestion(kind?: 'sure' | 'guess') {
  if (!session) return
  const k = session.ids[session.i]
  if (kind) session.confidence[k] = kind
  logAnswer(k)
  if (session.mode === 'endless') {
    const next = adaptive(session.ids)
    if (next) session.ids.push(next)
  }
  if (session.i === session.ids.length - 1) finishRound(false)
  else moveQuestion(session.i + 1)
}
export function moveQuestion(i: number) {
  if (!session) return
  session.i = i
  save()
}
export function finishRound(timeout: boolean) {
  if (!session) return
  const {mode, answers, title} = session
  if (mode === 'endless') session.ids = session.ids.filter(k => Object.hasOwn(answers, k))
  const ids = session.ids
  ids.forEach(logAnswer)
  const score = ids.filter(k => isRight(k, answers[k])).length
  if (!ids.length) { delete state.active[mode]; session = undefined; save(); location.replace('#practice'); return }
  if (mode === 'exam') state.mocks = [...(state.mocks || []), Math.round(score / ids.length * 100)]
  state.rounds.unshift({...session, score, date: Date.now(), timeout, title})
  state.rounds.length = Math.min(20, state.rounds.length)
  delete state.active[mode]
  session = undefined
  save()
  location.replace('#score/0')
}
export function expose() {
  const w = window as unknown as Window & {state: StudyState; questions: typeof questions; session?: Round; missed: typeof missed; bank: typeof bank; nextQuestion: typeof nextQuestion}
  w.state = state
  w.questions = questions
  w.session = session
  w.missed = missed
  w.bank = bank
  w.nextQuestion = nextQuestion
}
expose()
