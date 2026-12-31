import { useEffect, useMemo, useState } from 'react'
import Player from './Player'
import { Code, Level } from './ui'
import { partNo } from './data/courses'
import { useProgress, setLast, setDone, setAnswer, resetQuiz, toggle, fmt } from './store'

const TABS = [['setup', 'Setup'], ['notes', 'Lecture notes'], ['terms', 'Dictionary'], ['quiz', 'Quiz'], ['activities', 'Activities']]

export default function PartPage({ course, part, t }) {
  const prog = useProgress()
  const [tab, setTab] = useState('notes')
  const [seek, setSeek] = useState(null)
  const total = course.parts.length
  const no = partNo(course, part)
  const prev = course.parts[no - 2]
  const next = course.parts[no]

  // where to start: a link with a time, else where you stopped, else the start of the part
  const startAt = useMemo(() => {
    const s = t ?? prog.pos?.[part.id] ?? part.start
    return s >= part.start && s < part.end - 10 ? Math.floor(s) : part.start
  }, [part.id]) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { setLast(part.id) }, [part.id])
  useEffect(() => { if (t != null) setSeek({ t }) }, [t])

  const jump = (sec) => {
    setSeek({ t: sec })
    document.querySelector('.video')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
  const done = !!prog.done?.[part.id]
  const answers = prog.quiz?.[part.id] || {}
  const score = part.quiz.filter((q, i) => answers[i] === q.answer).length

  return (
    <div className="part-layout">
      <div className="part-main">
        <div className="part-head">
          {course.slug && <p className="small"><a href={total > 1 ? `#/etl/${course.slug}` : '#/etl'}>← {total > 1 ? course.video.title : 'ETL videos'}</a></p>}
          <span className="eyebrow">Part {no} of {total} · {Math.round((part.end - part.start) / 60)} min · video {fmt(part.start)}–{fmt(part.end)}</span>
          <h1>{part.title}</h1>
          <p className="lead">{part.summary}</p>
        </div>

        <Player videoId={course.video.id} part={part} startAt={startAt} seek={seek} />

        <div className="part-actions">
          {prev ? <a className="btn ghost" href={`#/part/${prev.id}`}>← Part {no - 1}</a> : <span />}
          <button className={`btn ${done ? 'done' : ''}`} onClick={() => setDone(part.id, !done)}>
            {done ? '✓ Finished' : 'Mark as finished'}
          </button>
          {next ? <a className="btn ghost" href={`#/part/${next.id}`}>Part {no + 1} →</a> : <span />}
        </div>

        <div className="tabs" role="tablist">
          {TABS.map(([k, label]) => (
            <button key={k} role="tab" aria-selected={tab === k} className={tab === k ? 'on' : ''} onClick={() => setTab(k)}>
              {label}
              {k === 'quiz' && <small>{score}/{part.quiz.length}</small>}
            </button>
          ))}
        </div>

        {tab === 'setup' && <Setup part={part} />}
        {tab === 'notes' && <Notes part={part} jump={jump} />}
        {tab === 'terms' && <Terms part={part} />}
        {tab === 'quiz' && <Quiz part={part} answers={answers} score={score} />}
        {tab === 'activities' && <Activities part={part} prog={prog} />}
      </div>

      <aside className="part-side">
        <div className="card side-card">
          <h3>Chapters in this part</h3>
          <ol className="chapters">
            {part.chapters.map((c) => (
              <li key={c.start}>
                <button onClick={() => jump(c.start)}><span className="time">{fmt(c.start)}</span>{c.title}</button>
              </li>
            ))}
          </ol>
          <p className="muted small">Your place in the video is saved automatically. Close the tab and come back any time.</p>
        </div>
      </aside>
    </div>
  )
}

function Setup({ part }) {
  if (!part.setup?.length) return <p className="card muted">Nothing new to install for this part. Keep using the same tools as before.</p>
  return (
    <div className="card">
      <h3>Before you start this part</h3>
      <ol className="steps">{part.setup.map((s, i) => <li key={i}>{s}</li>)}</ol>
    </div>
  )
}

function Notes({ part, jump }) {
  return (
    <div className="notes">
      {part.sections.map((s, i) => (
        <section className="card note" key={i}>
          <div className="note-head">
            <h3>{s.title}</h3>
            <button className="chip" onClick={() => jump(s.time)} title="Watch this part of the video">▶ {fmt(s.time)}</button>
          </div>
          {s.body.map((b, j) => <p key={j}>{b}</p>)}
          <Code>{s.code}</Code>
        </section>
      ))}
    </div>
  )
}

function Terms({ part }) {
  return (
    <dl className="terms">
      {part.terms.map((t, i) => (
        <div className="card term" key={i}>
          <dt>{t.term}</dt>
          <dd>{t.meaning}</dd>
          {t.example && <dd><Code>{t.example}</Code></dd>}
        </div>
      ))}
    </dl>
  )
}

function Quiz({ part, answers, score }) {
  const finished = Object.keys(answers).length === part.quiz.length
  return (
    <div>
      <div className="quiz-bar">
        <span>Score: <b>{score}</b> / {part.quiz.length}{finished && (score === part.quiz.length ? ' · Perfect! 🎉' : ' · Re-watch the notes you missed, then try again.')}</span>
        <button className="btn ghost small" onClick={() => resetQuiz(part.id)}>Try again</button>
      </div>
      {part.quiz.map((q, i) => {
        const pick = answers[i]
        const answered = pick != null
        return (
          <fieldset className="card question" key={i}>
            <legend>{i + 1}. {q.q}</legend>
            <div className="options">
              {q.options.map((o, j) => (
                <button
                  key={j}
                  disabled={answered}
                  className={`opt ${answered && j === q.answer ? 'right' : ''} ${answered && j === pick && j !== q.answer ? 'wrong' : ''}`}
                  onClick={() => setAnswer(part.id, i, j)}
                >{o}</button>
              ))}
            </div>
            {answered && <p className={pick === q.answer ? 'ok' : 'bad'}>{pick === q.answer ? 'Correct. ' : 'Not quite. '}{q.explain}</p>}
          </fieldset>
        )
      })}
    </div>
  )
}

function Activities({ part, prog }) {
  return (
    <div className="activities">
      {part.activities.map((a) => {
        const key = `${part.id}-${a.level}`
        const did = !!prog.act?.[key]
        return (
          <div className={`card activity ${did ? 'did' : ''}`} key={key}>
            <div className="note-head">
              <h3><Level level={a.level} /> {a.title}</h3>
              <label className="check"><input type="checkbox" checked={did} onChange={() => toggle('act', key)} /> I did it</label>
            </div>
            <p className="task">{a.task}</p>
            <details><summary>Need a hint?</summary><p>{a.hint}</p></details>
            <details><summary>Show solution</summary><Code>{a.solution}</Code></details>
          </div>
        )
      })}
    </div>
  )
}
