import { ArrowRight, BookOpen, ChevronRight, Layers, Split, Timer } from 'lucide-react'
import { Back, Primary } from '@/ui'
import { summarize, type Memory } from '@/study/memory'
import { count, course, notes, percent, state } from '@/study/model'
import {
  deckHref, deckName, deckNames, due, interval, items, nextDue, records, scope, seconds, type ReviewItem,
} from '@/study/review'

const modes = [
  ['all', Layers, 'Explain an idea. Get a different example when it comes back.', 'flashcards'],
  ['pairs', Split, 'Two similar cases. Name what makes the answers different.', 'comparisons'],
  ['speed', Timer, 'Read a definition and type the acronym. No countdown.', 'acronym sprint'],
  ['term', BookOpen, 'Say what an acronym stands for and what it does.', 'term review'],
] as const

export function ReviewMenu({compact = false}: {compact?: boolean}) {
  const waiting = due().length
  const saved = Object.values(state.decks).filter(d => !deckNames[d.mode])
  return <>
    <div className="head recall-head">
      <h2>{compact ? 'Recall practice' : 'Choose a drill'}</h2>
      {compact ? <a href="#memory">See progress</a> : null}
    </div>
    <div className="lines recall-menu">
      {compact && (waiting || state.decks.due) ? <a className="line" href="#cards/due">
        <span>{state.decks.due ? 'Resume review' : `Review ${waiting} due`}<small>Scheduled across all drills</small></span><ArrowRight aria-hidden />
      </a> : null}
      {modes.map(([mode, Icon, desc]) => {
        if (compact && mode === 'term') return null
        const run = state.decks[mode], ready = due(scope(mode)).length
        return <a className="line" key={mode} href={deckHref(mode)}>
          <Icon className="mode-icon" aria-hidden />
          <span>{deckName(mode)}<small>{run ? `Resume · ${count(run.queue.length, 'item')} left` : desc}</small></span>
          {ready ? <small>{ready} due</small> : null}<ChevronRight aria-hidden />
        </a>
      })}
      {saved.map(run => <a className="line" key={run.mode} href={deckHref(run.mode)}>
        <span>Resume {deckName(run.mode)}<small>{run.mode.startsWith('pair-') ? 'What changed?' : 'Flashcards'} · {count(run.queue.length, 'item')} left</small></span>
        <ChevronRight aria-hidden />
      </a>)}
    </div>
  </>
}

function Change({first, now, timed = false}: {first: string; now: string; timed?: boolean}) {
  return <div className="recall-change">
    <div><small>{timed ? 'First correct' : 'First try'}</small><strong>{first}</strong></div>
    <ArrowRight aria-hidden />
    <div><small>Latest retest</small><strong>{now}</strong></div>
  </div>
}

function Speed({mode, stats}: {mode: 'speed' | 'pairs'; stats: ReturnType<typeof summarize>}) {
  if (!stats.timed) return null
  return <div className="speed-result" data-timed={mode === 'speed' ? stats.timed : undefined}
    data-timed-pairs={mode === 'pairs' ? stats.timed : undefined}>
    <div className="head"><h3>{deckName(mode)}</h3>
      <small>{count(stats.timed, mode === 'speed' ? 'acronym' : 'pair')}</small>
    </div>
    <Change timed first={seconds(stats.firstMs!)} now={seconds(stats.nowMs!)} />
  </div>
}

function Evidence() {
  const stats = summarize(records())
  const speed = summarize(records(scope('speed'))), pairs = summarize(records(scope('pairs')))
  const checked = speed.compared + pairs.compared, correct = speed.now + pairs.now
  const self = stats.compared - checked
  return <aside>
    <section data-compared={stats.compared}>
      <h2>Recall after 24 hours</h2>
      {stats.compared ? <>
        <Change first={percent(stats.first, stats.compared)} now={percent(stats.now, stats.compared)} />
        <p>You recalled {stats.now} of {stats.compared} on the retest.
          {stats.gained ? ` You got ${stats.gained} right that you missed the first time.` : ''}
          {stats.lost ? ` You missed ${stats.lost} you knew before.` : ''}</p>
        {checked ? <p className="evidence-line">Checked answers <strong>{correct} / {checked}</strong></p> : null}
        {self ? <p className="evidence-line">Self-rated <strong>{stats.now - correct} / {self}</strong></p> : null}
        <small>Same items on both attempts. Only scheduled reviews at least 24 hours after the last practice count.</small>
      </> : <>
        <p>Try a drill today. Come back when it’s due to see how much you remember.</p>
        <small>We compare the same items after at least 24 hours. Quick retries don’t count.</small>
      </>}
    </section>
    <section>
      <h2>Recall speed</h2>
      {speed.timed || pairs.timed ? <>
        <Speed mode="speed" stats={speed} />
        <Speed mode="pairs" stats={pairs} />
        <small>Median time for the same correct answers, including reading and typing. Interruptions and quick retries don’t count.</small>
      </> : <>
        <p>Get the same acronym or pair of cases right on two separate days to compare your times.</p>
        <small>Time includes reading and typing. You get no extra points for rushing.</small>
      </>}
    </section>
  </aside>
}

