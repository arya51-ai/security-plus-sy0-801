import { createEmptyCard, fsrs, type CardInput, type Grade } from 'ts-fsrs'

export type { Grade }
export const day = 86_400_000
const scheduler = fsrs({
  request_retention: 0.94, maximum_interval: 90, enable_fuzz: false,
  learning_steps: ['3m'], relearning_steps: ['5m'],
})

export type Trial = { at: number; grade: Grade; delayed: boolean; ms?: number }
// v1 stored just {stage, due} for cards and {due} for acronyms.
export type Memory = {
  due: number
  stage?: number
  scheduler?: CardInput
  seen?: number
  firstTimed?: {at: number; ms: number}
  log?: Trial[]
}
export type Records = Record<string, Memory>

function next(old: Memory | undefined, grade: Grade, at: number) {
  const card = scheduler.next(old?.scheduler ?? createEmptyCard(at), at, grade).card
  // A last-minute lapse shouldn't move an imminent review into the future.
  return old && old.due > at && +card.due > old.due ? {...card, due: new Date(old.due)} : card
}

export function preview(old: Memory | undefined, at: number) {
  return ([1, 2, 3, 4] as const).map(grade => {
    if (old && old.due > at && grade !== 1) return old.due
    return +next(old, grade, at).due
  })
}

/** A preview may expose an idea, but a successful one must not push its test back. */
export function schedule(old: Memory | undefined, grade: Grade, at: number, ms?: number): Memory {
  const early = old && old.due > at
  if (old && early && grade !== 1) return {...old, seen: at}
  const card = next(old, grade, at)
  const prior = old?.log ?? []
  const lastSeen = old?.seen ?? prior.at(-1)?.at
  const delayed = !early && prior.length > 0 && lastSeen !== undefined && at - lastSeen >= day
  const trial: Trial = {at, grade, delayed}
  if (ms !== undefined && grade !== 1 && ms >= 250 && ms <= 120_000) trial.ms = Math.round(ms)
  // A learner who missed the first try can establish a speed baseline later.
  // A quick correction straight after seeing the answer is never that baseline.
  const firstTimed = old?.firstTimed ?? (trial.ms && (!prior.length || delayed) ? {at, ms: trial.ms} : undefined)
  // Keep the real first attempt for comparisons, even after months of practice.
  const log = prior.length >= 32 ? [prior[0], ...prior.slice(-30), trial] : [...prior, trial]
  return {
    due: +card.due, seen: at, log, firstTimed, stage: old?.stage,
    scheduler: {...card, due: +card.due, last_review: at},
  }
}

/** A lapse matters now. A win needs a delay before it contributes to readiness. */
export function credit(record: Memory) {
  const evidence = record.log?.findLast(t => t.delayed || t.grade === 1)
  if (evidence) return evidence.grade === 1 ? 0 : 1
  return record.stage === undefined ? undefined : Number(record.stage > 0)
}

type Item = {key: string; id: string}
type Selection<T> = {limit: number; dueOnly?: boolean; early?: boolean; priority?: (item: T) => number}

/** Shuffle ties before calling. Always exhaust due work before introducing new items. */
export function selectReviews<T extends Item>(items: T[], records: Records, now: number, options: Selection<T>) {
  const groups: T[][] = [[], [], []]
  for (const item of items) {
    const record = records[item.key]
    if (record?.due <= now) groups[0].push(item)
    else if (!options.dueOnly && !record) groups[1].push(item)
    else if (!options.dueOnly && options.early) groups[2].push(item)
  }
  const byDate = (a: T, b: T) => records[a.key].due - records[b.key].due
  groups[0].sort(byDate)
  const priority = options.priority
  if (priority) groups[1].sort((a, b) => priority(b) - priority(a))
  groups[2].sort(byDate)
  const picked: T[] = []
  for (const list of groups) {
    while (list.length && picked.length < options.limit) {
      const i = list.findIndex(item => item.id !== picked.at(-1)?.id)
      picked.push(list.splice(Math.max(i, 0), 1)[0])
    }
  }
  return picked
}

export function matchesAnswer(text: string, answers: string[]) {
  const clean = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '')
  const actual = clean(text)
  return !!actual && answers.some(answer => clean(answer) === actual)
}

function median(values: number[]) {
  if (!values.length) return undefined
  values.sort((a, b) => a - b)
  const i = Math.floor(values.length / 2)
  return values.length % 2 ? values[i] : (values[i - 1] + values[i]) / 2
}

/** Match each item with itself. Don't compare an easy new deck to a difficult old one. */
export function summarize(records: Memory[]) {
  let compared = 0, first = 0, now = 0, gained = 0, lost = 0
  const before: number[] = [], after: number[] = []
  for (const {log, firstTimed} of records) {
    const baseline = log?.[0], latest = log?.findLast(t => t.delayed)
    if (!baseline || !latest) continue
    compared++
    if (baseline.grade !== 1) first++
    if (latest.grade !== 1) now++
    if (baseline.grade === 1 && latest.grade !== 1) gained++
    if (baseline.grade !== 1 && latest.grade === 1) lost++
    if (firstTimed && latest.ms && firstTimed.at < latest.at) {
      before.push(firstTimed.ms)
      after.push(latest.ms)
    }
  }
  return {compared, first, now, gained, lost, timed: before.length, firstMs: median(before), nowMs: median(after)}
}
