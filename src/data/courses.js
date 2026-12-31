// Every course on the site. The SQL course uses number ids for its parts, the ETL courses use ids like 'warehouse-2'.
import sql from './course.json' with { type: 'json' }
import intro from './etl/intro.js'
import apis from './etl/apis.js'
import crypto from './etl/crypto.js'
import warehouse from './etl/warehouse.js'
import pipeline from './etl/pipeline.js'
import dlt from './etl/dlt.js'

export const sqlCourse = sql
export const etlCourses = [intro, apis, crypto, warehouse, pipeline, dlt]
export const courses = [sqlCourse, ...etlCourses]

export const partNo = (course, part) => course.parts.indexOf(part) + 1
export const partLabel = (course, part) => {
  if (!course.slug) return `Part ${partNo(course, part)}`
  return course.parts.length > 1 ? `${course.short} · Part ${partNo(course, part)}` : course.short
}

export const extraVideos = [
  { id: 'ol9_NnC9-cc', title: 'Data Engineer Bootcamp', channel: 'Luke Barousse', length: '27 h 20 min', about: 'From the teacher of the SQL course. Use the Python lessons (from 16:10:14) if you need Python for the pipeline course.' },
  { id: 'SSKVgrwhzus', title: 'SQL Full Course for Beginners', channel: 'Data with Baraa', length: '29 h 48 min', about: 'A second SQL course, in SQL Server. Good for more practice before the warehouse project.' },
]
