import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { BookOpen, Flame, FlaskConical, GraduationCap, Moon, ShieldCheck, Sun, Target } from 'lucide-react'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlossaryPage } from '@/screens/glossary'
import { CasePage, LabPage, TaskPage } from '@/screens/lab'
import { LearnPage, NotePage, PretestPage } from '@/screens/learn'
import { PracticePage, QuizPage, ScorePage } from '@/screens/practice'
import { CardsPage } from '@/screens/cards'
import { MemoryPage } from '@/screens/memory'
import { cases, count, examTasks, getVersion, notes, rank, storageWarning, streak, subscribe } from '@/study/model'

const themeKey = 'sy0801.theme'
function useTheme() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem(themeKey) !== 'light' } catch { return true }
  })
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    try { localStorage.setItem(themeKey, dark ? 'dark' : 'light') } catch { /* the theme just resets next time */ }
  }, [dark])
  return [dark, () => setDark(d => !d)] as const
}

function go(hash: string) { location.hash = hash }

const tabs = [
  {value: 'learn', label: 'Learn', icon: <GraduationCap />},
  {value: 'practice', label: 'Practice', icon: <Target />},
  {value: 'lab', label: 'Lab', icon: <FlaskConical />},
  {value: 'glossary', label: 'Glossary', icon: <BookOpen />},
] as const
const sections: Record<string, string> = {note: 'learn', pretest: 'learn', score: 'practice', drill: 'practice', cards: 'practice', memory: 'practice', task: 'lab'}

/** The screen for a route. `focus` screens hide the tab bar: one question, one decision. */
function screen(view: string, id: string | undefined): {page: ReactNode; focus?: boolean} {
  if (view === 'note' && id && Object.hasOwn(notes, id)) return {page: <NotePage key={id} id={id} />}
  if (view === 'pretest' && id) return {page: <PretestPage key={id} id={id} />, focus: true}
  if (view === 'practice') return {page: <PracticePage />}
  if (view === 'memory') return {page: <MemoryPage />}
  if (view === 'drill' && id) return {page: <QuizPage key={id} mode={id} />, focus: true}
  if (view === 'score' && id) return {page: <ScorePage index={+id} />}
  if (view === 'cards') return {page: <CardsPage key={id} mode={id || 'all'} />, focus: true}
  if (view === 'task' && id && examTasks[+id]) return {page: <TaskPage key={id} index={+id} />, focus: true}
  if (view === 'lab') return {page: id && cases[+id] ? <CasePage key={id} index={+id} /> : <LabPage />}
  if (view === 'glossary') return id === 'drill' ? {page: <CardsPage mode="term" />, focus: true} : {page: <GlossaryPage />}
  return {page: <LearnPage />}
}

export default function StudyApp() {
  const [route, setRoute] = useState(() => location.hash.slice(1) || 'learn')
  const [dark, toggleTheme] = useTheme()
  const main = useRef<HTMLElement>(null)
  useSyncExternalStore(subscribe, getVersion)
  // A short relearning step can become due while the learner is looking at the map.
  const [, tick] = useState(0)
  useEffect(() => {
    if (!/^(learn|memory|practice|cards|glossary)\b/.test(route)) return
    const update = () => tick(n => n + 1)
    const id = setInterval(update, 30_000)
    addEventListener('focus', update)
    return () => { clearInterval(id); removeEventListener('focus', update) }
  }, [route])
  useEffect(() => {
    const onHash = () => setRoute(location.hash.slice(1) || 'learn')
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest('input,textarea,select,[contenteditable]')) return
      const shortcut = /^[1-4]$/.test(e.key) ? `[data-option="${Number(e.key) - 1}"],[data-grade="${e.key}"]` : e.key.toLowerCase() === 'g' ? '[data-guess]' : e.code === 'Space' ? '[data-reveal]' : null
      const button = shortcut ? document.querySelector<HTMLButtonElement>(shortcut) : null
      if (button && !button.disabled) { e.preventDefault(); button.click() }
    }
    addEventListener('hashchange', onHash)
    addEventListener('keydown', onKey)
    return () => { removeEventListener('hashchange', onHash); removeEventListener('keydown', onKey) }
  }, [])
  useEffect(() => {
    document.title = (main.current?.querySelector('h1')?.textContent || 'Practice') + ' · Security+ SY0-801'
    if (!main.current?.contains(document.activeElement)) main.current?.focus({preventScroll: true})
    scrollTo(0, 0)
  }, [route])
  const [view, id] = route.split('/')
  const {page, focus} = screen(view, id)
  const section = (sections[view] || (tabs.some(t => t.value === view) ? view : 'learn')) as typeof tabs[number]['value']
  return <>
    <header><div className="wrap">
      <a href="#learn" className="brand"><ShieldCheck aria-hidden />Security+</a>
      <a className="rank" href="#practice">{rank().title}<small>{rank().now.toLocaleString()} XP</small></a>
      {streak() ? <span className="streak"><Flame aria-hidden />{count(streak(), 'day')}</span> : null}
      <button className="theme" onClick={toggleTheme} aria-label={dark ? 'Use light mode' : 'Use dark mode'}>{dark ? <Sun /> : <Moon />}</button>
    </div></header>
    {storageWarning ? <p id="notice" role="status" className="wrap">Your browser is blocking storage. You can study, but progress may not survive a reload.</p> : null}
    <main ref={main} tabIndex={-1} className="wrap" data-route={route}>{page}</main>
    {focus ? null : <>
      <footer className="wrap"><span>SY0-801 V8 · Independent study bank. Progress stays on this device.</span><a href="PROGRESS.md" target="_blank">Coverage</a><a href="SOURCES.md" target="_blank">Sources</a></footer>
      <GlassTabBar aria-label="Study tools" value={section} onValueChange={go} items={tabs} className="study-tabs">
        {tabs.map(tab => <GlassTabBarPanel key={tab.value} value={tab.value} className="sr-only">{tab.label}</GlassTabBarPanel>)}
      </GlassTabBar>
    </>}
  </>
}
