import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, Check, ChevronRight, Search } from 'lucide-react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { Art, Back, Feedback, Fmt, Hero, LevelBar, LevelTag, Meter, Options, Primary, Secondary } from '@/ui'
import { due } from '@/study/review'
import {
  cases, count, course, domainTopics, domains, done, draws, examTasks, lessonArt, lessonHref, levelCounts, mastery, missed,
  nextLesson, notes, primers, questions, rank, readiness, record, save, shaky, state, streak, today, topicQs, topics, weakTopics, weights,
} from '@/study/model'

function TopicLine({id}: {id: string}) {
  const n = notes[id], m = mastery(id)
  return <a href={`#${lessonHref(id)}`} className="line">
    <i className={`tick ${state.read[id] ? 'on' : ''}`}>{state.read[id] ? <Check aria-label="Read" /> : null}</i>
    <span>{n.title}<small>{n.objective ? `${n.objective} · ` : ''}{n.minutes} min · {count(topicQs(id).length, 'question')}</small></span>
    {m.tried ? <LevelTag level={m.level} score={m.score} /> : null}
  </a>
}

function Today({resume}: {resume?: string}) {
  const weak = weakTopics()
  const jobs: [string, string, string][] = []
  const waiting = due().length
  if (waiting || state.decks.due) jobs.push(['cards/due', 'Review from memory', state.decks.due ? 'Resume review' : `${waiting} due`])
  if (resume) jobs.push([lessonHref(resume), 'Next lesson', notes[resume].title])
  jobs.push(['memory', 'Recall practice', 'Flashcards, short answers and progress'])
  if (missed().length) jobs.push(['drill/misses', 'Fix mistakes', String(missed().length)])
  if (weak.length) jobs.push(['drill/weak', 'Weakest topic', notes[weak[0].id].title])
  if (shaky().length) jobs.push(['drill/shaky', 'Guessed right', String(shaky().length)])
  jobs.push(['glossary/drill', 'Acronyms', '8 terms'])
  return <section id="today"><h2>Today</h2>
    {jobs.slice(0, 5).map(([to, title, detail]) => <a key={to} className="line" href={`#${to}`}><span>{title}<small>{detail}</small></span><ChevronRight aria-hidden /></a>)}
  </section>
}

