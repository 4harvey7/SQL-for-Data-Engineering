// Self-check for the course files. Run: node src/data/courses.check.js
import assert from 'node:assert/strict'
import { etlCourses, courses } from './courses.js'

const ids = new Set()
for (const course of courses) for (const part of course.parts) {
  assert(!ids.has(part.id), `${part.id}: id used twice`)
  ids.add(part.id)
}
for (const course of etlCourses) {
  assert(!course.slug.includes('-'), `${course.slug}: a slug must not have a "-"`)
  course.parts.forEach((part, i) => {
    const at = part.id
    assert.equal(at, `${course.slug}-${i + 1}`)
    assert.equal(part.start, i ? course.parts[i - 1].end : 0, `${at}: gap between parts`)
    for (const list of [part.chapters.map((c) => c.start), part.sections.map((s) => s.time)]) {
      assert(list.every((time, n) => time >= part.start && time < part.end && (!n || time > list[n - 1])), `${at}: time outside the part or not in order: ${list}`)
    }
    for (const s of part.sections) assert(s.title && s.body.length && s.body.every(Boolean), `${at}: ${s.title}`)
    for (const t of part.terms) assert(t.term && t.meaning && t.example, `${at}: ${t.term}`)
    for (const q of part.quiz) assert(q.options.length === 4 && new Set(q.options).size === 4 && q.options[q.answer] && q.explain, `${at}: ${q.q}`)
    assert.deepEqual(part.activities.map((a) => a.level), ['Easy', 'Medium', 'Hard'])
    for (const a of part.activities) assert(a.title && a.task && a.hint && a.solution, `${at}: ${a.title}`)
  })
}
console.log(`ok: ${etlCourses.length} ETL courses, ${ids.size} parts on the site`)
