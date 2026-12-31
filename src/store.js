// Progress lives only in this browser (localStorage). No account, no server.
import { useSyncExternalStore } from 'react'

const KEY = 'sqlde-progress-v1'
const subs = new Set()
let state = load()

function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {} } catch { return {} }
}

export function update(fn) {
  state = { ...state, ...fn(state) }
  try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* storage full or blocked: keep in memory */ }
  subs.forEach((f) => f())
}

export const useProgress = () =>
  useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => state)

// Remembers the last open part of each course: 'last' for the SQL course (number ids), 'lastEtl' for the others ('warehouse-2').
const lastPart = (s, id) =>
  typeof id === 'number' ? { last: id } : { lastEtl: { ...s.lastEtl, [id.split('-')[0]]: id } }
export const setLast = (id) => update((s) => lastPart(s, id))
export const setPos = (id, t) => update((s) => ({ pos: { ...s.pos, [id]: t }, ...lastPart(s, id) }))
export const setDone = (id, v) => update((s) => ({ done: { ...s.done, [id]: v } }))
export const setAnswer = (id, qi, ai) =>
  update((s) => ({ quiz: { ...s.quiz, [id]: { ...s.quiz?.[id], [qi]: ai } } }))
export const resetQuiz = (id) => update((s) => ({ quiz: { ...s.quiz, [id]: {} } }))
export const toggle = (group, key) =>
  update((s) => ({ [group]: { ...s[group], [key]: !s[group]?.[key] } }))
export const resetAll = () => { state = {}; update(() => ({})) }

// Backup file: lets you move progress to another browser or keep it safe.
const FIELDS = { done: 'object', pos: 'object', quiz: 'object', act: 'object', last: 'number', lastEtl: 'object' }

export const exportProgress = () =>
  JSON.stringify({ app: 'sqlde', version: 1, savedAt: new Date().toISOString(), progress: state }, null, 1)

export function importProgress(text) {
  const data = JSON.parse(text)
  const p = data?.progress
  if (data?.app !== 'sqlde' || !p || typeof p !== 'object') throw new Error('This is not a progress file from this site.')
  const clean = {} // the file comes from outside: keep only known fields with the right type
  for (const [k, type] of Object.entries(FIELDS))
    if (typeof p[k] === type && p[k] !== null && !Array.isArray(p[k])) clean[k] = p[k]
  state = {}
  update(() => clean)
}

export const fmt = (sec) => {
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = Math.floor(sec % 60)
  return (h ? `${h}:${String(m).padStart(2, '0')}` : `${m}`) + `:${String(s).padStart(2, '0')}`
}
