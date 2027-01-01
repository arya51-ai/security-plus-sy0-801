import { useEffect, useLayoutEffect, useRef, type KeyboardEvent } from 'react'
import { ArrowRight, Check, RotateCcw } from 'lucide-react'
import { Art, Back, Primary, Secondary } from '@/ui'
import { preview, type Grade } from '@/study/memory'
import { count, notes, state } from '@/study/model'
import {
  advance, byKey, changeInput, checkCases, deck, deckName, due, interval, nextDue,
  openDeck, reveal, scope, seconds, type ReviewItem, type ReviewRun,
} from '@/study/review'

function Completed({run}: {run: ReviewRun}) {
  const {marks, mode} = run
  const known = marks.filter(m => m.grade !== 1).length
  const quiz = marks.filter(m => m.delayed)
  const xp = marks.reduce((sum, m) => sum + m.xp, 0)
  const waiting = due().length, next = nextDue()
  const missed = marks.find(m => m.grade === 1)
  const topic = byKey.get((missed || marks[0]).key)?.id
  const sameTopic = topic && notes[topic] && marks.every(m => byKey.get(m.key)?.id === topic)
  const contrast = (missed || sameTopic) && topic && notes[topic] && !mode.startsWith('pair') && !state.recall[`pair:${topic}`]
  const more = mode !== 'due' && scope(mode).some(i => !state.recall[i.key])
  const typed = mode === 'pairs' || mode.startsWith('pair-') || mode === 'speed'
  return <section className="focus done" data-recap="">
    <Art name={missed ? 'desk' : 'summit'} />
    <p className="kicker">{deckName(mode)}{xp ? ` · +${xp} XP` : ''}</p>
    <h1>{known} of {marks.length} {typed ? 'matched' : 'recalled'}</h1>
    {quiz.length ? <p>{quiz.filter(m => m.grade !== 1).length} of {quiz.length} recalled after at least 24 hours.</p> : null}
    <p className="soft">{waiting ? `${count(waiting, 'item')} due now.` : `Next review in ${interval(next)}.`}
      {missed ? ` ${count(marks.length - known, 'item')} scheduled for another try.` : null}</p>
    <div className="actions">
      {waiting ? <Primary onClick={() => mode === 'due' ? openDeck(mode) : location.hash = 'cards/due'}>Review due<ArrowRight aria-hidden /></Primary>
        : contrast ? <Primary href={`#cards/pair-${topic}`}>Try two cases<ArrowRight aria-hidden /></Primary>
        : more ? <Primary id="more" onClick={() => openDeck(mode)}>Another round<ArrowRight aria-hidden /></Primary>
        : <Primary href="#drill/quick">Try five questions<ArrowRight aria-hidden /></Primary>}
      <Secondary href="#memory">See progress</Secondary>
    </div>
    {missed && topic && notes[topic] ? <a href={`#note/${topic}`}>Revisit {notes[topic].title}</a> : null}
  </section>
}

function CaughtUp({mode}: {mode: string}) {
  const list = scope(mode), waiting = due(list).length, next = nextDue(list)
  if (waiting) return <section className="focus done">
    <h1>{count(waiting, 'item')} due now.</h1>
    <div className="actions">
      <Primary data-review-now="" onClick={() => openDeck(mode)}>Review now<ArrowRight aria-hidden /></Primary>
      <Secondary href="#memory">Recall practice</Secondary>
    </div>
  </section>
  return <section className="focus done" data-no-reviews="">
    <Art name="summit" />
    <h1>Nothing due right now.</h1>
    <p className="soft">{isFinite(next) ? `Next review in ${interval(next)}.` : 'Start a drill to schedule your first review.'}
      {mode !== 'due' ? ' Practicing early won’t extend the interval or earn XP.' : ''}</p>
    <div className="actions"><Primary href="#memory">Recall practice</Primary>
      {mode !== 'due' ? <Secondary onClick={() => openDeck(mode, true)}>Practice early</Secondary> : null}
    </div>
  </section>
}

