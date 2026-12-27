import { useState } from 'react'

export function Code({ children }) {
  const [copied, setCopied] = useState(false)
  if (!children) return null
  const copy = () =>
    navigator.clipboard?.writeText(children).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1200) })
  return (
    <div className="code">
      <button className="copy" onClick={copy} aria-label="Copy code">{copied ? 'Copied' : 'Copy'}</button>
      <pre><code>{children}</code></pre>
    </div>
  )
}

export const Level = ({ level }) => <span className={`level level-${level.toLowerCase()}`}>{level}</span>

export function Bar({ value, max }) {
  const pct = max ? Math.round((value / max) * 100) : 0
  return (
    <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin="0" aria-valuemax="100">
      <span style={{ width: `${pct}%` }} />
    </div>
  )
}
