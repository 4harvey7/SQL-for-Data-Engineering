import { useMemo, useState } from 'react'
import { projects, showcaseTips } from './data/projects'
import { etlCourses, extraVideos, partNo, partLabel } from './data/courses'
import { useProgress, resetAll, exportProgress, importProgress, fmt } from './store'
import { Bar, Code, Level } from './ui'

// Where this course stands: finished parts and the part to continue with.
function useCourse(course) {
  const prog = useProgress()
  const parts = course.parts
  const lastId = course.slug ? prog.lastEtl?.[course.slug] : prog.last
  const last = parts.find((p) => p.id === lastId) || parts[0]
  return { prog, parts, last, lastPos: prog.pos?.[last.id], doneCount: parts.filter((p) => prog.done?.[p.id]).length }
}

function Hero({ course, eyebrow, title, children, action }) {
  const { parts, last, lastPos, doneCount } = useCourse(course)
  const no = partNo(course, last)
  return (
    <section className="hero card">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p className="lead">{children}</p>
        <div className="hero-actions">
          <a className="btn" href={`#/part/${last.id}`}>
            {doneCount || lastPos || no > 1 ? `Continue Part ${no}${lastPos ? ` at ${fmt(lastPos)}` : ''}` : 'Start Part 1'} →
          </a>
          {action}
        </div>
      </div>
      <div className="hero-progress">
        <b>{doneCount} / {parts.length}</b> parts finished
        <Bar value={doneCount} max={parts.length} />
      </div>
    </section>
  )
}

function PartsGrid({ course }) {
  const { prog, parts } = useCourse(course)
  return (
    <section>
      <h2>All parts</h2>
      <div className="grid">
        {parts.map((p) => {
          const answers = prog.quiz?.[p.id] || {}
          const score = p.quiz.filter((q, i) => answers[i] === q.answer).length
          return (
            <a className={`card part-card ${prog.done?.[p.id] ? 'is-done' : ''}`} href={`#/part/${p.id}`} key={p.id}>
              <div className="part-card-top">
                <span className="num">{partNo(course, p)}</span>
                <span className="muted small">{Math.round((p.end - p.start) / 60)} min</span>
                {prog.done?.[p.id] && <span className="tick" aria-label="finished">✓</span>}
              </div>
              <h3>{p.title}</h3>
              <p className="muted small">{p.chapters.map((c) => c.title).join(' · ')}</p>
              {Object.keys(answers).length > 0 && <p className="small">Quiz: {score}/{p.quiz.length}</p>}
            </a>
          )
        })}
      </div>
    </section>
  )
}

function CourseCard({ course, no }) {
  const { parts, doneCount } = useCourse(course)
  const done = doneCount === parts.length
  return (
    <a className={`card part-card ${done ? 'is-done' : ''}`} href={parts.length > 1 ? `#/etl/${course.slug}` : `#/part/${parts[0].id}`}>
      <div className="part-card-top">
        <span className="num">{no}</span>
        <span className="muted small">{course.length} · {parts.length} {parts.length > 1 ? 'parts' : 'part'}</span>
        {done && <span className="tick" aria-label="finished">✓</span>}
      </div>
      <h3>{course.video.title}</h3>
      <p className="muted small">{course.video.channel}</p>
      <p className="small">{course.about}</p>
      <div className="card-progress small">
        {doneCount} / {parts.length} finished
        <Bar value={doneCount} max={parts.length} />
      </div>
    </a>
  )
}

const CourseCards = () => (
  <div className="grid">{etlCourses.map((c, i) => <CourseCard key={c.slug} course={c} no={i + 1} />)}</div>
)

export function Home({ course }) {
  const parts = course.parts
  const hours = Math.round((parts.at(-1).end - parts[0].start) / 360) / 10

  return (
    <div className="home">
      <Hero
        course={course} title="Learn SQL for Data Engineering"
        eyebrow={`Free course · ${hours} hours · split into ${parts.length} parts of about 1 hour`}
        action={<a className="btn ghost" href="#/projects">See resume projects</a>}
      >
        Watch one part a day. After each part: read the notes, take the quiz and do the Easy, Medium and Hard activities.
        Forgot something later? Use the search bar at the top.
      </Hero>

      <section>
        <h2>How to use this site</h2>
        <ol className="how">
          <li><b>Setup tab</b><span>Install what the part needs before you watch.</span></li>
          <li><b>Watch</b><span>About 1 hour. Stop any time, your place is saved.</span></li>
          <li><b>Lecture notes</b><span>Read the short notes. Click ▶ to re-watch a topic.</span></li>
          <li><b>Quiz</b><span>5–6 quick questions to check you understood.</span></li>
          <li><b>Activities</b><span>Easy → Medium → Hard. Try first, then look at the hint.</span></li>
          <li><b>Projects</b><span>Build the resume projects so companies can see your skills.</span></li>
        </ol>
      </section>

      <PartsGrid course={course} />

      <section>
        <h2>Next: learn ETL and ELT</h2>
        <CourseCards />
      </section>

      <Backup />
    </div>
  )
}

