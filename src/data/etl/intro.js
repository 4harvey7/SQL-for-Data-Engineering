import { sec, chapter, note, term, ask, todo } from './make.js'

export default {
  slug: 'intro',
  short: 'ETL basics',
  length: '6 min',
  about: 'Start here. What ETL and ELT mean, why many teams moved to ELT, and how both look in a real company.',
  video: { id: 'C9sS1GdVEPU', title: 'What Is ETL and ELT? (What It Looks Like in Real Projects)', channel: 'Data with Baraa', url: 'https://www.youtube.com/watch?v=C9sS1GdVEPU' },
  parts: [
    {
      id: 'intro-1',
      start: 0,
      end: sec('5:43'),
      title: 'What is ETL and ELT?',
      summary: 'You will learn the three steps extract, transform and load, why the order changed from ETL to ELT, and why real projects mix both.',
      chapters: [chapter('0:00', 'What is ETL'), chapter('2:02', 'Why ETL was not enough'), chapter('2:50', 'What is ELT'), chapter('4:11', 'How it looks in reality')],
      setup: [],
      sections: [
        note('0:00', 'Source, target and consumers', [
          'Every data system has the same three places. The source is where data is born, for example a shop app or an API. The target is where you collect it, for example a data warehouse. The consumers are the people and tools that use it.',
          'A data engineer builds the road from source to target.',
        ]),
        note('0:20', 'Extract, transform, load', [
          'Extract: read the data from the source. Do not change it.',
          'Transform: change the data so it is ready to use. For example, make all column names lower case, fix dates or remove duplicates.',
          'Load: write the result into the target.',
          'In ETL the transform happens in the middle, before the data reaches the target.',
        ], 'source -> extract -> transform -> load -> target'),
        note('1:25', 'ETL is an idea, not a tool', [
          'You can do ETL with SQL, Python, Databricks or even Power Query in Power BI. The target can be a warehouse, a lake, a lakehouse or a normal database.',
          'So when a job post says "ETL experience", it asks if you can move and clean data, not if you know one program.',
        ]),
        note('2:02', 'Why ETL was not enough', [
          'With ETL, only the changed data reaches the target. The original data is lost there.',
          'Data scientists and AI engineers often need the original data. They cannot run heavy work on the source system, because that could slow down the real app.',
        ]),
        note('2:50', 'ELT: load first, transform later', [
          'ELT moves the transform step to the end. You extract, load the data exactly as it is, and then transform it inside the target.',
          'Now the target has two versions. The raw copy is for data scientists. The clean copy is for analysts and reports.',
          'If you find a mistake in your transform, you can fix it and run it again from the raw copy. You do not need to ask the source again.',
        ], '-- ELT in a warehouse: the raw table stays, the clean table is built from it\nCREATE TABLE clean_customers AS\nSELECT\n    id,\n    TRIM(name) AS name,\n    LOWER(email) AS email\nFROM raw_customers;'),
        note('4:11', 'Real projects have many layers', [
          'A real warehouse has several layers, often three or four. Between the layers you run small steps again and again: extract and load, then transform and load, then transform and load again.',
          'Other systems can also read from your target. Then your target is their source.',
          'Because of this, people often say "ETL process" for all of it. Do not worry about the exact letters. Ask: where is the data now, what changes, and where does it go?',
        ]),
      ],
      terms: [
        term('ETL', 'Extract, transform, load. Data is changed before it is saved in the target.', 'Clean a CSV in Python, then insert it'),
        term('ELT', 'Extract, load, transform. Raw data is saved first and changed later inside the target.', 'Load raw tables, then run SQL models'),
        term('Extract', 'Read data from a source without changing it.', 'Call an API, read a CSV'),
        term('Transform', 'Change data so it is clean and useful.', "TRIM(name), 'M' -> 'Male'"),
        term('Load', 'Write data into the target.', 'INSERT INTO clean_customers'),
        term('Source system', 'The place where data comes from.', 'CRM, shop app, API'),
        term('Target', 'The place where you save the data.', 'Data warehouse'),
        term('Raw data', 'Data exactly as it came from the source.', 'raw_customers'),
        term('Layer', 'One step of cleaning inside a warehouse. Each layer is cleaner than the one before.', 'raw -> clean -> report'),
      ],
      quiz: [
        ask('What happens in the extract step?', ['Data is cleaned', 'Data is read from the source without changes', 'Data is saved in the warehouse', 'A report is made'], 1, 'Extract only reads. Changing data is the transform step.'),
        ask('What is the main difference between ETL and ELT?', ['ELT has no transform step', 'ETL works only with SQL', 'In ELT the data is loaded before it is transformed', 'ELT is only for small data'], 2, 'Both have the same three steps. Only the order is different.'),
        ask('Why do AI engineers often prefer ELT?', ['The original data is still in the target', 'It needs no code', 'It has fewer tables', 'It never fails'], 0, 'ELT keeps a raw copy, so they can work with the original data.'),
        ask('Which of these is a transform?', ['Downloading a file', 'Opening a connection', 'Copying a table one to one', 'Changing DE to Germany'], 3, 'A transform changes the values or the shape of the data.'),
        ask('Your transform had a bug. What helps you most in ELT?', ['The raw copy in the target', 'A faster laptop', 'Asking the source for a new export', 'A bigger report'], 0, 'You fix the code and build the clean table again from the raw copy.'),
      ],
      activities: [
        todo('Easy', 'Name the step', 'Write E, T or L next to each action. 1) Read orders from an API. 2) Remove duplicate orders. 3) Insert orders into the warehouse. 4) Change the text "2026-01-05" into a date. 5) Copy a CSV file from a server.', 'Ask: does it read, change or save?', '1) E  read from the source\n2) T  change the data\n3) L  save in the target\n4) T  change the data type\n5) E  read from the source'),
        todo('Medium', 'A small ELT in SQL', '1) Create a table raw_customers with id and email, both as text. 2) Insert four rows: one email with spaces around it, one in capital letters, and one row twice. 3) Create clean_customers from it: no spaces, lower case, no duplicates. 4) Check that raw_customers did not change. You can use DuckDB from the SQL course.', 'Use TRIM, LOWER and SELECT DISTINCT.', "CREATE TABLE raw_customers (id VARCHAR, email VARCHAR);\n\nINSERT INTO raw_customers VALUES\n    ('1', '  ana@mail.com '),\n    ('2', 'BEN@MAIL.COM'),\n    ('3', 'cara@mail.com'),\n    ('3', 'cara@mail.com');\n\nCREATE TABLE clean_customers AS\nSELECT DISTINCT\n    CAST(id AS INTEGER) AS id,\n    LOWER(TRIM(email)) AS email\nFROM raw_customers;\n\nSELECT * FROM clean_customers ORDER BY id;  -- 3 rows\nSELECT * FROM raw_customers;                -- still 4 rows"),
        todo('Hard', 'Plan a pipeline for a food delivery app', 'The app has an orders database and a weather API. Analysts want a daily report: do people order more when it rains? The AI team wants all original data. Write down: 1) the sources, 2) the layers in the target, 3) what each layer does, 4) who uses each layer, 5) ETL or ELT, and why.', 'Two teams need two versions of the same data.', '1) Sources: orders database, weather API\n2) Layers: raw -> clean -> report\n3) raw: exact copy, no changes\n   clean: correct types, no duplicates, one city name format\n   report: orders per day joined with rain per day\n4) raw: AI team. clean: data engineers and analysts. report: analysts and managers\n5) ELT. Both teams get what they need, and we can build the report again\n   from raw when we find a mistake.'),
      ],
    },
  ],
}
