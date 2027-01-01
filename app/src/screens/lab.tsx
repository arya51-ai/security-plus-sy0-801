import { useState, type FormEvent } from 'react'
import { ArrowRight, Check, ChevronRight, X } from 'lucide-react'
import { Back, Hero, Primary, Secondary } from '@/ui'
import { cases, count, earn, examTasks, notes, save, state, taskScore, type ExamTask } from '@/study/model'

export function LabPage() {
  const next = examTasks.findIndex((_, i) => !state.tasks[i])
  return <>
    <Hero image="lab" kicker="Lab" title="Learn it by doing it.">
      <p>The real exam includes performance-based questions. These tasks train the same moves: put steps in order, match items and read evidence.</p>
      <div className="actions"><Primary href={`#task/${Math.max(0, next)}`}>{next > 0 ? 'Next exam task' : 'Start the first task'}<ArrowRight aria-hidden /></Primary></div>
    </Hero>
    <div className="head"><h2>Exam tasks</h2><small>{Object.keys(state.tasks).length} of {examTasks.length} done</small></div>
    <div className="tiles">{examTasks.map((t, i) => <a key={t.title} className="tile" href={`#task/${i}`}><small>{t.kind === 'order' ? 'Put in order' : 'Match'} · {notes[t.topic].objective}</small><strong>{t.title}</strong><small>{state.tasks[i] ? `Last score ${state.tasks[i]}` : count(t.items.length, 'item')}</small></a>)}</div>
    <div className="head"><h2>Field cases</h2><small>{Object.keys(state.labs).length} of {cases.length} done</small></div>
    <div className="tiles">{cases.map((c, i) => <a key={c.title} className="tile" href={`#lab/${i}`}><small>{notes[c.topic].title}</small><strong>{c.title}</strong><small>{state.labs[i] ? `Last score ${state.labs[i]}` : `${c.tasks.length} decisions`}</small></a>)}</div>
  </>
}

/** Order the steps, or match each item to a target. `work[i]` is the item in place i, or the target for item i.
    The shuffle is fixed per seed, so going back to a task in the mock keeps its layout. */
export function TaskBoard({t, work, seed, graded, onWork}: {t: ExamTask; work: number[]; seed: number; graded?: boolean; onWork: (work: number[]) => void}) {
  const at = (i: number) => (i * 4 + seed) % 11
  const rows = t.items.map((_, i) => i).sort((a, b) => at(a) - at(b))
  if (t.kind === 'order') return <ol className="options">{(graded ? t.items.map((_, i) => i) : rows).map(i => {
    const place = work.indexOf(i)
    return graded
      ? <li key={i} className="choice right" data-step={i}><b>{i + 1}</b><span><strong>{t.items[i].text}</strong><small>{t.items[i].why}</small>{place === i ? null : <small className="miss">{place < 0 ? 'You left this out.' : `You put this ${place + 1}${['st', 'nd', 'rd'][place] || 'th'}.`}</small>}</span></li>
      : <li key={i}><button className={`choice ${place >= 0 ? 'selected' : ''}`} data-step={i} aria-pressed={place >= 0} onClick={() => onWork(place >= 0 ? work.filter(x => x !== i) : [...work, i])}><b>{place >= 0 ? place + 1 : ''}</b><span>{t.items[i].text}</span></button></li>
  })}</ol>
  return <div className="matches">{rows.map(i => <fieldset key={i} data-item={i}><legend>{t.items[i].text}</legend>
    <div>{t.targets!.map((target, j) => {
      const on = work[i] === j, answer = graded && t.items[i].answer === j
      return <button key={j} type="button" data-target={j} aria-pressed={on} disabled={graded} className={`chip ${answer ? 'right' : graded && on ? 'wrong' : on ? 'selected' : ''}`} onClick={() => onWork(t.items.map((_, x) => x === i ? j : work[x] ?? -1))}>{answer ? <Check aria-label="Correct" /> : graded && on ? <X aria-label="Your answer" /> : null}{target}</button>
    })}</div>
    {graded ? <p className="good">{t.items[i].why}</p> : null}</fieldset>)}</div>
}

