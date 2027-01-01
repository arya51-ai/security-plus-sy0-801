import { useState } from 'react'
import { ArrowRight, Search } from 'lucide-react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { Hero, Primary, Secondary } from '@/ui'
import { state, terms } from '@/study/model'

export function GlossaryPage() {
  const [query, setQuery] = useState('')
  const [letter, setLetter] = useState('')
  const letters = [...new Set(terms.map(t => t.k[0].toUpperCase()))]
  const text = query.trim().toLowerCase()
  const rows = terms.filter(t => (!letter || t.k[0].toUpperCase() === letter) && `${t.k} ${t.name} ${t.def} ${t.cue}`.toLowerCase().includes(text))
  return <>
    <Hero image="shelf" kicker="Glossary" title={`${terms.length} acronyms, in plain words.`}>
      <p>Explain eight terms aloud, or read the definitions and type the acronyms.</p>
      <div className="actions">
        <Primary href="#glossary/drill">{state.decks.term ? 'Resume terms' : 'Practice 8 terms'}<ArrowRight aria-hidden /></Primary>
        <Secondary href="#cards/speed">{state.decks.speed ? 'Resume sprint' : 'Acronym sprint'}</Secondary>
      </div>
    </Hero>
    <GlassInput id="term" size="lg" className="w-full" type="search" start={<Search aria-hidden />} aria-label="Find a term" placeholder="Search by acronym or meaning" value={query} onValueChange={setQuery} />
    <div className="jumps" id="letters">{['', ...letters].map(l => <button key={l} className={`chip ${letter === l ? 'selected' : ''}`} aria-pressed={letter === l} data-letter={l} onClick={() => setLetter(l)}>{l || 'All'}</button>)}</div>
    <div className="terms" id="terms">{rows.map(t => <article key={t.k}><h3>{t.k}</h3><div><strong>{t.name}</strong><p>{t.def}</p><small>{t.cue}</small></div></article>)}{rows.length ? null : <p className="soft">No match. Try a shorter word.</p>}</div>
  </>
}
