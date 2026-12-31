import { useEffect, useState } from 'react'
import { courses, sqlCourse, etlCourses } from './data/courses'
import PartPage from './PartPage'
import { Home, EtlHome, CoursePage, Dictionary, Projects, Search } from './pages'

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
    const course = courses.find((c) => c.parts.some((x) => String(x.id) === a))
    const p = course?.parts.find((x) => String(x.id) === a)
    view = p ? <PartPage key={p.id} course={course} part={p} t={b ? Number(b) : undefined} /> : <p>Part not found.</p>
  } else if (page === 'dictionary') view = <Dictionary courses={courses} />
  else if (page === 'etl') {
    const course = etlCourses.find((c) => c.slug === a)
    view = course ? <CoursePage key={a} course={course} /> : <EtlHome />
  }
  else if (page === 'projects') view = <Projects />
  else view = <Home course={sqlCourse} />

  const nav = (to, label) => <a href={to} className={(page || '') === to.slice(2) ? 'on' : ''}>{label}</a>

  return (
    <>
      <header className="top">
        <div className="top-inner">
          <a href="#/" className="brand"><span className="logo">SQL</span> for Data Engineering</a>
          <nav>{nav('#/', 'Lessons')}{nav('#/etl', 'ETL')}{nav('#/dictionary', 'Dictionary')}{nav('#/projects', 'Projects')}</nav>
          <div className="search">
            <input
              type="search" value={q} onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === 'Escape' && setQ('')}
              placeholder="Search what you forgot… e.g. left join, CTE, git push" aria-label="Search the notes"
            />
            {q.trim() && <Search courses={courses} q={q.trim()} onPick={() => setQ('')} />}
          </div>
        </div>
      </header>
      <main>{view}</main>
      <footer className="muted small">
        Notes, quizzes and activities are based on{' '}
        {courses.map((c, i) => (
          <span key={c.video.id}>{i > 0 && ', '}<a href={c.video.url} target="_blank" rel="noopener noreferrer">{c.video.title} by {c.video.channel}</a></span>
        ))}.
        The videos belong to their creators. Your progress is saved only in this browser.
      </footer>
    </>
  )
}
