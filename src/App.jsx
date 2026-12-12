import { useEffect, useMemo, useState } from 'react'
import { Search, RotateCcw, Trophy, Flame } from 'lucide-react'
import confetti from 'canvas-confetti'
import { PLAYERS, FLAGS, POS } from './data.js'

const MAX = 6
const LEVELS = [
  { id: 1, name: 'Oson', hint: 'Dunyo yulduzlari' },
  { id: 2, name: "O'rtacha", hint: 'Taniqli, lekin qiyinroq' },
  { id: 3, name: 'Qiyin', hint: 'Faqat bilimdonlar uchun' },
]
const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const empty = { score: 0, streak: 0, best: 0 }
const loadStats = () => {
  try { return JSON.parse(localStorage.getItem('fd-stats')) || empty } catch { return empty }
}
const pick = (level, skip) => {
  const pool = PLAYERS.filter((p) => p.tier === level && p.name !== skip)
  return pool[Math.floor(Math.random() * pool.length)]
}

export default function App() {
  const [level, setLevel] = useState(1)
  const [target, setTarget] = useState(() => pick(1))
  const [wrongs, setWrongs] = useState([])
  const [status, setStatus] = useState('play')
  const [query, setQuery] = useState('')
  const [stats, setStats] = useState(loadStats)

  useEffect(() => {
    try { localStorage.setItem('fd-stats', JSON.stringify(stats)) } catch {}
  }, [stats])

  const step = status === 'play' ? Math.min(wrongs.length, MAX - 1) : MAX - 1
  const n = target.clubs.length
  const trail = status === 'play' ? Math.min(n, 1 + Math.ceil((step * (n - 1)) / (MAX - 1))) : n

  const matches = useMemo(() => {
    const q = norm(query.trim())
    if (!q) return []
    return PLAYERS.filter((p) => !wrongs.includes(p.name) && norm(p.name).includes(q)).slice(0, 6)
  }, [query, wrongs])

  const next = (lv = level) => {
    setTarget(pick(lv, target.name)); setWrongs([]); setStatus('play'); setQuery('')
  }
  const changeLevel = (lv) => { setLevel(lv); next(lv) }

  const guess = (name) => {
    if (status !== 'play') return
    setQuery('')
    if (name === target.name) {
      const pts = (MAX - wrongs.length) * level
      setStatus('won')
      setStats((s) => ({ score: s.score + pts, streak: s.streak + 1, best: Math.max(s.best, s.streak + 1) }))
      confetti({ particleCount: 120, spread: 75, origin: { y: 0.7 } })
      return
    }
    const w = [...wrongs, name]
    setWrongs(w)
    if (w.length >= MAX) { setStatus('lost'); setStats((s) => ({ ...s, streak: 0 })) }
  }

  return (
    <main className="app">
      <header className="top">
        <h1>Football Detective</h1>
        <div className="stats" aria-label="Natijalar">
          <span><Trophy size={16} /> {stats.score}</span>
          <span><Flame size={16} /> {stats.streak}</span>
        </div>
      </header>

      <nav className="levels" aria-label="Daraja">
        {LEVELS.map((l) => (
          <button key={l.id} className={l.id === level ? 'on' : ''} onClick={() => changeLevel(l.id)}>
            <b>{l.name}</b><small>{l.hint}</small>
          </button>
        ))}
      </nav>

      <section className="file">
        <p className="case">Ish №{PLAYERS.indexOf(target) + 1} · {MAX - wrongs.length} ta urinish qoldi</p>
        <div className="cards" aria-hidden="true">
          {Array.from({ length: MAX }, (_, i) => (
            <i key={i} className={i < wrongs.length ? (i === MAX - 1 ? 'red' : 'yellow') : ''} />
          ))}
        </div>

        <dl className="facts">
          <div><dt>Pozitsiya</dt><dd>{POS[target.pos]}</dd></div>
          <div className={step < 1 ? 'locked' : ''}><dt>Davlat</dt><dd>{step >= 1 ? `${FLAGS[target.nat] || ''} ${target.nat}` : '???'}</dd></div>
          <div className={step < 2 ? 'locked' : ''}><dt>Tug'ilgan yil</dt><dd>{step >= 2 ? target.born : '????'}</dd></div>
        </dl>

        <ol className="trail" aria-label="Karyera yo'li">
          {target.clubs.map((c, i) => (
            <li key={i} className={i < trail ? 'seen' : ''}>{i < trail ? c : '?'}</li>
          ))}
        </ol>

        {status === 'play' ? (
          <div className="guess">
            <label className="field">
              <Search size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && matches[0] && guess(matches[0].name)}
                placeholder="Futbolchi ismini yozing"
                autoComplete="off"
                aria-label="Futbolchi ismi"
              />
            </label>
            {matches.length > 0 && (
              <ul className="sugg">
                {matches.map((p) => (
                  <li key={p.name}><button onClick={() => guess(p.name)}>{p.name}</button></li>
                ))}
              </ul>
            )}
            {wrongs.length > 0 && <p className="miss">Noto'g'ri: {wrongs.join(', ')}</p>}
          </div>
        ) : (
          <div className={`result ${status}`} role="status">
            <h2>{status === 'won' ? 'Topdingiz!' : 'Ish yopildi'}</h2>
            <p><b>{target.name}</b> {FLAGS[target.nat]}</p>
            <button className="cta" onClick={() => next()}><RotateCcw size={18} /> Keyingi ish</button>
          </div>
        )}
      </section>
      <footer>Ma'lumotlar o'zgarishi mumkin. Eng yaxshi seriya: {stats.best}</footer>
    </main>
  )
}
