import { useEffect, useLayoutEffect, useState } from 'react'
import { ArrowRight, Check, ChevronRight, Flag, Infinity as Endless } from 'lucide-react'
import { TaskBoard } from '@/screens/lab'
import { ReviewMenu } from '@/screens/memory'
import { Back, Feedback, Fmt, Hero, LevelBar, LevelTag, Meter, Options, Primary, Secondary } from '@/ui'
import {
  answerQuestion, combo, count, course, domainTopics, domains, finishRound, isRight, lessonHref, levelCounts, mastery, missed, modes,
  moveQuestion, nextQuestion, notes, percent, pool, questions, rank, readiness, readyChecks, save, session, shaky, startRound,
  state, taskOf, topicOf, topics, weakTopics, workTask,
} from '@/study/model'

export function PracticePage() {
  const started = Object.keys(state.active).filter(k => !modes[k])
  const waiting: Record<string, number> = {misses: missed().length, shaky: shaky().length, weak: weakTopics().length}
  const empty: Record<string, string> = {misses: 'No mistakes waiting', shaky: 'No guesses waiting', weak: 'No weak topics yet'}
  const weak = weakTopics()
  return <>
    <Hero image="desk" kicker="Practice" title="What can you recall?">
      <p>Try one question from each exam domain, or put the answer choices away and work from memory.</p>
      <div className="actions"><Primary href="#drill/quick">{state.active.quick ? 'Resume five' : 'Start five'}<ArrowRight aria-hidden /></Primary><Secondary href="#memory">Recall practice</Secondary></div>
    </Hero>
    <div className="columns">
      <section>
        {started.length ? <><h2>Unfinished</h2><div className="lines">{started.map(k => <a key={k} className="line" href={`#drill/${k}`}><span>{state.active[k].title}<small>Question {state.active[k].i + 1} of {state.active[k].ids.length}</small></span><ChevronRight aria-hidden /></a>)}</div></> : null}
        <ReviewMenu compact />
        <h2>Rounds</h2>
        <div className="lines">{Object.entries(modes).filter(([k]) => k !== 'quick').map(([k, [title, desc]]) => {
          const off = waiting[k] === 0 && !state.active[k]
          const text = <><span>{title}<small>{off ? empty[k] : desc}</small></span>{waiting[k] ? <b>{waiting[k]}</b> : null}{off ? null : <ChevronRight aria-hidden />}</>
          return off ? <div key={k} className="line off">{text}</div> : <a key={k} className="line" href={`#drill/${k}`}>{text}</a>
        })}
          <a className="line" href="#lab"><span>Exam tasks and field cases<small>Order steps, match items and read evidence</small></span><ChevronRight aria-hidden /></a>
        </div>
        <h2>Recent rounds</h2>
        {state.rounds.length ? <div className="lines">{state.rounds.slice(0, 6).map((r, i) => <a key={i} className="line" href={`#score/${i}`}><span>{r.title}<small>{new Date(r.date || 0).toLocaleDateString()}</small></span><b>{r.score}/{r.ids.length}</b></a>)}</div> : <p className="soft">Finish a round to see it here.</p>}
      </section>
      <aside>
        <section id="ready">
          <h2>Ready to book?</h2>
          <p className="soft">Study targets for this bank. They don’t predict your CompTIA score.</p>
          {readyChecks().map(([name, ok, detail]) => <div key={name} className="line"><i className={`tick ${ok ? 'on' : ''}`}>{ok ? <Check aria-label="Done" /> : null}</i><span>{name}</span><small>{detail}</small></div>)}
        </section>
        <section id="strengths">
          <div className="head"><h2>Where you stand</h2><b>{readiness()}% ready</b></div>
          <p className="soft">Your latest answers count. Guesses earn half credit. Missed cards lower the rating until you recall them after at least a day.</p>
          {domains.slice(1).map((name, i) => {
            const counts = levelCounts(domainTopics(i + 1))
            return <a key={name} className="standing" href={`#drill/domain-${i + 1}`}><span>{name}<small>{counts.strong} strong</small></span><LevelBar counts={counts} /></a>
          })}
          <div className="legend">{(['strong', 'close', 'weak', 'new'] as const).map(l => <LevelTag key={l} level={l} />)}</div>
        </section>
        <section>
          <h2>Study next</h2>
          {weak.length ? weak.map(t => <a key={t.id} className="line" href={`#note/${t.id}`}><span>{notes[t.id].title}<small>{count(t.tried, 'question')} tried</small></span><LevelTag level={t.level} score={t.score} /></a>)
            : <p className="soft">Answer three questions in a topic. The weak ones that cost the most exam points show up here first.</p>}
        </section>
        <Meter label="Questions tried" n={pool.filter(k => state.history[k]).length} d={pool.length} />
      </aside>
    </div>
  </>
}

function Clock({end}: {end: number}) {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const id = setInterval(() => {
      if (session?.end && Date.now() >= session.end) finishRound(true)
      else setNow(Date.now())
    }, 500)
    return () => clearInterval(id)
  }, [end])
  const secs = Math.max(0, Math.ceil((end - now) / 1000))
  return <strong id="clock">{Math.floor(secs / 60)}:{String(secs % 60).padStart(2, '0')}</strong>
}

