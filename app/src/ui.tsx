import { useEffect, type ComponentProps, type ReactNode } from 'react'
import { ArrowLeft, Check, X } from 'lucide-react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Progress } from '@/components/ui/progress'
import { art, levelNames, type Level, type Question } from '@/study/model'

/** Inline **bold** and `code` from the question bank. */
export function Fmt({text}: {text: string}) {
  return <>{text.split(/(\*\*.+?\*\*|`[^`]+`)/g).map((part, i) =>
    part.startsWith('**') ? <strong key={i}>{part.slice(2, -2)}</strong> :
      part.startsWith('`') ? <code key={i}>{part.slice(1, -1)}</code> : part)}</>
}

/** Data moving along the lines of the network drawing, toward the shield. Coordinates match lookout.webp. */
const wires = ['M202 212L301 270L310 293L374 331', 'M805 184L657 270L649 293L585 331', 'M176 564L294 495L302 480L414 414', 'M767 555L665 495L657 480L543 414']
function Network() {
  return <div className="scene network"><img className="ink" src={art.lookout} alt="" />
    <svg viewBox="0 0 1024 717" aria-hidden>{wires.map((d, i) => <g key={i}>
      <circle r="5" className="packet" style={{offsetPath: `path("${d}")`, animationDelay: `${i * -1.3}s`}} />
      <circle r="3.5" className="packet" style={{offsetPath: `path("${d}")`, animationDelay: `${i * -1.3 - 2.6}s`}} />
    </g>)}<path className="guard" d="M426 367Q458 363 479 347Q500 363 532 367L533 400Q530 452 479 482Q428 452 425 400Z" /></svg></div>
}
export function Art({name, className = 'scene'}: {name: string; className?: string}) {
  if (name === 'lookout' && className === 'scene') return <Network />
  return <img className={`ink ${className}`} src={art[name]} alt="" />
}

type ButtonProps = Omit<ComponentProps<typeof GlassButton>, 'asChild'> & {href?: string}
/** The one thing to do next. Solid colour, so there is never a question about where to click. */
export function Primary({href, children, className = '', ...props}: ButtonProps) {
  const look = `primary bg-[#1b6a9c] text-white dark:bg-[#6fb9e6] dark:text-[#0b1a24] ${className}`
  return href
    ? <GlassButton asChild material="tinted" size="lg" className={look}><a href={href}>{children}</a></GlassButton>
    : <GlassButton material="tinted" size="lg" className={look} {...props}>{children}</GlassButton>
}
export function Secondary({href, children, className = '', ...props}: ButtonProps) {
  return href
    ? <GlassButton asChild size="lg" className={className}><a href={href}>{children}</a></GlassButton>
    : <GlassButton size="lg" className={className} {...props}>{children}</GlassButton>
}

export function Back({to, text}: {to: string; text: string}) {
  return <a className="back" href={`#${to}`}><ArrowLeft aria-hidden />{text}</a>
}
export function Meter({label, n, d}: {label: string; n: number; d: number}) {
  return <div className="meter"><div><span>{label}</span><span>{n} / {d}</span></div><Progress className="h-1.5" value={d ? n / d * 100 : 0} /></div>
}
export function LevelTag({level, score}: {level: Level; score?: number}) {
  return <span className={`level ${level}`}>{levelNames[level]}{score !== undefined && level !== 'new' ? ` · ${Math.round(score * 100)}%` : ''}</span>
}
export function LevelBar({counts}: {counts: Record<Level, number>}) {
  const order: Level[] = ['strong', 'close', 'weak', 'new']
  return <div className="levelbar" role="img" aria-label={order.map(l => `${counts[l]} ${levelNames[l]}`).join(', ')}>
    {order.map(l => counts[l] ? <i key={l} className={l} style={{flexGrow: counts[l]}} /> : null)}
  </div>
}
export function Hero({image, kicker, title, children, className = ''}: {image: string; kicker: ReactNode; title: string; children: ReactNode; className?: string}) {
  return <section className={`hero ${className}`}>
    <div><p className="kicker">{kicker}</p><h1>{title}</h1>{children}</div>
    <Art name={image} />
  </section>
}

export function Options({q, chosen, reveal, onPick}: {q: Question; chosen?: number; reveal: boolean; onPick: (i: number) => void}) {
  return <div className="options">{q.options.map((option, j) => {
    const state = reveal ? (j === q.answer ? 'right' : chosen === j ? 'wrong' : 'rest') : chosen === j ? 'selected' : ''
    return <button key={j} className={`choice ${state}`} data-option={j} aria-pressed={chosen === j} disabled={reveal} onClick={() => onPick(j)}>
      <b>{state === 'right' ? <Check aria-label="Correct answer" /> : state === 'wrong' ? <X aria-label="Your answer" /> : 'ABCD'[j]}</b>
      <span><Fmt text={option} />{state === 'wrong' && q.not[j] ? <small className="whynot"><Fmt text={q.not[j]} /></small> : null}</span>
    </button>
  })}</div>
}
/** Always green: this is the part to remember, whether or not the answer was right. */
export function Feedback({q, chosen, children}: {q: Question; chosen: number; children?: ReactNode}) {
  const ok = chosen === q.answer
  const others = q.options.map((_, j) => j).filter(j => j !== q.answer && j !== chosen && q.not[j])
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById('feedback')?.scrollIntoView({block: 'nearest', behavior: calm ? 'auto' : 'smooth'})
  }, [])
  return <div id="feedback" role="status">
      <h3>{ok ? 'Correct' : <>The answer is {'ABCD'[q.answer]}: <Fmt text={q.options[q.answer]} /></>}</h3>
      <p><Fmt text={q.why} /></p>
      {others.length ? <details><summary>{ok ? 'Why not the others?' : 'Why not the other two?'}</summary><ul>{others.map(j => <li key={j}><strong><Fmt text={q.options[j]} />.</strong> <Fmt text={q.not[j]} /></li>)}</ul></details> : null}
      {children}
  </div>
}