const grades = ['Again', 'Hard', 'Good', 'Easy'] as const
function Ratings({run}: {run: ReviewRun}) {
  const showed = run.reveal!
  const dates = preview(state.recall[run.queue[0].key], showed.at)
  return <div className="ratings" role="group" aria-label="How well did you recall it?">
    <p>Missed a key point? Pick <strong>Again</strong>. Use <strong>Hard</strong> for a correct answer that took effort.</p>
    <div>{grades.map((label, i) => {
      const grade = (i + 1) as Grade
      return <button key={label} data-grade={grade} data-again={i === 0 ? '' : undefined}
        data-miss={i === 0 ? '' : undefined} data-known={i === 2 ? '' : undefined} data-got={i === 2 ? '' : undefined}
        onClick={() => advance(grade)}>
        <span><kbd>{grade}</kbd>{label}</span>
        <small>{interval(dates[i], showed.at)}</small>
      </button>
    })}</div>
  </div>
}

const shortProps = {
  autoCapitalize: 'off', autoComplete: 'off', autoCorrect: 'off', spellCheck: false, maxLength: 90,
}

function Prompt({run, item, submit}: {run: ReviewRun; item: ReviewItem; submit: () => void}) {
  const {inputs, reveal: shown} = run
  const record = state.recall[item.key]
  const flip = run.queue[0].flip
  const mark = shown?.mark
  const baseline = record?.firstTimed
  const timing = mark?.ms ? ` in ${seconds(mark.ms)}` +
    (mark.delayed && baseline && baseline.at < shown!.at ? ` · First correct: ${seconds(baseline.ms)}` : '') : ''
  const onEnter = (e: KeyboardEvent, i: number) => {
    if (e.key !== 'Enter' || e.nativeEvent.isComposing || e.repeat) return
    e.preventDefault()
    if (item.kind === 'pair' && i === 0) document.querySelector<HTMLInputElement>('[data-case="1"]')?.focus()
    else submit()
  }
  if (item.kind === 'pair') {
    const cases = checkCases(item, run)
    return <>
      <p className="kicker">What changed? · Two cases</p>
      <h1 className="prompt">{item.prompt}</h1>
      {shown ? null : <p className="soft">Type one exam term or acronym for each case.</p>}
      <div className="case-pair">{cases.map(({clue, answer, expansion, ok}, i) => <div key={clue}>
        <label htmlFor={`case-${i}`}>{clue}</label>
        {shown ? <>
          <strong className="pair-answer">{ok ? <Check aria-label="Matched" /> : null}
            {answer}{expansion ? ` · ${expansion}` : ''}</strong>
          {!ok ? <small>{inputs[i]?.trim() ? `You wrote: ${inputs[i]}` : 'Left blank'}</small> : null}
        </> : <input {...shortProps} id={`case-${i}`} data-case={i} value={inputs[i] || ''}
          onKeyDown={e => onEnter(e, i)} onChange={e => changeInput(i, e.target.value)} placeholder="Term or acronym" />}
      </div>)}</div>
      {shown ? <div className="good" role="status">
        <strong data-verdict="">{cases.filter(c => c.ok).length} of 2 matched{timing}</strong>
        <p>{item.why}</p>
      </div> : null}
    </>
  }
  if (item.kind === 'speed') {
    return <>
      <p className="kicker">Acronym sprint · Type the abbreviation</p>
      <h1 className="prompt">{item.def}</h1>
      {mark ? <>
        <div className="good" role="status">
          <strong>{item.k} · {item.name}</strong>
          <p>{item.cue}</p>
        </div>
        <p data-verdict="" className="soft">{mark.grade === 1 ? (inputs[0] ? `You wrote: ${inputs[0]}` : 'Left blank') :
          `Correct${timing}`}</p>
      </> : <>
        <input {...shortProps} data-short="" aria-label="Acronym" value={inputs[0] || ''} onKeyDown={e => onEnter(e, 0)}
          onChange={e => changeInput(0, e.target.value)} placeholder="Type the acronym" />
        <small>Press Enter to check. Time includes typing and doesn’t affect your score.</small>
      </>}
    </>
  }
  if (item.kind === 'card') {
    const [front, back] = flip ? item.also : [item.front, item.back]
    const objective = notes[item.id].objective
    return <>
      <p className="kicker">{flip ? 'New situation' : 'Flashcard'} · {objective ? `Objective ${objective}` : 'Foundations'}</p>
      <h1 className="prompt">{front}</h1>
      {shown ? <>
        <div className="good" role="status"><p>{back}</p></div>
        {inputs[0] ? <p className="soft response">You wrote: {inputs[0]}</p> : null}
      </> : <>
        <textarea id="attempt" aria-label="Your answer" placeholder="What do you remember, and why?" maxLength={1500}
          value={inputs[0] || ''} onChange={e => changeInput(0, e.target.value)}
          onKeyDown={e => { if (e.metaKey || e.ctrlKey) onEnter(e, 0) }} />
        <small>Type your answer or say it out loud before you check.</small>
      </>}
    </>
  }
  return <>
    <p className="kicker">Say it out loud first</p>
    <h1 className="acronym">{item.k}</h1>
    {shown ? <div className="good" role="status"><strong>{item.name}</strong><p>{item.def}</p><small>{item.cue}</small></div>
      : <p className="soft">What does it stand for, and what does it do?</p>}
  </>
}