export function QuizPage({mode}: {mode: string}) {
  const [review, setReview] = useState(false)
  useLayoutEffect(() => { startRound(mode) }, [mode])
  const index = session?.i
  useEffect(() => { scrollTo(0, 0) }, [index, review])
  if (!session || session.mode !== mode) return null
  const {i, ids, answers, flags, title, end} = session
  const examDock = (at: number, k: string, answered: boolean) => {
    const last = at === ids.length - 1
    return <div className="dock">
      {at ? <Secondary data-prev="" onClick={() => moveQuestion(at - 1)}>Back</Secondary> : null}
      <Secondary data-flag="" aria-pressed={Boolean(flags[k])} onClick={() => { flags[k] = !flags[k]; save() }}><Flag aria-hidden />{flags[k] ? 'Unflag' : 'Flag'}</Secondary>
      <Secondary data-summary="" onClick={() => setReview(true)}>Review</Secondary>
      <Primary data-next="" onClick={() => last ? setReview(true) : moveQuestion(at + 1)}>{last ? 'Review answers' : answered ? 'Next' : 'Skip'}</Primary>
    </div>
  }
  if (review) return <div className="focus">
    <div className="bar"><Back to="practice" text="Leave · timer continues" />{end ? <Clock end={end} /> : null}</div>
    <h1>Check your round</h1>
    <p className="soft">{Object.keys(answers).length} of {ids.length} answered. Unanswered questions count as incorrect.</p>
    <div className="jumps">{ids.map((k, j) => <button key={k} data-jump={j} className={`chip ${answers[k] === undefined ? '' : 'selected'}`} onClick={() => { moveQuestion(j); setReview(false) }}>{j + 1}{flags[k] ? ' · Flagged' : answers[k] === undefined ? ' · Blank' : ''}</button>)}</div>
    <div className="dock"><Secondary id="return" onClick={() => setReview(false)}>Keep working</Secondary><Primary id="submit" onClick={() => finishRound(false)}>Submit round</Primary></div>
  </div>
  const k = ids[i], task = taskOf(k)
  if (task) return <section className="focus" data-qid={k}>
    <div className="bar"><Back to="practice" text="Leave · timer continues" />{end ? <Clock end={end} /> : null}</div>
    <Meter label={title} n={i + 1} d={ids.length} />
    <p className="kicker">Exam task · {domains[notes[task.topic].domain]}</p>
    <h1 className="prompt">{task.title}</h1><p>{task.brief}</p>
    <p><strong>{task.prompt}</strong>{task.kind === 'order' ? ' Tap the steps from first to last. Tap again to undo.' : ''}</p>
    <TaskBoard key={k} t={task} work={session.work?.[k] || []} seed={5} onWork={workTask} />
    {examDock(i, k, answers[k] !== undefined)}
  </section>
  const q = questions[k], chosen = answers[k], answered = chosen !== undefined
  const reveal = answered && !end, last = i === ids.length - 1, right = chosen === q.answer, run = reveal ? combo() : 0
  const endless = mode === 'endless', score = ids.filter(x => answers[x] !== undefined && isRight(x, answers[x])).length, tried = Object.keys(answers).length
  return <section className="focus" data-qid={k}>
    <div className="bar"><Back to="practice" text={end ? 'Leave · timer continues' : 'Save and leave'} />{end ? <Clock end={end} /> : endless ? <button className="back" data-finish="" onClick={() => finishRound(false)}>Finish</button> : <small>{i + 1} of {ids.length}</small>}</div>
    {endless
      ? <div className="tally"><span><b>{tried}</b> answered</span><span><b>{percent(score, tried)}</b> right</span><span><b>+{session.xp || 0}</b> XP</span></div>
      : ids.length <= 15
      ? <div className="steps" role="img" aria-label={`Question ${i + 1} of ${ids.length}`}>{ids.map((x, j) => <i key={x} className={answers[x] !== undefined ? answers[x] === questions[x].answer ? 'ok' : 'no' : j === i ? 'now' : ''} />)}</div>
      : <Meter label={title} n={i + 1} d={ids.length} />}
    <p className="kicker">{mode === q.id ? title : domains[q.domain]}{run >= 3 ? <b className="run">{run} in a row</b> : null}</p>
    <h1 className="prompt"><Fmt text={q.prompt} /></h1>
    <Options key={"q" + k} q={q} chosen={chosen} reveal={reveal} onPick={answerQuestion} />
    {reveal ? <Feedback key={"f" + k} q={q} chosen={chosen}><a href={`#note/${q.id}`}>Read: {notes[q.id].title}</a></Feedback> : null}
    {end ? examDock(i, k, answered) : <div className="dock">
      {!reveal ? <small className="keys">Press 1 to 4 to answer</small>
        : right ? <><Secondary data-guess="" onClick={() => nextQuestion('guess')}>I guessed</Secondary><Primary data-sure="" autoFocus onClick={() => nextQuestion('sure')}>I knew it<ArrowRight aria-hidden /></Primary></>
          : <Primary data-next="" autoFocus onClick={() => nextQuestion()}>{last && !endless ? 'See results' : 'Next'}<ArrowRight aria-hidden /></Primary>}
    </div>}
  </section>
}