export function EtlHome() {
  return (
    <div>
      <h1>ETL and ELT videos</h1>
      <p className="lead">Do these after the SQL course, in this order. Each one has notes, a dictionary, quizzes and activities.</p>
      <CourseCards />
      <section>
        <h2>Extra videos</h2>
        <p className="muted">Optional. These open on YouTube and have no notes or quizzes here.</p>
        <div className="grid">
          {extraVideos.map((v) => (
            <a className="card part-card" key={v.id} href={`https://www.youtube.com/watch?v=${v.id}`} target="_blank" rel="noopener noreferrer">
              <span className="muted small">{v.length}</span>
              <h3>{v.title} ↗</h3>
              <p className="muted small">{v.channel}</p>
              <p className="small">{v.about}</p>
            </a>
          ))}
        </div>
      </section>
    </div>
  )
}

export function CoursePage({ course }) {
  return (
    <div className="home">
      <Hero
        course={course} title={course.video.title}
        eyebrow={`${course.video.channel} · ${course.length} · split into ${course.parts.length} parts`}
        action={<a className="btn ghost" href="#/etl">All ETL videos</a>}
      >
        {course.about}
      </Hero>
      {course.note && <blockquote><b>Good to know:</b> {course.note}</blockquote>}
      <PartsGrid course={course} />
      {course.code && (
        <p className="muted small">
          Project code: <a href={course.code.url} target="_blank" rel="noopener noreferrer">{course.code.label}</a>. {course.code.credit}
        </p>
      )}
    </div>
  )
}

function Backup() {
  const [msg, setMsg] = useState('')
  const download = () => {
    const url = URL.createObjectURL(new Blob([exportProgress()], { type: 'application/json' }))
    const a = Object.assign(document.createElement('a'), { href: url, download: `sql-de-progress-${new Date().toISOString().slice(0, 10)}.json` })
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
    setMsg('Saved. Keep the file somewhere safe, like Google Drive.')
  }
  const load = async (e) => {
    const file = e.target.files[0]
    e.target.value = ''
    if (!file) return
    if (file.size > 1_000_000) return setMsg('That file is too big to be a progress file.')
    if (!confirm('Replace the progress on this device with the progress in this file?')) return
    try { importProgress(await file.text()); setMsg('Progress loaded ✓') }
    catch (err) { setMsg(err instanceof SyntaxError ? 'That file is broken or not a progress file.' : err.message) }
  }
  return (
    <section className="card backup">
      <div>
        <h3>Backup your progress</h3>
        <p className="muted small">Progress is saved only in this browser. Export a file to keep it safe or to continue on another device.</p>
      </div>
      <div className="backup-actions">
        <button className="btn small" onClick={download}>Export progress</button>
        <label className="btn ghost small">
          Import progress
          <input type="file" accept=".json,application/json" onChange={load} hidden />
        </label>
        <button className="link small" onClick={() => confirm('Reset all your progress on this device?') && (resetAll(), setMsg('Progress reset.'))}>Reset</button>
      </div>
      {msg && <p className="small backup-msg" role="status">{msg}</p>}
    </section>
  )
}

