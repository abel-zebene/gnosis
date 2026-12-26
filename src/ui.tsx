import { Moon, Sun, Search } from 'lucide-react'
import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Link, NavLink, useNavigate, useSearchParams, useLocation } from 'react-router-dom'
import { GRADES, streamLabel, type Book } from './data'

function ThemeToggle() {
  const [theme, setTheme] = useState(document.documentElement.dataset.theme)
  const dark = theme === 'dark'
  const toggle = () => {
    const next = dark ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('gnosis-theme', next) } catch { /* storage blocked */ }
    setTheme(next)
  }
  return <button className="btn" onClick={toggle} aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}>{dark ? <Sun size={20} /> : <Moon size={20} />}</button>
}

function SearchForm() {
  const current = useSearchParams()[0].get('q') ?? ''
  const go = useNavigate()
  const [q, setQ] = useState(current)
  useEffect(() => setQ(current), [current])
  const submit = (e: FormEvent) => { e.preventDefault(); go(`/search?q=${encodeURIComponent(q.trim())}`) }
  return (
    <form role="search" onSubmit={submit} className="flex w-full min-w-0 gap-2">
      <label htmlFor="q" className="sr-only">Search by subject, grade or unit</label>
      <input id="q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Subject, grade or unit" className="min-h-11 w-full min-w-0 rounded-md border border-line bg-bg px-3" />
      <button className="btn" aria-label="Search"><Search size={20} /></button>
    </form>
  )
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <div className="flex min-h-dvh flex-col">
      <header className="sticky top-0 z-10 border-b-4 border-wood bg-surface">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-2 px-4 py-2">
          <Link to="/" className="flex min-h-11 items-center font-display text-2xl font-bold">Gnosis</Link>
          <nav aria-label="Grades" className="order-1 flex w-full gap-1 sm:order-none sm:ml-4 sm:w-auto">
            {GRADES.map((g) => <NavLink key={g} to={`/grade/${g}`} className="btn flex-1">{g}<span className="sr-only"> (Grade)</span></NavLink>)}
          </nav>
          <div className="ml-auto lg:order-3 lg:ml-0"><ThemeToggle /></div>
          <div className="order-2 w-full lg:ml-auto lg:w-72"><SearchForm /></div>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">{children}</main>
      <footer className="border-t border-line px-4 py-6 text-center text-muted">Gnosis only links to official files and does not republish them.</footer>
    </div>
  )
}

export function Shelf({ items }: { items: Book[] }) {
  return (
    <ul className="shelf">
      {items.map((b) => (
        <li key={b.id} className="flex">
          <Link to={`/book/${b.id}`} className="book w-full">
            <img src={b.cover} alt="" loading="lazy" className="mb-3 aspect-[3/4] w-full rounded-r-md object-cover shadow-lg" />
            <h2 className="m-0! text-xl!">{b.subject}</h2>
            <p className="text-sm font-semibold text-crimson">Grade {b.grade}, {streamLabel[b.stream]}</p>
            <p className="text-muted">{b.blurb}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