export function LearnPage() {
  const [query, setQuery] = useState('')
  const last = state.last || ''
  const resume = course.includes(last) && !state.read[last] ? last :
    course.slice(Math.max(0, course.indexOf(last))).find(id => !state.read[id]) || nextLesson()
  const fresh = resume === primers[0] && !state.last
  const title = fresh ? 'Your first shift.' : resume ? notes[resume].title : 'Put it all together.'
  const info = fresh ? 'Pine Lake Motel just lost power. What happened to the file you were editing?' :
    resume ? `${domains[notes[resume].domain]} · ${notes[resume].minutes} min read · ${count(topicQs(resume).length, 'question')}` : 'You have read every lesson. Take a timed mock, then fix what you missed.'
  const daily = state.daily?.date === today() ? state.daily.keys.length : 0
  const waiting = due().length
  const me = rank()
  const counts = levelCounts(), rated = topics.length - counts.new
  const text = query.trim().toLowerCase()
  const matches = text ? Object.keys(notes).filter(id => `${notes[id].title} ${notes[id].objective || ''} ${id} ${notes[id].html.replace(/<[^>]*>/g, ' ')}`.toLowerCase().includes(text)) : []
  return <>
    <Hero className="welcome" image={resume ? 'lookout' : 'summit'} kicker={fresh ? 'Start here · 5 minutes' : resume ? 'Pick up where you left off' : 'All lessons read'} title={title}>
      <p>{info}</p>
      <div className="actions">
        <Primary href={`#${resume ? lessonHref(resume) : 'drill/exam'}`}>{fresh ? 'Start lesson' : resume ? 'Continue' : 'Start timed mock'}<ArrowRight aria-hidden /></Primary>
        {waiting ? <Secondary href="#cards/due">Review {waiting} due</Secondary> :
          fresh ? <Secondary href="#drill/diagnostic">Take a diagnostic</Secondary> : <Secondary href="#drill/quick">Quick five</Secondary>}
      </div>
    </Hero>
    <div className="columns">
      <section>
        <div className="head"><h2>Study map</h2><small>Share of exam</small></div>
        <div className="map">{domains.map((name, d) => {
          const ids = domainTopics(d), read = done(ids)
          return <details key={d} id={`domain${d}`} open={state.open === d} onToggle={e => {
            const open = e.currentTarget.open
            if (open === (state.open === d)) return
            if (open) state.open = d; else delete state.open
            save()
          }}>
            <summary>
              <Art name={'chapter' + d} className="chapter" />
              <span><strong>{name}</strong><small>{read === ids.length ? 'All read' : `${read} of ${ids.length} read`}</small></span>
              <b>{d ? weights[d] + '%' : 'Basics'}</b><ChevronRight aria-hidden />
            </summary>
            <div className="lines">{ids.map(id => <TopicLine key={id} id={id} />)}</div>
            <div className="actions"><Secondary size="md" href={`#drill/domain-${d}`}>Practice this section</Secondary><Secondary size="md" href={`#cards/${d}`}>Flashcards</Secondary></div>
          </details>
        })}</div>
        <a className="line" href="#note/how-to-pass"><span>How the exam works<small>Format, scoring and test-day plan</small></span><ChevronRight aria-hidden /></a>
      </section>
      <aside>
        <Today resume={resume} />
        <section>
          <a className="daily" href="#drill/quick" aria-label={`Daily five, ${daily} of 5 answered. Start a quick round.`}>
            <span><strong>{daily === 5 ? 'Daily five done' : 'Daily five'}</strong><small>{streak() ? `${count(streak(), 'day')} in a row` : 'Five questions keep the streak going'}</small></span>
            <span className="ticks">{[1, 2, 3, 4, 5].map(i => <i key={i} className={daily >= i ? 'lit' : ''} />)}</span>
          </a>
          <Meter label={me.next ? `${me.title} · ${me.left} XP to ${me.next}` : me.title} n={me.now} d={me.now + me.left} />
        </section>
        <section id="readiness">
          <div className="head"><h2>Exam readiness</h2><a href="#practice">Details</a></div>
          <strong className="big">{readiness()}%</strong>
          <LevelBar counts={counts} />
          <p className="soft">{rated ? `${counts.strong} strong, ${counts.close} getting there, ${counts.weak} weak. ${counts.new} not rated yet.` : 'This grows as you answer questions. Aim for 80% before you book.'}</p>
          <Meter label="Lessons read" n={done(topics)} d={topics.length} />
          <Meter label="Exam tasks and cases" n={Object.keys(state.tasks).length + Object.keys(state.labs).length} d={examTasks.length + cases.length} />
        </section>
        <section>
          <h2>Find a lesson</h2>
          <GlassInput id="find" size="lg" className="w-full" type="search" start={<Search aria-hidden />} aria-label="Search lessons" placeholder="Zero trust, 4.7, phishing" value={query} onValueChange={setQuery} />
          <div id="matches">{matches.slice(0, 8).map(id => <TopicLine key={id} id={id} />)}{text && !matches.length ? <p className="soft">No match. Try an objective number.</p> : null}</div>
        </section>
      </aside>
    </div>
  </>
}

export function PretestPage({id}: {id: string}) {
  const ids = useMemo(() => notes[id] ? draws(id) : [], [id])
  const [i, setI] = useState(0)
  const [chosen, setChosen] = useState<number>()
  const skip = !notes[id] || state.read[id] || state.pretest[id] || !ids.length
  useEffect(() => { if (skip) location.replace('#note/' + id) }, [skip, id])
  if (skip) return null
  const q = questions[ids[i]], answered = chosen !== undefined, last = i === ids.length - 1
  const open = () => { state.pretest[id] = true; save(); location.hash = 'note/' + id }
  return <section className="focus" data-pretest="" data-qid={ids[i]}>
    <div className="bar"><Back to="learn" text="Study map" /><small>Warm-up {i + 1} of {ids.length}</small></div>
    <p className="kicker">{notes[id].title} · a guess is fine</p>
    <h1 className="prompt"><Fmt text={q.prompt} /></h1>
    <Options key={i} q={q} chosen={chosen} reveal={answered} onPick={setChosen} />
    {answered ? <Feedback q={q} chosen={chosen} /> : null}
    <div className="dock">{answered
      ? last ? <Primary data-open-lesson="" autoFocus onClick={open}>Open lesson<ArrowRight aria-hidden /></Primary> : <Primary data-next="" autoFocus onClick={() => { setI(i + 1); setChosen(undefined) }}>Next<ArrowRight aria-hidden /></Primary>
      : <Secondary data-skip="" onClick={open}>Skip to lesson</Secondary>}</div>
  </section>
}

/** One question partway through a lesson, so reading never turns into skimming. */
function CheckIn({id}: {id: string}) {
  const [k] = useState(() => draws(id)[0])
  const [chosen, setChosen] = useState<number>()
  const q = questions[k]
  return <section className="callout" id="checkin"><p className="kicker">Quick check before you read on</p>
    <h3><Fmt text={q.prompt} /></h3>
    <Options q={q} chosen={chosen} reveal={chosen !== undefined} onPick={j => { setChosen(j); record(k, j === q.answer); save() }} />
    {chosen !== undefined ? <Feedback q={q} chosen={chosen} /> : null}
  </section>
}

