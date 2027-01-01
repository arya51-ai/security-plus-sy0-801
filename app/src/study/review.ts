import { day, matchesAnswer, schedule, selectReviews, type Grade, type Memory } from './memory'
import {
  cards, domains, earn, missed, notes, pairs, questions, refresh, save, shaky, shuffle, state, terms, weakTopics,
  type Card, type Pair, type Term,
} from './model'

export type ReviewItem = (Card & {kind:'card'}) | (Pair & {kind:'pair'}) |
  (Term & {kind:'speed' | 'term'; key:string; id:string})
type Mark = {key:string; grade:Grade; delayed:boolean; due:number; xp:number; ms?:number}
export type ReviewRun = {
  mode: string
  queue: {key:string; flip:boolean}[]
  marks: Mark[]
  inputs: string[]
  reveal?: {at:number; blank:boolean; mark?:Mark}
  interrupted?: boolean
  early: boolean
}

export const items: ReviewItem[] = [
  ...cards.map(c => ({...c, kind:'card' as const})),
  ...pairs.map(c => ({...c, kind:'pair' as const})),
  ...terms.flatMap(t => (['term', 'speed'] as const).map(kind => ({...t, kind, key:`${kind}:${t.k}`, id:`term:${t.k}`}))),
]
export const byKey = new Map(items.map(item => [item.key, item]))
export let deck: ReviewRun | undefined

export const deckNames: Record<string, string> = {
  due: 'Due now', all: 'Flashcards', pairs: 'What changed?', speed: 'Acronym sprint', term: 'Explain an acronym',
}
export function deckName(mode: string) {
  return deckNames[mode] || domains[Number(mode)] || notes[mode.replace(/^pair-/, '')]?.title || 'Recall practice'
}
export const deckHref = (mode: string) => mode === 'term' ? '#glossary/drill' : `#cards/${mode}`
export const seconds = (ms: number) => `${(ms / 1000).toFixed(1)} s`
export function interval(due: number, now = Date.now()) {
  const gap = due - now
  if (gap <= 0) return 'now'
  if (gap < 3_600_000) return `${Math.ceil(gap / 60_000)} min`
  if (gap < day) return `${Math.ceil(gap / 3_600_000)} hr`
  const days = Math.round(gap / day)
  return days === 1 ? '1 day' : `${days} days`
}

export function scope(mode: string) {
  if (mode === 'due') return items
  if (mode === 'speed' || mode === 'term') return items.filter(c => c.kind === mode)
  if (mode === 'pairs') return items.filter(c => c.kind === 'pair')
  if (mode.startsWith('pair-')) return items.filter(c => c.kind === 'pair' && c.id === mode.slice(5))
  return items.filter(c => c.kind === 'card' &&
    (mode === 'all' || String(notes[c.id].domain) === mode || c.id === mode))
}
export function records(list = items): Memory[] {
  return list.map(c => state.recall[c.key]).filter(Boolean)
}
export function due(list = items, at = Date.now()) {
  return list.filter(c => state.recall[c.key]?.due <= at)
}
export function nextDue(list = items, at = Date.now()) {
  return records(list).reduce((soonest, r) => r.due > at ? Math.min(soonest, r.due) : soonest, Infinity)
}

/** A missed question brings the underlying idea forward in both flashcards and comparisons. */
function priorities() {
  const struggling = new Set([...missed(), ...shaky()].map(k => questions[k].id))
  const weak = new Set(weakTopics().map(t => t.id))
  return (item: ReviewItem) => {
    if (item.kind === 'speed' || item.kind === 'term') {
      const other = state.recall[`${item.kind === 'term' ? 'speed' : 'term'}:${item.k}`]
      if (other?.seen && Date.now() - other.seen < 3_600_000) return -1
      return other?.log?.at(-1)?.grade === 1 ? 1 : 0
    }
    if (struggling.has(item.id)) return 4
    if (weak.has(item.id)) return 3
    if (state.read[item.id] || state.last === item.id) return 2
    return notes[item.id].domain === 0 ? 1 : 0
  }
}

