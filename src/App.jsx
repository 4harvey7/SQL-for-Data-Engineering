import { useEffect, useState } from 'react'
import course from './data/course.json'
import PartPage from './PartPage'
import { Home, Dictionary, Projects, Search } from './pages'

function useHash() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const f = () => setHash(location.hash)
    addEventListener('hashchange', f)
    return () => removeEventListener('hashchange', f)
  }, [])
  return hash
}

export default function App() {
  const hash = useHash()
  const [q, setQ] = useState('')
  const [, page, a, b] = hash.split('/')
  const pageKey = `${page}/${a}`
  useEffect(() => { window.scrollTo(0, 0) }, [pageKey])

  let view
  if (page === 'part') {
    const p = course.parts.find((x) => x.id === Number(a))
    view = p ? <PartPage key={p.id} course={course} part={p} t={b ? Number(b) : undefined} /> : <p>Part not found.</p>
  } else if (page === 'dictionary') view = <Dictionary course={course} />
  else if (page === 'projects') view = <Projects />
  else view = <Home course={course} />

  const nav = (to, label) => <a href={to} className={(page || '') === to.slice(2) ? 'on' : ''}>{label}</a>

  return (
    <>
      <header className="top">
        <div className="top-inner">
          <a href="#/" className="brand"><span className="logo">SQL</span> for Data Engineering</a>
          <nav>{nav('#/', 'Lessons')}{nav('#/dictionary', 'Dictionary')}{nav('#/projects', 'Projects')}</nav>
          <div className="search">
            <input
              type="search" value={q} onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && setQ('')}
              placeholder="Search what you forgot… e.g. left join, CTE, git push" aria-label="Search the notes"
            />
            {q.trim() && <Search course={course} q={q.trim()} onPick={() => setQ('')} />}
          </div>
        </div>
      </header>
      <main>{view}</main>
      <footer className="muted small">
        Notes, quizzes and activities are based on{' '}
        <a href={course.video.url} target="_blank" rel="noopener noreferrer">{course.video.title} by {course.video.channel}</a>.
        The video belongs to its creator. Your progress is saved only in this browser.
      </footer>
    </>
  )
}