export function NotePage({id}: {id: string}) {
  const n = notes[id], m = mastery(id)
  const body = useRef<HTMLDivElement>(null)
  const pos = course.indexOf(id), next = pos >= 0 ? course[pos + 1] : undefined
  const lab = cases.findIndex(c => c.topic === id), task = examTasks.findIndex(t => t.topic === id)
  const sections = useMemo(() => [...n.html.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map(x => {
    const el = document.createElement('p'); el.innerHTML = x[1]; return el.textContent || ''
  }), [n])
  useEffect(() => { if (pos >= 0) state.last = id; state.open = n.domain; save() }, [id, n, pos])
  // Split the lesson at its middle heading to make room for the check.
  const [first, rest] = useMemo(() => {
    const marks = [...n.html.matchAll(/<h2/g)].map(x => x.index)
    const cut = pos >= 0 && marks.length > 3 ? marks[Math.ceil(marks.length / 2)] : n.html.length
    return [n.html.slice(0, cut), n.html.slice(cut)]
  }, [n, pos])
  const jump = (i: number) => {
    const h = body.current?.querySelectorAll('h2')[i]
    if (!h) return
    h.tabIndex = -1; h.focus({preventScroll: true}); h.scrollIntoView()
  }
  return <div className="reader">
    <article>
      <Back to="learn" text="Study map" />
      <p className="kicker">{n.objective ? `Objective ${n.objective} · ` : ''}{domains[n.domain]} · {n.minutes} min</p>
      <h1>{n.title}</h1>
      {sections.length > 2 ? <select className="jump" aria-label="Jump to section" value="" onChange={e => jump(+e.target.value)}><option value="">Jump to section</option>{sections.map((s, i) => <option key={i} value={i}>{s}</option>)}</select> : null}
      {lessonArt[id] ? <div className="figure"><img className="ink" src={lessonArt[id]} alt="" /></div> : null}
      <div ref={body}>
        <div className="prose" dangerouslySetInnerHTML={{__html: first}} />
        {rest ? <><CheckIn id={id} /><div className="prose" dangerouslySetInnerHTML={{__html: rest}} /></> : null}
      </div>
      <div className="callout"><strong>Close the notes. Explain it back.</strong><p>What clue matters most? Change one fact that would change your answer.</p>
        <textarea id="explain" key={id} aria-label="Explain the idea in your own words" placeholder="Write the idea in your own words." defaultValue={state.explain[id] || ''} onInput={e => { state.explain[id] = e.currentTarget.value; save() }} />
        {pos >= 0 ? <div className="actions">
          <Secondary href={`#cards/pair-${id}`}>Compare two cases</Secondary>
          <Secondary href={`#cards/${id}`}>3 flashcards</Secondary>
        </div> : null}
      </div>
      <div className="actions">
        <Primary href={`#drill/${id}`}>Quiz me · {topicQs(id).length}<ArrowRight aria-hidden /></Primary>
        <Secondary id="mark" onClick={() => { state.read[id] = !state.read[id]; save() }}>{state.read[id] ? 'Mark unread' : 'Mark as read'}</Secondary>
      </div>
      {next ? <a className="line next" href={`#${lessonHref(next)}`}><span><small>Next lesson</small>{notes[next].title}</span><ArrowRight aria-hidden /></a> : null}
    </article>
    <aside>
      {m.tried ? <LevelTag level={m.level} score={m.score} /> : null}
      {sections.length > 2 ? <nav aria-label="On this page">{sections.map((s, i) => <button key={i} className="toc" onClick={() => jump(i)}>{s}</button>)}</nav> : null}
      <div className="lines">
        {pos >= 0 ? <a className="line" href={`#cards/${id}`}><span>Flashcards</span><ChevronRight aria-hidden /></a> : null}
        {task >= 0 ? <a className="line" href={`#task/${task}`}><span>Exam task</span><ChevronRight aria-hidden /></a> : null}
        {lab >= 0 ? <a className="line" href={`#lab/${lab}`}><span>Field case</span><ChevronRight aria-hidden /></a> : null}
        <a className="line" href="#glossary"><span>Look up an acronym</span><ChevronRight aria-hidden /></a>
        <a className="line" href={n.file} target="_blank" rel="noreferrer"><span>Original Markdown</span><ChevronRight aria-hidden /></a>
      </div>
    </aside>
  </div>
}