function ReviewHistory({record}: {record: Memory}) {
  const trials = record.log?.slice(-5) ?? []
  return <div className="recall-history">
    {trials.length ? trials.map(({at, grade, delayed, ms}, i) =>
      <small key={i} className={grade === 1 ? 'was-missed' : ''}>
        {new Date(at).toLocaleDateString(undefined, {month:'short', day:'numeric'})} · {['', 'Missed', 'Hard', 'Good', 'Easy'][grade]}
        {ms ? ` · ${seconds(ms)}` : ''}{delayed ? ' · Retest' : ''}
      </small>) : <small>Scheduled in an earlier version</small>}
  </div>
}

function StudyRow({id, list}: {id: string; list: ReviewItem[]}) {
  const stats = summarize(records(list)), ready = due(list).length
  const topic = notes[id]
  const soonest = nextDue(list)
  const status = ready ? `${ready} due` : `In ${interval(soonest)}`
  return <details>
    <summary>
      <span><strong>{topic?.title || 'Acronyms'}</strong><small>{stats.compared
        ? `${stats.first}/${stats.compared} first try → ${stats.now}/${stats.compared} on return`
        : `${count(list.length, 'item')} started · Awaiting a retest`}</small></span>
      <small>{status}</small><ChevronRight aria-hidden />
    </summary>
    <div className="recall-items">
      {list.map(item => {
        const record = state.recall[item.key]
        return <div key={item.key}>
          <span>{item.kind === 'card' ? item.front : item.kind === 'pair' ? item.prompt :
            `${item.k} · ${deckName(item.kind)}`}</span>
          <ReviewHistory record={record} />
        </div>
      })}
      {topic ? <div className="actions">
        <a href={`#note/${id}`}>Read lesson</a><a href={`#cards/${id}`}>Flashcards</a>
        <a href={`#cards/pair-${id}`}>What changed?</a>
      </div> : <a href="#glossary">Open glossary</a>}
    </div>
  </details>
}

export function MemoryPage() {
  const waiting = due().length, upcoming = nextDue(), resume = state.decks.due
  const next = modes.find(([mode]) => state.decks[mode]) ??
    modes.find(([mode]) => scope(mode).some(item => !state.recall[item.key]))
  const action = resume || waiting ? '#cards/due' : next ? deckHref(next[0]) : '#drill/quick'
  const title = resume ? 'Resume review' : waiting ? `Review ${Math.min(10, waiting)} due` :
    next ? `${state.decks[next[0]] ? 'Resume' : 'Start'} ${next[3]}` : 'Try five questions'
  const started = items.filter(item => state.recall[item.key])
  const groups = [...course, 'glossary'].map(id => {
    const list = started.filter(item => id === 'glossary' ? item.id.startsWith('term:') : item.id === id)
    const misses = records(list).filter(r => r.log?.at(-1)?.grade === 1).length
    return {id, list, ready: due(list).length, misses}
  }).filter(g => g.list.length).sort((a, b) => b.ready - a.ready || b.misses - a.misses)
  return <div id="memory">
    <Back to="practice" text="Practice" />
    <div className="recall-intro">
      <div><h1>Recall practice</h1>
        <p className="soft">{waiting ? `${count(waiting, 'item')} due. Misses come back sooner.` :
          isFinite(upcoming) ? `You’re caught up. Next review in ${interval(upcoming)}.` :
          'Start with a short round. Your answers decide when each idea comes back.'}</p>
      </div>
      <Primary href={action}>{title}<ArrowRight aria-hidden /></Primary>
    </div>
    <div className="columns">
      <section><ReviewMenu /></section>
      <Evidence />
      <section>
        <h2>By topic</h2>
        {groups.length ? <div className="map recall-map">{groups.map(g => <StudyRow key={g.id} {...g} />)}</div>
          : <p className="soft">After your first answer, open a topic here to see recent attempts and what to revisit.</p>}
      </section>
    </div>
  </div>
}