export function ScorePage({index}: {index: number}) {
  const r = state.rounds[index]
  if (!r) return <PracticePage />
  const wrong = r.ids.filter(k => !isRight(k, r.answers[k])), misses = wrong.filter(k => !taskOf(k)), me = rank()
  const blanks = r.ids.length - Object.keys(r.answers).length
  const lesson = r.mode.startsWith('set-') ? topicOf(r.ids[0]) : r.mode
  const next = course.includes(lesson) ? course[course.indexOf(lesson) + 1] : undefined
  const revisit = r.ids.find(k => course.includes(topicOf(k)) && (wrong.includes(k) || r.confidence?.[k] === 'guess'))
  const touched = [...new Set(r.ids.map(topicOf))].filter(id => topics.includes(id)).map(mastery).sort((a, b) => a.score - b.score).slice(0, 6)
  const score = r.score || 0, perfect = score === r.ids.length
  return <section className="narrow" id="results">
    <Hero image={perfect ? 'summit' : score / r.ids.length >= 0.7 ? 'lookout' : 'desk'} kicker={`${r.title}${r.timeout ? ' · Time’s up' : ''}${r.xp ? ` · +${r.xp} XP` : ''}`} title={`${score} of ${r.ids.length} right`}>
      <p>{perfect ? 'A clean sweep.' : `${percent(score, r.ids.length)} this round. ${misses.length ? `${count(misses.length, 'question')} went to your mistakes list.` : ''}`}{r.mode === 'exam' ? ' This is not a CompTIA scaled score.' : ''}</p>
      {r.promoted ? <p className="promoted"><strong>Promoted to {r.promoted}.</strong></p> : null}
      {blanks ? <p>{blanks} left blank. They count against this score but not as attempts.</p> : null}
      <div className="actions">
        {misses.length ? <Primary href="#drill/misses">Fix mistakes<ArrowRight aria-hidden /></Primary> : next ? <Primary href={`#${lessonHref(next)}`}>Next lesson<ArrowRight aria-hidden /></Primary> : <Primary href="#drill/quick">Five more<ArrowRight aria-hidden /></Primary>}
        {misses.length || next || r.mode === 'endless' ? <Secondary href="#drill/endless"><Endless aria-hidden />Keep going</Secondary> : <Secondary href="#learn">Study map</Secondary>}
        {course.includes(lesson) && !state.read[lesson] ? <Secondary id="readAfter" onClick={() => { state.read[lesson] = true; save() }}>Mark lesson as read</Secondary> : null}
      </div>
    </Hero>
    {revisit ? <a className="line next" href={`#cards/${topicOf(revisit)}`}><span>Recall without choices<small>{notes[topicOf(revisit)].title} · From this round</small></span><ArrowRight aria-hidden /></a> : null}
    <Meter label={me.next ? `${me.title} · ${me.left} XP to ${me.next}` : me.title} n={me.now} d={me.now + me.left} />
    {touched.length ? <><h2>Where these topics stand now</h2><div className="lines">{touched.map(t => <a key={t.id} className="line" href={`#note/${t.id}`}><span>{notes[t.id].title}</span><LevelTag level={t.level} score={t.score} /></a>)}</div></> : null}
    {r.ids.length > 5 ? domains.map((name, d) => {
      const ks = r.ids.filter(k => notes[topicOf(k)].domain === d)
      return ks.length ? <Meter key={name} label={name} n={ks.filter(k => !wrong.includes(k)).length} d={ks.length} /> : null
    }) : null}
    <h2>Answer review</h2>
    <div className="map">{[...wrong, ...r.ids.filter(k => !wrong.includes(k))].map(k => {
      const t = taskOf(k), ok = !wrong.includes(k)
      if (t) return <a key={k} className="line review" href={`#task/${k.slice(5)}`}><span className={`mark ${ok ? 'ok' : 'no'}`}>{r.answers[k] === undefined ? 'Blank' : `${r.answers[k]}/${t.items.length}`}</span><span>{t.title}<small>Exam task. Open it to practice and see every answer.</small></span><ChevronRight aria-hidden /></a>
      const q = questions[k], mine = q.options[r.answers[k]]
      return <details key={k}><summary><span className={`mark ${ok ? 'ok' : 'no'}`}>{ok ? 'Right' : mine ? 'Missed' : 'Blank'}</span><span><Fmt text={q.prompt} /></span><ChevronRight aria-hidden /></summary>
        <div className="answer">{ok ? null : <p className="soft">You chose: {mine ? <><Fmt text={mine} />. <Fmt text={q.not[r.answers[k]]} /></> : 'nothing'}</p>}<div className="good"><strong><Fmt text={q.options[q.answer]} /></strong><p><Fmt text={q.why} /></p></div><a href={`#note/${q.id}`}>Read: {notes[q.id].title}</a></div></details>
    })}</div>
  </section>
}