function Turn({run, item}: {run: ReviewRun; item: ReviewItem}) {
  const timer = useRef<number | null>(null)
  const {reveal: shown, inputs} = run
  const mark = shown?.mark
  const complete = item.kind === 'term' || (!!inputs[0]?.trim() && (item.kind !== 'pair' || !!inputs[1]?.trim()))
  useLayoutEffect(() => {
    scrollTo(0, 0)
    timer.current = document.hidden ? null : performance.now()
    const interrupt = () => { timer.current = null }
    addEventListener('blur', interrupt)
    document.addEventListener('visibilitychange', interrupt)
    return () => {
      removeEventListener('blur', interrupt)
      document.removeEventListener('visibilitychange', interrupt)
    }
  }, [])
  useEffect(() => {
    if (shown) document.querySelector('.flash .good')?.scrollIntoView({block:'nearest'})
    else if (matchMedia('(pointer: fine)').matches) {
      document.querySelector<HTMLElement>('.flash input, .flash textarea')?.focus({preventScroll:true})
    }
  }, [shown])
  const submit = () => {
    if (complete) reveal(false, timer.current === null ? undefined : performance.now() - timer.current)
  }
  return <>
    <div className={`flash recall-turn ${item.kind === 'term' ? 'termcard' : ''}`}>
      <Prompt run={run} item={item} submit={submit} />
      {mark ? <small className="scheduled"><RotateCcw aria-hidden />Next review in {interval(mark.due, shown!.at)}</small> : null}
      {shown && notes[item.id] ? <a href={`#note/${item.id}`}>Read: {notes[item.id].title}</a> : null}
    </div>
    <div className="dock recall-dock">
      {mark ? <Primary data-continue="" autoFocus onClick={() => advance()}>
        {run.queue.length > 1 ? 'Next' : 'See results'}<ArrowRight aria-hidden />
      </Primary> : shown ? <Ratings run={run} /> : <>
        <Secondary data-blank="" disabled={complete && (item.kind === 'pair' || item.kind === 'speed')} onClick={() => reveal(true)}>I’m blank</Secondary>
        {item.kind === 'card' && !complete
          ? <Primary data-spoken="" onClick={() => reveal()}>I said it aloud</Primary>
          : item.kind === 'term' ? <Primary data-reveal="" onClick={submit}>Show meaning</Primary>
          : <Primary data-flip="" disabled={!complete} onClick={submit}>Check answer</Primary>}
      </>}
    </div>
  </>
}

export function CardsPage({mode}: {mode: string}) {
  useLayoutEffect(() => { openDeck(mode) }, [mode])
  if (!deck || deck.mode !== mode) return null
  const {marks, queue} = deck
  if (!queue.length) return marks.length ? <Completed run={deck} /> : <CaughtUp mode={mode} />
  const item = byKey.get(queue[0].key)!
  const total = marks.length + queue.length
  return <section className="focus review-run" data-recall-key={item.key}>
    <div className="bar"><Back to={mode === 'term' ? 'glossary' : 'memory'} text="Save and leave" />
      <small>{deck.early ? 'Early practice · ' : ''}{marks.length + 1} of {total}</small>
    </div>
    <div className="steps" aria-hidden>
      {marks.map(m => <i key={m.key} className={m.grade === 1 ? 'no' : 'ok'} />)}
      {queue.map((q, i) => <i key={q.key} className={i ? '' : 'now'} />)}
    </div>
    <Turn key={item.key} run={deck} item={item} />
  </section>
}
