// Short builders for the ETL course files. Times are written the way YouTube shows them: sec('1:24:21') -> 5061.
export const sec = (time) => time.split(':').reduce((total, n) => total * 60 + Number(n), 0)
export const chapter = (time, title) => ({ title, start: sec(time) })
export const note = (time, title, body, code = '') => ({ title, time: sec(time), body, code })
export const term = (term, meaning, example) => ({ term, meaning, example })
export const ask = (q, options, answer, explain) => ({ q, options, answer, explain })
export const todo = (level, title, task, hint, solution) => ({ level, title, task, hint, solution })