export function TaskPage({index}: {index: number}) {
  const t = examTasks[index]
  const [attempt, setAttempt] = useState(0)
  const [work, setWork] = useState<number[]>([])
  const [graded, setGraded] = useState(false)
  const ordering = t.kind === 'order'
  const filled = work.filter(x => x >= 0).length
  const score = taskScore(t, work)
  const grade = () => { state.tasks[index] = `${score}/${t.items.length}`; earn(score * 5); save(); setGraded(true); scrollTo(0, 0) }
  const retry = () => { setWork([]); setGraded(false); setAttempt(attempt + 1); scrollTo(0, 0) }
  const next = index + 1 < examTasks.length ? index + 1 : undefined
  return <section className="focus" data-task={t.kind}>
    <div className="bar"><Back to="lab" text="Lab" /><small>{graded ? `${score} of ${t.items.length} right` : `${filled} of ${t.items.length} placed`}</small></div>
    <p className="kicker">Exam task · Objective {notes[t.topic].objective}</p>
    <h1>{t.title}</h1>
    <p>{t.brief}</p>
    <p><strong>{graded ? score === t.items.length ? 'All correct.' : ordering ? 'This is the correct order.' : 'Here are the correct matches.' : t.prompt}</strong>{!graded && ordering ? ' Tap the steps from first to last. Tap again to undo.' : ''}</p>
    <TaskBoard t={t} work={work} seed={2 + attempt * 3} graded={graded} onWork={setWork} />
    <div className="dock">{graded
      ? <><Secondary data-retry="" onClick={retry}>Try again</Secondary>{next !== undefined ? <Primary href={`#task/${next}`}>Next task<ArrowRight aria-hidden /></Primary> : <Primary href="#lab">All tasks</Primary>}</>
      : <><Secondary href={`#note/${t.topic}`}>Read the lesson</Secondary><Primary data-check="" disabled={filled < t.items.length} onClick={grade}>Check</Primary></>}</div>
  </section>
}

export function CasePage({index}: {index: number}) {
  const c = cases[index]
  const [picks, setPicks] = useState<Record<number, number>>({})
  const [graded, setGraded] = useState(false)
  const score = c.tasks.filter((t, i) => picks[i] === t.answer).length
  function grade(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const handoff = e.currentTarget.querySelector<HTMLTextAreaElement>('#handoff')!
    if (!handoff.value.trim()) { handoff.value = ''; handoff.reportValidity(); return }
    earn(score * 5)
    state.labs[index] = `${score}/${c.tasks.length}`
    save()
    setGraded(true)
    requestAnimationFrame(() => document.getElementById('debrief')?.scrollIntoView())
  }
  return <section className="narrow">
    <Back to="lab" text="Lab" />
    <p className="kicker">Field case · Objective {notes[c.topic].objective}</p>
    <h1>{c.title}</h1><p>{c.brief}</p>
    <h2>Evidence</h2><pre>{c.exhibit}</pre><small>All people, systems and records here are fictional.</small>
    <form onSubmit={grade}>{c.tasks.map((t, i) => <label className="decision" key={i}><strong>{i + 1}. {t.prompt}</strong><select required disabled={graded} value={picks[i] ?? ''} onChange={e => setPicks({...picks, [i]: +e.target.value})}><option value="" disabled>Choose a response</option>{t.options.map((o, j) => <option key={j} value={j}>{o}</option>)}</select></label>)}
      <label className="decision" htmlFor="handoff"><strong>Shift handoff</strong><textarea required readOnly={graded} id="handoff" placeholder="What do you know? What’s still uncertain? Who should do what next?" /><small>This isn’t graded or saved. Compare it with the model answer after you submit.</small></label>
      {graded ? null : <div className="actions"><Primary data-grade="" type="submit">Check decisions</Primary></div>}
    </form>
    <div id="debrief" aria-live="polite">{graded ? <>
      <h2>{score} of {c.tasks.length} decisions right</h2>
      {c.tasks.map((t, i) => <div className="good" key={i}><strong>{i + 1}. {t.options[t.answer]}</strong><p>{t.why}</p>{picks[i] === t.answer ? null : <small>You chose: {t.options[picks[i]]}</small>}</div>)}
      <div className="callout"><strong>Model handoff</strong><p>{c.handoff}</p></div>
      <div className="actions"><Primary href="#lab">All cases</Primary><Secondary href={`#note/${c.topic}`}>Study the lesson</Secondary></div>
      <h2>Sources</h2><div className="lines">{c.sources.map(s => <a key={s} className="line" target="_blank" rel="noreferrer" href={encodeURI(s)}><span>{s.split('/').pop()}</span><ChevronRight aria-hidden /></a>)}</div>
    </> : null}</div>
  </section>
}