export function openDeck(mode: string, early = false) {
  const list = scope(mode)
  if (!list.length) { location.replace('#memory'); return }
  const active = state.decks[mode]
  if (!early && active?.queue?.length && active.queue.every(q => byKey.has(q.key))) {
    deck = active
    deck.interrupted = true
    refresh()
    return
  }
  const limit = mode === 'pairs' ? 5 : mode === 'speed' || mode === 'term' ? 8 : 10
  const selected = selectReviews(list.length <= 3 ? list : shuffle(list), state.recall, Date.now(), {
    limit, early, dueOnly: mode === 'due', priority: priorities(),
  })
  const queue = selected.map(({key}) => {
    const prior = state.recall[key]
    return {key, flip: ((prior?.scheduler?.reps ?? prior?.stage ?? 0) % 2) === 1}
  })
  deck = {mode, queue, marks: [], inputs: [], early}
  if (queue.length) state.decks[mode] = deck
  save()
}

export function changeInput(i: number, text: string) {
  if (!deck || deck.reveal) return
  deck.inputs[i] = text
  save()
}

export function checkCases(item: Pair, run: ReviewRun) {
  const cases = run.queue[0].flip ? [...item.cases].reverse() : item.cases
  return cases.map(([clue, answers], i) => ({
    clue, answer: answers[0], expansion: terms.find(term => term.k === answers[0])?.name,
    ok: matchesAnswer(run.inputs[i] || '', answers),
  }))
}

function logReview(run: ReviewRun, item: ReviewItem, grade: Grade, at: number, ms?: number): Mark {
  const {key} = item
  const old = state.recall[key]
  const early = old && old.due > at
  const next = schedule(old, grade, at, ms)
  state.recall[key] = next
  if (item.kind === 'speed' || item.kind === 'term') {
    // A definition seen in the opposite direction also counts as a recent exposure.
    const other = state.recall[`${item.kind === 'speed' ? 'term' : 'speed'}:${item.k}`]
    if (other) other.seen = at
  }
  const xp = early ? 0 : grade === 1 ? 1 : 5
  earn(xp)
  // A topic deck and the due queue can overlap. Never leave a stale copy in another run.
  for (const other of Object.values(state.decks)) {
    if (other === run || !other.queue.some(q => q.key === key)) continue
    if (other.queue[0].key === key) {
      if (other.reveal?.mark) continue
      other.inputs = []
      delete other.reveal
    }
    other.queue = other.queue.filter(q => q.key !== key)
    if (!other.queue.length) delete state.decks[other.mode]
  }
  const trial = early ? undefined : next.log?.at(-1)
  return {key, grade, delayed: !!trial?.delayed, ms: trial?.ms, due:next.due, xp}
}

/** Blank and objectively checked answers commit before feedback, even if the page closes. */
export function reveal(blank = false, elapsed?: number) {
  if (!deck?.queue.length || deck.reveal) return
  const item = byKey.get(deck.queue[0].key)!
  const at = Date.now()
  deck.reveal = {at, blank}
  if (blank || item.kind === 'speed' || item.kind === 'pair') {
    const ok = !blank && (item.kind === 'pair' ? checkCases(item, deck).every(c => c.ok) :
      item.kind === 'speed' && matchesAnswer(deck.inputs[0] || '', [item.k]))
    const ms = ok && !deck.interrupted ? elapsed : undefined
    deck.reveal.mark = logReview(deck, item, ok ? 3 : 1, at, ms)
  }
  save()
}

export function advance(grade?: Grade) {
  if (!deck?.reveal || !deck.queue.length) return
  const {at, mark} = deck.reveal
  if (!mark && !grade) return
  deck.marks.push(mark ?? logReview(deck, byKey.get(deck.queue[0].key)!, grade!, at))
  deck.queue.shift()
  deck.inputs = []
  delete deck.reveal
  delete deck.interrupted
  if (!deck.queue.length) delete state.decks[deck.mode]
  save()
}