export function Dictionary({ courses }) {
  const all = useMemo(() => {
    const seen = new Map()
    for (const c of courses) for (const p of c.parts) for (const t of p.terms) {
      const k = t.term.toLowerCase()
      const link = { id: p.id, label: partLabel(c, p) }
      if (!seen.has(k)) seen.set(k, { ...t, parts: [link] })
      else if (!seen.get(k).parts.some((x) => x.id === p.id)) seen.get(k).parts.push(link)
    }
    return [...seen.values()].sort((a, b) => a.term.localeCompare(b.term))
  }, [courses])
  const letter = (t) => (/[a-z]/i.test(t.term[0]) ? t.term[0].toUpperCase() : '#')
  const letters = [...new Set(all.map(letter))]

  return (
    <div>
      <h1>Dictionary</h1>
      <p className="lead">Every keyword, function and idea from the courses, A to Z. {all.length} terms.</p>
      <nav className="letters">{letters.map((l) => <a key={l} href={`#/dictionary`} onClick={(e) => { e.preventDefault(); document.getElementById(`l-${l}`)?.scrollIntoView({ behavior: 'smooth' }) }}>{l}</a>)}</nav>
      {letters.map((l) => (
        <section key={l} id={`l-${l}`}>
          <h2 className="letter">{l}</h2>
          <dl className="terms">
            {all.filter((t) => letter(t) === l).map((t) => (
              <div className="card term" key={t.term}>
                <dt>{t.term} <span className="part-links">{t.parts.map(({ id, label }) => <a key={id} href={`#/part/${id}`}>{label}</a>)}</span></dt>
                <dd>{t.meaning}</dd>
                {t.example && <dd><Code>{t.example}</Code></dd>}
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  )
}

export function Projects() {
  const [level, setLevel] = useState('All')
  const list = projects.filter((p) => level === 'All' || p.level === level)
  return (
    <div>
      <h1>Resume projects</h1>
      <p className="lead">
        Projects that match what Philippine data engineer job posts ask for: SQL, Python, ETL, data modeling, Azure, Airflow and dbt.
        Start with the 2 projects from the video, then pick 1 Easy, 1 Medium and 1 Hard.
      </p>
      <div className="filters">
        {['All', 'Easy', 'Medium', 'Hard'].map((l) => (
          <button key={l} className={`chip ${level === l ? 'on' : ''}`} onClick={() => setLevel(l)}>{l}</button>
        ))}
      </div>
      <div className="projects">
        {list.map((p) => (
          <article className="card project" key={p.title}>
            <div className="note-head">
              <h3><Level level={p.level} /> {p.title}</h3>
              {p.fromVideo && <span className="badge">From the video · Parts {p.parts.join(', ')}</span>}
            </div>
            <p><b>Why companies like it:</b> {p.why}</p>
            <div className="tags">{p.skills.map((s) => <span key={s} className="tag">{s}</span>)}</div>
            <h4>Steps</h4>
            <ol className="steps">{p.steps.map((s, i) => <li key={i}>{s}</li>)}</ol>
            <h4>Put this on your resume</h4>
            <blockquote>{p.resume}</blockquote>
            {p.learn && (
              <>
                <h4>Learn the extra tools</h4>
                <ul>{p.learn.map(([t, u]) => <li key={u}><a href={u} target="_blank" rel="noopener noreferrer">{t}</a></li>)}</ul>
              </>
            )}
          </article>
        ))}
      </div>
      <section className="card">
        <h3>How to show your projects</h3>
        <ul>{showcaseTips.map((t) => <li key={t}>{t}</li>)}</ul>
      </section>
    </div>
  )
}

export function Search({ courses, q, onPick }) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean)
  const hit = (text) => words.every((w) => text.includes(w))
  const results = useMemo(() => {
    const terms = [], notes = []
    for (const c of courses) for (const p of c.parts) {
      const label = partLabel(c, p)
      for (const t of p.terms) {
        const text = `${t.term} ${t.meaning} ${t.example}`.toLowerCase()
        if (hit(text)) terms.push({ p, label, t, rank: t.term.toLowerCase().includes(words.join(' ')) ? 0 : 1 })
      }
      for (const s of p.sections) {
        const head = s.title.toLowerCase()
        if (hit(`${head} ${s.body.join(' ')} ${s.code}`.toLowerCase())) notes.push({ p, label, s, rank: hit(head) ? 0 : 1 })
      }
    }
    return { terms: terms.sort((a, b) => a.rank - b.rank).slice(0, 8), notes: notes.sort((a, b) => a.rank - b.rank).slice(0, 25) }
  }, [q]) // eslint-disable-line react-hooks/exhaustive-deps

  const none = !results.terms.length && !results.notes.length
  return (
    <div className="search-panel" role="region" aria-label="Search results">
      {none && <p className="muted">Nothing found for “{q}”. Try a shorter word, like “join” or “group”.</p>}
      {results.terms.length > 0 && <h4>Dictionary</h4>}
      {results.terms.map(({ p, label, t }, i) => (
        <a key={`t${i}`} className="result" href={`#/part/${p.id}`} onClick={onPick}>
          <b>{t.term}</b> <span className="muted small">{label}</span>
          <span className="snippet">{t.meaning}</span>
        </a>
      ))}
      {results.notes.length > 0 && <h4>Lecture notes</h4>}
      {results.notes.map(({ p, label, s }, i) => (
        <a key={`n${i}`} className="result" href={`#/part/${p.id}/${s.time}`} onClick={onPick}>
          <b>{s.title}</b> <span className="muted small">{label} · ▶ {fmt(s.time)}</span>
          <span className="snippet">{s.body[0]}</span>
        </a>
      ))}
    </div>
  )
}
