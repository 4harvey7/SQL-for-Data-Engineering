import { sec, chapter, note, term, ask, todo } from './make.js'

export default {
  slug: 'warehouse',
  short: 'SQL warehouse',
  length: '4 h 23 min',
  about: 'Build a real data warehouse in SQL Server. You load CSV files, clean them in layers and finish with tables that are ready for reports.',
  note: 'This project uses SQL Server. Some functions have other names than in Postgres or DuckDB, for example ISNULL, LEN and GETDATE. The notes show you when.',
  code: { url: 'https://github.com/DataWithBaraa/sql-data-warehouse-project', label: 'sql-data-warehouse-project on GitHub', credit: 'MIT License, © 2024 Baraa Khatib Salkini. The SQL in these notes follows his project.' },
  video: { id: '9GVqKuTVANE', title: 'SQL Data Warehouse from Scratch | Full Hands-On Data Engineering Project', channel: 'Data with Baraa', url: 'https://www.youtube.com/watch?v=9GVqKuTVANE' },
  parts: [
    {
      id: 'warehouse-1',
      start: 0,
      end: sec('56:00'),
      title: 'Plan and design the warehouse',
      summary: 'You will learn what a data warehouse is, the different ways to extract, transform and load, and how to plan the three layers bronze, silver and gold before you write code.',
      chapters: [
        chapter('0:00', 'Introduction'), chapter('1:27', 'Three types of SQL projects'), chapter('2:50', 'What is a data warehouse'), chapter('9:41', 'What is ETL'),
        chapter('20:29', 'Project materials and tools'), chapter('23:14', 'Project plan'), chapter('30:54', 'Requirements'), chapter('35:20', 'Choose the approach'), chapter('40:43', 'Design the layers'), chapter('47:37', 'Draw the architecture'),
      ],
      setup: [
        'Install SQL Server Express (the free version) and SQL Server Management Studio (SSMS). Both are free from Microsoft. They need Windows.',
        'On a Mac, run SQL Server in Docker. The guide in the project folder 00_setup shows how.',
        'Download the project files: github.com/DataWithBaraa/sql-data-warehouse-project. Choose Code, then Download ZIP.',
        'Use draw.io for the drawings. It is free in the browser. Notion is good for the plan, but a simple list on paper also works.',
      ],
      sections: [
        note('1:27', 'Three kinds of SQL projects', [
          'Data warehousing: collect and clean the data. This is the work of a data engineer and it is this project.',
          'Exploratory analysis: get to know the data with simple queries. Advanced analytics: answer business questions. Both need clean data first.',
        ]),
        note('2:50', 'What is a data warehouse?', [
          'A data warehouse is one place that collects data from many systems, so people can make reports and decisions.',
          'Bill Inmon gave four rules. Subject-oriented: it is about topics like sales or customers. Integrated: many sources come together. Time-variant: it keeps history. Non-volatile: data is not changed or deleted after it arrives.',
        ]),
        note('4:30', 'Life without a warehouse', [
          'Without a warehouse, people export files by hand and join them in Excel. It takes days, has mistakes, and two people get two different numbers.',
          'A warehouse loads the data automatically. Everyone reads the same numbers. This is called a single point of truth.',
          'Think of a restaurant. The ingredients come from many shops, the kitchen prepares them, and the guests get a finished plate. The warehouse is the kitchen.',
        ]),
        note('13:00', 'Ways to extract', [
          'Pull: you go and get the data. Push: the source sends it to you.',
          'Full extract: take all rows each time. Incremental extract: take only new and changed rows.',
          'Techniques: read a file, query a database, call an API, listen to a stream, or read the change log of a database (CDC).',
        ]),
        note('15:00', 'Kinds of transformation', [
          'Cleaning: remove duplicates and spaces, handle missing values, fix wrong values.',
          'More: change data types, join sources, make new columns, apply business rules, and calculate totals.',
        ]),
        note('16:30', 'Ways to load', [
          'Batch loads a big group at a fixed time. Streaming loads each change right away.',
          'Full load replaces everything, for example TRUNCATE and INSERT. Incremental load adds or changes only some rows, for example with INSERT or MERGE.',
          'Slowly changing dimensions (SCD) say what happens when a value changes. Type 0: never change it. Type 1: overwrite it. Type 2: keep the old row and add a new one.',
        ], '-- full load: empty the table, then fill it again\nTRUNCATE TABLE bronze.crm_cust_info;\nINSERT INTO bronze.crm_cust_info\nSELECT * FROM staging_customers;'),
        note('19:30', 'What this project uses', [
          'Pull, full extract, reading files, batch, truncate and insert, and SCD type 1.',
          'This is the simplest combination that works. Big companies often need incremental loads, but the ideas are the same.',
        ]),
        note('23:14', 'Make a plan', [
          'Split the project into big parts, called epics. Split each epic into small tasks that you can finish and check off.',
          'The epics here are: requirements, architecture, setup, bronze layer, silver layer, gold layer.',
        ]),
        note('30:54', 'Read the requirements', [
          'The company wants a SQL Server warehouse for sales reports. The data comes from two systems, a CRM and an ERP, as CSV files.',
          'You must clean the data and join both systems into one easy model. History is not needed. You must also write documentation.',
        ]),
        note('35:20', 'Choose an approach', [
          'Data warehouse: for tables and reports. Data lake: for all kinds of files, but it can become messy. Lakehouse: a mix of both. Data mesh: each team owns its data.',
          'There are also different ways to build a warehouse: Inmon, Kimball, Data Vault and Medallion. This project uses Medallion, because it is easy to understand.',
        ]),
        note('40:43', 'Bronze, silver, gold', [
          'Bronze: raw data, exactly like the source. It helps you find mistakes. Only data engineers use it.',
          'Silver: clean data. Same tables, but correct types, no duplicates, one format.',
          'Gold: data for the business. Tables are joined and have friendly names. Analysts use this layer.',
          'Each layer has one job. Do not clean in bronze, and do not write business rules in silver.',
        ], 'CSV files -> bronze (raw tables) -> silver (clean tables) -> gold (views) -> reports'),
        note('47:37', 'Draw it before you build it', [
          'Draw the sources on the left, the three layers in the middle and the users on the right. For each layer write: table or view, how it is loaded, and what changes.',
          'One picture explains your project faster than a long text. Put it in your portfolio.',
        ]),
      ],
      terms: [
        term('Data warehouse', 'One place that collects data from many systems for reports.', 'Sales from CRM and ERP'),
        term('Single point of truth', 'Everyone uses the same data and gets the same numbers.', 'One sales table for all teams'),
        term('CRM', 'A system for customers and sales.', 'Salesforce'),
        term('ERP', 'A system that runs the business, for example stock and money.', 'SAP'),
        term('Full load', 'Replace all data in every run.', 'TRUNCATE + INSERT'),
        term('Incremental load', 'Load only new and changed rows.', 'Orders since yesterday'),
        term('Batch processing', 'Load data in groups at a fixed time.', 'Every night at 02:00'),
        term('CDC', 'Change data capture. Read the changes from the log of a database.', 'insert, update, delete events'),
        term('SCD', 'Slowly changing dimension. A rule for values that change.', 'A customer moves to a new city'),
        term('SCD type 1', 'Overwrite the old value. No history.', 'city = Berlin'),
        term('SCD type 2', 'Keep the old row and add a new row. Full history.', 'valid_from, valid_to'),
        term('Medallion architecture', 'A design with three layers: bronze, silver and gold.', 'raw -> clean -> business'),
        term('Bronze layer', 'Raw data, the same as the source.', 'bronze.crm_cust_info'),
        term('Silver layer', 'Clean data in one format.', 'silver.crm_cust_info'),
        term('Gold layer', 'Data that is ready for reports.', 'gold.dim_customers'),
        term('Data lake', 'A big storage for all kinds of files.', 'S3 bucket'),
        term('Epic', 'A big part of a project. It has many small tasks.', 'Build bronze layer'),
      ],
      quiz: [
        ask('Which layer has data exactly like the source?', ['Gold', 'Silver', 'Bronze', 'None'], 2, 'Bronze is raw. It helps you to find where a mistake started.'),
        ask('A customer changes city. You keep the old row and add a new one. What is this?', ['SCD type 2', 'SCD type 1', 'SCD type 0', 'Full load'], 0, 'Type 2 keeps the history.'),
        ask('What does "single point of truth" mean?', ['Only one person sees the data', 'All teams use the same numbers', 'There is only one table', 'Data never changes'], 1, 'Reports agree, because they read from the same place.'),
        ask('What is a full load with truncate and insert?', ['Add only new rows', 'Update changed rows', 'Delete the database', 'Empty the table and fill it again'], 3, 'TRUNCATE removes all rows, then INSERT adds all rows again.'),
        ask('Who should use the gold layer?', ['Only the database admin', 'Analysts and business users', 'Nobody', 'Only the source system'], 1, 'Gold has friendly names and joined tables.'),
        ask('In which layer do you remove duplicates in this project?', ['Silver', 'Bronze', 'Gold', 'In the CSV file'], 0, 'Cleaning is the one job of the silver layer.'),
      ],
      activities: [
        todo('Easy', 'Which layer?', 'Write bronze, silver or gold for each one. 1) A table with the text " Anna " with spaces. 2) A view with total sales for each country. 3) A table where M is changed to Male. 4) A table that is a copy of the CSV. 5) A view named dim_products.', 'Raw, clean or ready for reports?', '1) bronze: raw text, not cleaned\n2) gold: business numbers\n3) silver: clean values\n4) bronze: same as the source\n5) gold: a dimension for reports'),
        todo('Medium', 'Choose the load method', 'For each case choose full or incremental, and batch or streaming. Explain each in one sentence. 1) A list of 200 countries. 2) 50 million website clicks per day for a daily report. 3) Card payments that must be checked for fraud now. 4) A product list with 5,000 rows that changes every week.', 'Small tables are easy to replace. Big tables are not. Ask how fast the answer is needed.', '1) Full, batch. It is tiny, so replacing it is simple.\n2) Incremental, batch. It is too big to load again every day.\n3) Incremental, streaming. Fraud must be found in seconds.\n4) Full, batch. 5,000 rows load in a moment.'),
        todo('Hard', 'Design a warehouse for a cinema', 'A cinema has a ticket system (database) and a snack shop system (CSV every night). The manager wants to know which films sell the most snacks. 1) Draw the three layers. 2) Write the table names for each layer. 3) Say what you clean in silver. 4) Say which column joins the two systems. 5) Write three questions for the people who own the data.', 'Use names like <source>_<table> in bronze and silver, and dim_ and fact_ in gold.', '1) tickets DB + snack CSV -> bronze -> silver -> gold -> report\n\n2) bronze: tickets_sales, tickets_films, snacks_orders\n   silver: the same three names, clean\n   gold: dim_films, dim_dates, fact_ticket_sales, fact_snack_sales\n\n3) Dates in one format, no duplicate orders, no empty film ids,\n   film names without extra spaces\n\n4) The ticket number, if the snack shop scans it.\n   If not, only date and time can be compared, and that is a guess.\n\n5) Does the snack shop save the ticket number?\n   How many rows come per day?\n   Can an old order still change?'),
      ],
    },
    {
      id: 'warehouse-2',
      start: sec('56:00'),
      end: sec('1:50:31'),
      title: 'Setup and the bronze layer',
      summary: 'You will set naming rules, make a Git repository, create the database, and load six CSV files with one stored procedure.',
      chapters: [
        chapter('56:00', 'Detailed plan'), chapter('56:56', 'Naming rules'), chapter('1:03:26', 'Git repository'), chapter('1:07:54', 'Database and schemas'),
        chapter('1:13:14', 'Bronze: the process'), chapter('1:18:40', 'Create the tables'), chapter('1:24:21', 'Load the files'), chapter('1:32:18', 'Stored procedure'), chapter('1:45:28', 'Data flow drawing'),
      ],
      setup: [
        'Unzip the project to a short path without spaces, for example C:\\sql\\dwh_project. SQL Server must be able to read this folder.',
        'The folder names changed since the video. The files are now in 01_datasets and the SQL is in 03_scripts.',
        'With SQL Server in Docker, the CSV files must be inside the container. The guide in 00_setup shows the commands.',
        'If BULK INSERT says "Access is denied", move the files out of your user folder.',
      ],
      sections: [
        note('56:56', 'Naming rules first', [
          'Decide the names before you create anything. Use snake_case: small letters with an underscore. Use English, and do not use SQL words like table or order.',
          'Bronze and silver: source name and the original table name. Gold: dim_ for descriptions, fact_ for events.',
          'Keys end with _key. Columns that you add yourself start with dwh_. Load procedures are named load_ and the layer.',
        ], 'bronze.crm_cust_info    source_entity\nsilver.crm_cust_info    same name, clean data\ngold.dim_customers      category_entity\ncustomer_key            surrogate key\ndwh_create_date         technical column\nbronze.load_bronze      load procedure'),
        note('1:03:26', 'A Git repository', [
          'Put your work on GitHub from day one. Use folders for datasets, docs, scripts and tests, and write a README that explains the project.',
          'Save your scripts after each step. Later you can show the repository in a job interview.',
        ]),
        note('1:07:54', 'Database and schemas', [
          'A schema is like a folder in the database. You make one for each layer.',
          'GO tells the tool to finish one command before the next. It is not SQL. It works only in tools like SSMS.',
        ], 'USE master;\nGO\nCREATE DATABASE DataWarehouse;\nGO\nUSE DataWarehouse;\nGO\nCREATE SCHEMA bronze;\nGO\nCREATE SCHEMA silver;\nGO\nCREATE SCHEMA gold;\nGO'),
        note('1:10:33', 'A comment at the top of each script', [
          'Say what the script does. If it deletes something, write a clear warning. The script in the project drops the whole database and makes it again.',
        ]),
        note('1:14:36', 'Questions for the source system', [
          'Before you load data, talk to the people who own it. Who owns it? What does it mean? Where is it stored? How can I get it?',
          'Also ask: how much data is it, may I load it at any time, and how do I log in? You must not slow down their system.',
        ]),
        note('1:18:40', 'Create the bronze tables', [
          'Make one table for each file. Use the same columns in the same order as the file.',
          'The IF line deletes the old table first, so you can run the script many times. U means a user table.',
        ], "IF OBJECT_ID('bronze.crm_cust_info', 'U') IS NOT NULL\n    DROP TABLE bronze.crm_cust_info;\nGO\nCREATE TABLE bronze.crm_cust_info (\n    cst_id             INT,\n    cst_key            NVARCHAR(50),\n    cst_firstname      NVARCHAR(50),\n    cst_lastname       NVARCHAR(50),\n    cst_marital_status NVARCHAR(50),\n    cst_gndr           NVARCHAR(50),\n    cst_create_date    DATE\n);"),
        note('1:24:21', 'BULK INSERT', [
          'BULK INSERT loads a whole file in one step. It is much faster than one INSERT for each row.',
          'FIRSTROW = 2 skips the header. FIELDTERMINATOR is the character between the values. TABLOCK locks the table to make it faster.',
          'Always empty the table first. If not, the second run loads every row again.',
        ], "TRUNCATE TABLE bronze.crm_cust_info;\n\nBULK INSERT bronze.crm_cust_info\nFROM 'C:\\sql\\dwh_project\\01_datasets\\source_crm\\cust_info.csv'\nWITH (\n    FIRSTROW = 2,\n    FIELDTERMINATOR = ',',\n    TABLOCK\n);"),
        note('1:29:00', 'Check every load', [
          'Look at the rows: is each value in the correct column? Then count the rows and compare with the file. The customer file has 18,494 rows without the header.',
        ], 'SELECT TOP 10 * FROM bronze.crm_cust_info;\nSELECT COUNT(*) FROM bronze.crm_cust_info;  -- 18494'),
        note('1:32:18', 'A stored procedure', [
          'You will run this load every day. A stored procedure saves the script in the database, so you can start it with one line.',
          'PRINT writes messages, so you can see which table is loading.',
        ], "CREATE OR ALTER PROCEDURE bronze.load_bronze AS\nBEGIN\n    PRINT 'Loading bronze.crm_cust_info';\n    TRUNCATE TABLE bronze.crm_cust_info;\n    -- BULK INSERT ... and the same for the other five tables\nEND;\nGO\nEXEC bronze.load_bronze;"),
        note('1:38:00', 'Errors and time', [
          'TRY runs the load. If something fails, SQL Server jumps to CATCH and you print the error.',
          'Save the time before and after each table. If a table needs 2 seconds today and 2 minutes tomorrow, you know where to look.',
          'Tip: add THROW at the end of CATCH. Without it, a scheduler may think the failed load was fine.',
        ], "DECLARE @start DATETIME = GETDATE();\nBEGIN TRY\n    TRUNCATE TABLE bronze.crm_cust_info;\n    -- BULK INSERT ...\n    PRINT 'Seconds: ' + CAST(DATEDIFF(second, @start, GETDATE()) AS NVARCHAR);\nEND TRY\nBEGIN CATCH\n    PRINT 'Error: ' + ERROR_MESSAGE();\n    THROW;\nEND CATCH"),
        note('1:45:28', 'Draw the data flow', [
          'Draw a line from each file to its table. This picture is called data lineage. When a number is wrong, you follow the lines back to the source.',
        ]),
      ],
      terms: [
        term('snake_case', 'Small letters with underscores between words.', 'customer_key'),
        term('Schema', 'A folder for tables inside a database.', 'bronze, silver, gold'),
        term('GO', 'Separates commands in SSMS. It is not part of SQL.', 'CREATE SCHEMA gold; GO'),
        term('DDL', 'SQL that creates or changes tables.', 'CREATE TABLE, DROP TABLE'),
        term('NVARCHAR', 'Text type in SQL Server for all languages.', 'NVARCHAR(50)'),
        term('BULK INSERT', 'Loads a whole file into a table in SQL Server.', "BULK INSERT t FROM 'file.csv'"),
        term('FIRSTROW', 'The first line of the file that has data.', 'FIRSTROW = 2'),
        term('TRUNCATE', 'Removes all rows from a table very fast.', 'TRUNCATE TABLE bronze.crm_cust_info'),
        term('Stored procedure', 'A SQL script saved in the database.', 'EXEC bronze.load_bronze'),
        term('TRY / CATCH', 'Runs code and handles the error if it fails.', 'BEGIN TRY ... END TRY'),
        term('PRINT', 'Writes a message during a script.', "PRINT 'Loading...'"),
        term('GETDATE()', 'The date and time now, in SQL Server.', 'SELECT GETDATE()'),
        term('DATEDIFF', 'The difference between two dates.', 'DATEDIFF(second, @start, @end)'),
        term('Data lineage', 'A map that shows where data comes from.', 'cust_info.csv -> bronze.crm_cust_info'),
        term('Repository', 'A project folder with history, often on GitHub.', 'sql-data-warehouse-project'),
      ],
      quiz: [
        ask('Why does FIRSTROW = 2 exist in the load?', ['To load only two rows', 'To skip the header line', 'To load two files', 'To make two copies'], 1, 'Line 1 of the file has the column names.'),
        ask('You run BULK INSERT two times without TRUNCATE. What happens?', ['You get an error', 'Nothing', 'The table is empty', 'Every row is in the table twice'], 3, 'BULK INSERT adds rows. It does not remove old rows.'),
        ask('What is a schema in this project?', ['A folder for the tables of one layer', 'A backup', 'A type of join', 'A CSV file'], 0, 'There is one schema for bronze, one for silver and one for gold.'),
        ask('What should be different between the CSV and the bronze table?', ['Duplicates are removed', 'Column names are friendly', 'Nothing', 'Dates are fixed'], 2, 'Bronze is a copy of the source.'),
        ask('Why do you measure the load time?', ['SQL Server needs it', 'To see which table becomes slow', 'To pay less', 'To sort the rows'], 1, 'A sudden change in time is often the first sign of a problem.'),
        ask('Which name follows the rules for a load procedure?', ['LoadBronzeNow', 'bronze.table1', 'bronze.load_bronze', 'dim_bronze'], 2, 'The rule is load_ and the name of the layer.'),
      ],
      activities: [
        todo('Easy', 'Fix the names', 'Change these names so they follow the rules. 1) CustomerInfo in bronze, source CRM. 2) SalesFact in gold. 3) A surrogate key for products. 4) A column that you add, with the load date. 5) A procedure that loads silver.', 'snake_case, source first in bronze, dim_ or fact_ in gold.', '1) bronze.crm_customer_info\n2) gold.fact_sales\n3) product_key\n4) dwh_load_date\n5) silver.load_silver'),
        todo('Medium', 'Load one table safely', 'Load prd_info.csv into bronze.crm_prd_info. 1) Create the table. It must be possible to run the script again. 2) Empty it and load the file. 3) Count the rows. You should get 397. 4) Run the full script again. The count must still be 397.', 'Look at the first line of the file for the columns: prd_id, prd_key, prd_nm, prd_cost, prd_line, prd_start_dt, prd_end_dt.', "IF OBJECT_ID('bronze.crm_prd_info', 'U') IS NOT NULL\n    DROP TABLE bronze.crm_prd_info;\nGO\nCREATE TABLE bronze.crm_prd_info (\n    prd_id       INT,\n    prd_key      NVARCHAR(50),\n    prd_nm       NVARCHAR(50),\n    prd_cost     INT,\n    prd_line     NVARCHAR(50),\n    prd_start_dt DATETIME,\n    prd_end_dt   DATETIME\n);\nGO\nTRUNCATE TABLE bronze.crm_prd_info;\nBULK INSERT bronze.crm_prd_info\nFROM 'C:\\sql\\dwh_project\\01_datasets\\source_crm\\prd_info.csv'\nWITH (FIRSTROW = 2, FIELDTERMINATOR = ',', TABLOCK);\nGO\nSELECT COUNT(*) FROM bronze.crm_prd_info;  -- 397"),
        todo('Hard', 'A log table', 'PRINT messages disappear. Make a table that remembers every load. 1) Create bronze.load_log with table name, start time, end time, row count and error message. 2) Write a procedure that loads crm_cust_info and adds one row to the log. 3) If the load fails, save the error message and also stop with an error. Test it with a wrong file path.', 'Insert into the log in TRY after the load, and again in CATCH. End the CATCH with THROW.', "CREATE TABLE bronze.load_log (\n    table_name NVARCHAR(100),\n    start_time DATETIME,\n    end_time   DATETIME,\n    row_count  INT,\n    error_text NVARCHAR(4000)\n);\nGO\nCREATE OR ALTER PROCEDURE bronze.load_customers AS\nBEGIN\n    DECLARE @start DATETIME = GETDATE();\n    BEGIN TRY\n        TRUNCATE TABLE bronze.crm_cust_info;\n        BULK INSERT bronze.crm_cust_info\n        FROM 'C:\\sql\\dwh_project\\01_datasets\\source_crm\\cust_info.csv'\n        WITH (FIRSTROW = 2, FIELDTERMINATOR = ',', TABLOCK);\n\n        INSERT INTO bronze.load_log\n        SELECT 'crm_cust_info', @start, GETDATE(), COUNT(*), NULL\n        FROM bronze.crm_cust_info;\n    END TRY\n    BEGIN CATCH\n        INSERT INTO bronze.load_log\n        VALUES ('crm_cust_info', @start, GETDATE(), NULL, ERROR_MESSAGE());\n        THROW;\n    END CATCH\nEND;\nGO\nEXEC bronze.load_customers;\nSELECT * FROM bronze.load_log;"),
      ],
    },
    {
      id: 'warehouse-3',
      start: sec('1:50:31'),
      end: sec('2:42:48'),
      title: 'Silver layer: customers and products',
      summary: 'You will explore the raw tables, find data problems with small check queries, and clean the customer and product tables.',
      chapters: [chapter('1:50:31', 'Silver: the process'), chapter('1:52:08', 'Explore the data'), chapter('2:03:05', 'Create the silver tables'), chapter('2:06:52', 'Clean crm_cust_info'), chapter('2:22:03', 'Clean crm_prd_info')],
      setup: [
        'Finish part 2 first. The bronze tables must have data: run EXEC bronze.load_bronze;',
        'Work in two windows in SSMS: one for check queries and one for the final script.',
      ],
      sections: [
        note('1:50:31', 'The process', [
          'For each table you do the same steps: look at the data, find problems, write the cleaning query, check the result, insert it into silver.',
        ]),
        note('1:52:08', 'Explore and connect the tables', [
          'Look at the first rows of each table. Find out what one row means and which column connects it to other tables.',
          'The keys do not always match. For example, the customer key in the ERP can have the letters NAS in front. You will fix this in silver.',
          'Draw the tables and the lines between them. This is your integration model.',
        ], 'SELECT TOP 1000 * FROM bronze.crm_cust_info;\nSELECT TOP 1000 * FROM bronze.erp_cust_az12;'),
        note('2:03:05', 'Silver tables with a load date', [
          'Copy the CREATE TABLE scripts from bronze and change the schema to silver.',
          'Add a column dwh_create_date. The database fills it alone, so you always know when a row was loaded.',
        ], 'dwh_create_date DATETIME2 DEFAULT GETDATE()'),
        note('2:07:30', 'Check the primary key', [
          'A primary key must be unique and never empty. This query shows all the problems. A clean table gives no rows.',
        ], 'SELECT cst_id, COUNT(*)\nFROM bronze.crm_cust_info\nGROUP BY cst_id\nHAVING COUNT(*) > 1 OR cst_id IS NULL;'),
        note('2:10:00', 'Keep only the newest row', [
          'Some customers are in the table two or three times. The newest row has the best data.',
          'ROW_NUMBER gives number 1 to the newest row of each customer. Then you keep only number 1.',
        ], 'SELECT *\nFROM (\n    SELECT *,\n        ROW_NUMBER() OVER (\n            PARTITION BY cst_id ORDER BY cst_create_date DESC\n        ) AS flag_last\n    FROM bronze.crm_cust_info\n    WHERE cst_id IS NOT NULL\n) t\nWHERE flag_last = 1;'),
        note('2:13:30', 'Remove extra spaces', [
          'You cannot see spaces at the start or end of a text, but they break joins and filters.',
          'Compare the text with its trimmed version to find them. Then use TRIM.',
        ], 'SELECT cst_firstname\nFROM bronze.crm_cust_info\nWHERE cst_firstname != TRIM(cst_firstname);'),
        note('2:16:00', 'Codes to words', [
          'Look at all values with DISTINCT. Then change the short codes into words that everyone understands.',
          'UPPER and TRIM catch small letters and spaces. Missing values become n/a, so every table uses the same word.',
        ], "CASE\n    WHEN UPPER(TRIM(cst_gndr)) = 'F' THEN 'Female'\n    WHEN UPPER(TRIM(cst_gndr)) = 'M' THEN 'Male'\n    ELSE 'n/a'\nEND AS cst_gndr"),
        note('2:20:00', 'Insert and check again', [
          'Insert the result into silver. Then run the same check queries on the silver table. Now they must give no rows.',
          'From 18,494 raw rows you get 18,484 clean customers.',
        ]),
        note('2:22:03', 'Products: split the key', [
          'prd_key has two things in one text. The first five characters are the category. The rest, from character 7, is the product.',
          'The category table uses an underscore, not a minus. REPLACE fixes that, so you can join the tables.',
        ], "-- prd_key: CO-RF-FR-R92B-58\nREPLACE(SUBSTRING(prd_key, 1, 5), '-', '_') AS cat_id,   -- CO_RF\nSUBSTRING(prd_key, 7, LEN(prd_key))         AS prd_key   -- FR-R92B-58"),
        note('2:29:00', 'Missing cost and product line', [
          'Two products have no cost. ISNULL changes them to 0. In Postgres you would use COALESCE. Ask the business first, because 0 is not the same as unknown.',
          'The product line is one letter. CASE changes it to Mountain, Road, Touring or Other Sales.',
        ], "ISNULL(prd_cost, 0) AS prd_cost,\nCASE UPPER(TRIM(prd_line))\n    WHEN 'M' THEN 'Mountain'\n    WHEN 'R' THEN 'Road'\n    WHEN 'S' THEN 'Other Sales'\n    WHEN 'T' THEN 'Touring'\n    ELSE 'n/a'\nEND AS prd_line"),
        note('2:33:00', 'Repair the end dates', [
          'Some end dates are before the start date. That cannot be true. Take a few examples into Excel and think about the correct rule before you code.',
          'The rule: a price ends one day before the next one starts. LEAD looks at the start date in the next row. The last row has no next row, so its end date is empty. That is the current price.',
        ], 'CAST(prd_start_dt AS DATE) AS prd_start_dt,\nCAST(\n    LEAD(prd_start_dt) OVER (\n        PARTITION BY prd_key ORDER BY prd_start_dt\n    ) - 1 AS DATE\n) AS prd_end_dt'),
        note('2:39:00', 'Change the table too', [
          'You made a new column cat_id and changed the date types. So you must also change the CREATE TABLE script of the silver table.',
          'The "- 1" works with DATETIME. If your column is DATE, write DATEADD(day, -1, ...).',
        ]),
      ],
      terms: [
        term('Data quality', 'How correct and complete your data is.', 'No duplicates, no empty keys'),
        term('Primary key', 'A column that is unique for each row and never empty.', 'cst_id'),
        term('Duplicate', 'The same thing is in the table more than once.', 'Customer 29466 three times'),
        term('ROW_NUMBER()', 'Gives each row in a group a number.', 'ROW_NUMBER() OVER (PARTITION BY cst_id ...)'),
        term('PARTITION BY', 'Makes groups inside a window function.', 'PARTITION BY prd_key'),
        term('TRIM', 'Removes spaces at the start and end.', "TRIM(' Jon ') -> 'Jon'"),
        term('UPPER', 'Changes text to capital letters.', "UPPER('m') -> 'M'"),
        term('Standardization', 'Writing the same thing always in the same way.', 'F, f, Female -> Female'),
        term('SUBSTRING', 'Takes a part of a text.', 'SUBSTRING(prd_key, 1, 5)'),
        term('REPLACE', 'Changes one text into another.', "REPLACE('CO-RF', '-', '_')"),
        term('LEN', 'The length of a text in SQL Server.', "LEN('abc') -> 3"),
        term('ISNULL', 'Gives another value when a value is missing (SQL Server).', 'ISNULL(prd_cost, 0)'),
        term('LEAD', 'Reads a value from the next row.', 'LEAD(prd_start_dt) OVER (...)'),
        term('Metadata column', 'A column about the data, not from the source.', 'dwh_create_date'),
        term('Derived column', 'A new column made from another one.', 'cat_id from prd_key'),
      ],
      quiz: [
        ask('Your check query for duplicate keys gives no rows. What does it mean?', ['The query is broken', 'The key is clean', 'The table is empty for sure', 'You must run it again'], 1, 'The query shows only problems. No rows means no problems.'),
        ask('How do you keep only the newest row of each customer?', ['SELECT DISTINCT', 'GROUP BY name', 'ROW_NUMBER by date, newest first, and keep number 1', 'ORDER BY cst_id'], 2, 'DISTINCT does not help, because the rows are not fully equal.'),
        ask("What is the result of SUBSTRING('CO-RF-FR-R92B-58', 1, 5)?", ['CO-RF', 'FR-R92B', 'CO-RF-', 'RF-FR'], 0, 'It starts at character 1 and takes 5 characters.'),
        ask('What does LEAD do?', ['Reads the row before', 'Sorts the table', 'Counts rows', 'Reads the row after'], 3, 'LAG reads the row before and LEAD reads the row after.'),
        ask('Why do you use UPPER(TRIM(cst_gndr)) in the CASE?', ['To make the text longer', 'So that " m" and "M" are handled the same way', 'To find NULL', 'It is needed in every CASE'], 1, 'Small letters and spaces would not match without it.'),
        ask('The end date of a product is empty after the cleaning. What does it mean?', ['It is an error', 'The product was deleted', 'It is the current row', 'The cost is missing'], 2, 'There is no next row, so this price is still valid.'),
      ],
      activities: [
        todo('Easy', 'Find hidden spaces', 'Write one query that shows all customers with extra spaces in the first name or in the last name. Show the id and both names. Then count them.', 'Compare each column with TRIM of the same column. Use OR.', 'SELECT cst_id, cst_firstname, cst_lastname\nFROM bronze.crm_cust_info\nWHERE cst_firstname != TRIM(cst_firstname)\n   OR cst_lastname != TRIM(cst_lastname);\n\nSELECT COUNT(*)\nFROM bronze.crm_cust_info\nWHERE cst_firstname != TRIM(cst_firstname)\n   OR cst_lastname != TRIM(cst_lastname);'),
        todo('Medium', 'Which product changed most?', 'Use bronze.crm_prd_info. 1) Find the products (prd_key) that have more than one row. 2) For each row show the start date, the cost, and the cost of the row before. 3) Show the difference between the two costs.', 'LAG is the opposite of LEAD. Use COUNT(*) OVER (PARTITION BY prd_key) to find products with many rows.', 'SELECT\n    prd_key,\n    prd_start_dt,\n    prd_cost,\n    previous_cost,\n    prd_cost - previous_cost AS difference\nFROM (\n    SELECT\n        prd_key, prd_start_dt, prd_cost,\n        LAG(prd_cost) OVER (PARTITION BY prd_key ORDER BY prd_start_dt) AS previous_cost,\n        COUNT(*) OVER (PARTITION BY prd_key) AS versions\n    FROM bronze.crm_prd_info\n) t\nWHERE versions > 1\nORDER BY prd_key, prd_start_dt;'),
        todo('Hard', 'One quality report', 'Write one query that gives a small report about silver.crm_cust_info with two columns: check_name and problems. Checks: 1) duplicate or empty cst_id, 2) spaces in names, 3) gender values that are not Male, Female or n/a, 4) create dates in the future. All numbers should be 0.', 'Write one SELECT for each check and join them with UNION ALL.', "SELECT 'duplicate or empty id' AS check_name, COUNT(*) AS problems\nFROM (\n    SELECT cst_id FROM silver.crm_cust_info\n    GROUP BY cst_id\n    HAVING COUNT(*) > 1 OR cst_id IS NULL\n) d\nUNION ALL\nSELECT 'spaces in names', COUNT(*)\nFROM silver.crm_cust_info\nWHERE cst_firstname != TRIM(cst_firstname)\n   OR cst_lastname != TRIM(cst_lastname)\nUNION ALL\nSELECT 'wrong gender value', COUNT(*)\nFROM silver.crm_cust_info\nWHERE cst_gndr IS NULL OR cst_gndr NOT IN ('Male', 'Female', 'n/a')\nUNION ALL\nSELECT 'date in the future', COUNT(*)\nFROM silver.crm_cust_info\nWHERE cst_create_date > GETDATE();"),
      ],
    },
    {
      id: 'warehouse-4',
      start: sec('2:42:48'),
      end: sec('3:28:09'),
      title: 'Silver layer: sales, ERP tables and the load',
      summary: 'You will repair wrong dates and prices in the sales table, clean the three ERP tables, and put everything into one procedure.',
      chapters: [chapter('2:42:48', 'Clean crm_sales_details'), chapter('2:59:38', 'Clean erp_cust_az12'), chapter('3:08:38', 'Clean erp_loc_a101'), chapter('3:14:16', 'Load erp_px_cat_g1v2'), chapter('3:18:38', 'Silver procedure'), chapter('3:24:29', 'Data flow and commit')],
      setup: [
        'Finish part 3 first. silver.crm_cust_info and silver.crm_prd_info must have data.',
        'Change the silver sales table: the three date columns must have the type DATE.',
      ],
      sections: [
        note('2:43:30', 'Can the tables be joined?', [
          'First check if every sale has a known product and a known customer. No rows means all keys match.',
        ], 'SELECT *\nFROM bronze.crm_sales_details\nWHERE sls_prd_key NOT IN (SELECT prd_key FROM silver.crm_prd_info)\n   OR sls_cust_id NOT IN (SELECT cst_id FROM silver.crm_cust_info);'),
        note('2:46:00', 'Dates that are numbers', [
          'The dates are saved as numbers like 20101229. A good date has 8 digits. Some order dates are 0 or too short. There are 19 of them.',
          'You cannot know the real date, so you make it NULL. For the others, SQL Server needs two steps: number to text, then text to date.',
        ], 'CASE\n    WHEN sls_order_dt = 0 OR LEN(sls_order_dt) != 8 THEN NULL\n    ELSE CAST(CAST(sls_order_dt AS VARCHAR) AS DATE)\nEND AS sls_order_dt'),
        note('2:51:00', 'Is the order of dates correct?', [
          'An order must come before the shipping and before the due date. This query finds rows that break the rule.',
        ], 'SELECT *\nFROM bronze.crm_sales_details\nWHERE sls_order_dt > sls_ship_dt\n   OR sls_order_dt > sls_due_dt;'),
        note('2:52:30', 'Check the business rule', [
          'The rule is: sales = quantity x price. Zero, negative and empty values are not allowed.',
          'Do not fix it alone. Ask the owner of the data. Sometimes they fix it in the source. If not, you agree on a rule for the warehouse.',
        ], 'SELECT DISTINCT sls_sales, sls_quantity, sls_price\nFROM bronze.crm_sales_details\nWHERE sls_sales != sls_quantity * sls_price\n   OR sls_sales IS NULL OR sls_quantity IS NULL OR sls_price IS NULL\n   OR sls_sales <= 0 OR sls_quantity <= 0 OR sls_price <= 0;'),
        note('2:55:30', 'Repair sales and price', [
          'If sales is wrong, calculate it from quantity and price. If the price is missing or negative, calculate it from sales and quantity.',
          'ABS makes a negative number positive. NULLIF changes 0 to NULL, so you never divide by zero.',
        ], 'CASE\n    WHEN sls_sales IS NULL OR sls_sales <= 0\n         OR sls_sales != sls_quantity * ABS(sls_price)\n    THEN sls_quantity * ABS(sls_price)\n    ELSE sls_sales\nEND AS sls_sales,\nsls_quantity,\nCASE\n    WHEN sls_price IS NULL OR sls_price <= 0\n    THEN sls_sales / NULLIF(sls_quantity, 0)\n    ELSE sls_price\nEND AS sls_price'),
        note('2:59:38', 'ERP customers: extra letters in the key', [
          'Some ids start with NAS. The CRM does not have these letters, so the join fails. SUBSTRING removes them.',
        ], "CASE\n    WHEN cid LIKE 'NAS%' THEN SUBSTRING(cid, 4, LEN(cid))\n    ELSE cid\nEND AS cid"),
        note('3:03:00', 'Birthdays in the future', [
          'A birthday in the future is wrong, so it becomes NULL. Very old birthdays are strange but possible. Report them, do not delete them.',
          'The gender column has F, Female, M, Male, spaces and empty values. Make three clean values from them.',
        ], "CASE WHEN bdate > GETDATE() THEN NULL ELSE bdate END AS bdate,\nCASE\n    WHEN UPPER(TRIM(gen)) IN ('F', 'FEMALE') THEN 'Female'\n    WHEN UPPER(TRIM(gen)) IN ('M', 'MALE') THEN 'Male'\n    ELSE 'n/a'\nEND AS gen"),
        note('3:08:38', 'ERP locations: one name for each country', [
          'The id has a minus that the CRM does not have. REPLACE removes it.',
          'The same country is written as US, USA and United States. If you do not fix it, a report shows three countries.',
        ], "REPLACE(cid, '-', '') AS cid,\nCASE\n    WHEN TRIM(cntry) = 'DE' THEN 'Germany'\n    WHEN TRIM(cntry) IN ('US', 'USA') THEN 'United States'\n    WHEN TRIM(cntry) = '' OR cntry IS NULL THEN 'n/a'\n    ELSE TRIM(cntry)\nEND AS cntry"),
        note('3:14:16', 'ERP categories: already clean', [
          'Do the same checks here. This table has no problems, so you copy it as it is.',
          'You still load it into silver. Then gold needs only the silver layer and never reads from bronze.',
        ]),
        note('3:18:38', 'One procedure for silver', [
          'Put all six loads in silver.load_silver. For each table: TRUNCATE, then INSERT.',
          'Use the same messages, times and error handling as in bronze. When all procedures look the same, they are easy to read.',
        ], 'EXEC bronze.load_bronze;\nEXEC silver.load_silver;'),
        note('3:24:29', 'Save your checks', [
          'Add the silver tables to your data flow drawing and save your scripts in Git.',
          'Keep the check queries in a file quality_checks_silver.sql. Run them after each load.',
        ]),
      ],
      terms: [
        term('Business rule', 'A rule that the company decides.', 'sales = quantity x price'),
        term('Referential integrity', 'Every key in one table exists in the other table.', 'Each sale has a known customer'),
        term('CAST', 'Changes the type of a value.', "CAST('20101229' AS DATE)"),
        term('ABS', 'Makes a negative number positive.', 'ABS(-5) -> 5'),
        term('NULLIF', 'Gives NULL when two values are equal.', 'NULLIF(sls_quantity, 0)'),
        term('NULL', 'No value. It is not 0 and not an empty text.', 'sls_order_dt IS NULL'),
        term('LIKE', 'Compares text with a pattern.', "cid LIKE 'NAS%'"),
        term('Invalid value', 'A value that cannot be true.', 'A birthday in the year 2050'),
        term('Out of range', 'A value outside the limits you expect.', 'bdate < 1924-01-01'),
        term('n/a', 'Not available. The project uses it for missing text.', "ELSE 'n/a'"),
        term('Data enrichment', 'Adding useful data that was not there.', 'Price from sales and quantity'),
        term('Quality check', 'A query that shows problems. No rows is good.', 'quality_checks_silver.sql'),
        term('EXEC', 'Runs a stored procedure.', 'EXEC silver.load_silver'),
      ],
      quiz: [
        ask('What do you do with an order date of 0?', ['Delete the sale', 'Use the date of today', 'Set it to NULL', 'Keep it as 0'], 2, 'The sale is real, only the date is unknown. NULL means unknown.'),
        ask('Why NULLIF(sls_quantity, 0) in a division?', ['To round the number', 'To stop a "divide by zero" error', 'To count rows', 'To make it positive'], 1, 'A number divided by NULL gives NULL, not an error.'),
        ask('Sales is empty, quantity is 2 and price is -10. What is the correct sales value?', ['20', '-20', '0', '5'], 0, 'quantity x ABS(price) = 2 x 10.'),
        ask('Why do you load the category table into silver when it is already clean?', ['To make it bigger', 'SQL Server needs it', 'By mistake', 'So gold reads only from silver'], 3, 'Each layer reads only from the layer before.'),
        ask('A customer was born in 1920. What is the best thing to do?', ['Delete the customer', 'Change it to 1990', 'Keep it and report it', 'Set the name to n/a'], 2, 'It is strange but possible. Only impossible values are removed.'),
        ask('Who should decide how to repair wrong sales numbers?', ['Only you', 'The owner of the data together with you', 'The database', 'The customer'], 1, 'The rule must be agreed, because it changes the numbers in reports.'),
      ],
      activities: [
        todo('Easy', 'Text to date', "Write a SELECT that changes these three numbers into dates: 20260105, 0 and 5489. The wrong ones must become NULL. Use: FROM (VALUES (20260105), (0), (5489)) AS t(d).", 'Check LEN(d) != 8 first. Then cast to VARCHAR, then to DATE.', 'SELECT\n    d,\n    CASE\n        WHEN d = 0 OR LEN(d) != 8 THEN NULL\n        ELSE CAST(CAST(d AS VARCHAR) AS DATE)\n    END AS clean_date\nFROM (VALUES (20260105), (0), (5489)) AS t(d);\n-- 2026-01-05, NULL, NULL'),
        todo('Medium', 'Before and after', 'Show what your cleaning changed. Write a query with one row for each sale where the sales value or the price is different between bronze and silver. Show the order number, the product, the old and the new sales, and the old and the new price.', 'Join on sls_ord_num and sls_prd_key. A NULL is never equal to a number, so check IS NULL too.', 'SELECT\n    b.sls_ord_num,\n    b.sls_prd_key,\n    b.sls_sales AS old_sales,\n    s.sls_sales AS new_sales,\n    b.sls_price AS old_price,\n    s.sls_price AS new_price\nFROM bronze.crm_sales_details b\nJOIN silver.crm_sales_details s\n    ON b.sls_ord_num = s.sls_ord_num\n   AND b.sls_prd_key = s.sls_prd_key\nWHERE b.sls_sales IS NULL OR b.sls_sales != s.sls_sales\n   OR b.sls_price IS NULL OR b.sls_price != s.sls_price;'),
        todo('Hard', 'Clean a new table', 'The company sends a new file with phone orders. Create this table: bronze.phone_orders(order_no NVARCHAR(20), cid NVARCHAR(50), order_dt INT, amount INT, cntry NVARCHAR(50)). Insert five rows with problems: a duplicate, spaces, a bad date, a negative amount, and USA. Then create silver.phone_orders and write one INSERT that fixes all five problems.', 'Use ROW_NUMBER for the duplicate, and the same rules as in this lesson for the rest.', "CREATE TABLE bronze.phone_orders (\n    order_no NVARCHAR(20), cid NVARCHAR(50), order_dt INT, amount INT, cntry NVARCHAR(50)\n);\nINSERT INTO bronze.phone_orders VALUES\n    ('P1', 'AW-00011000', 20260105, 50, 'Germany'),\n    ('P1', 'AW-00011000', 20260105, 50, 'Germany'),\n    ('P2', ' AW-00011001 ', 20260106, 30, 'DE'),\n    ('P3', 'AW-00011002', 0, 20, 'France'),\n    ('P4', 'AW-00011003', 20260107, -40, 'USA');\n\nCREATE TABLE silver.phone_orders (\n    order_no NVARCHAR(20), cid NVARCHAR(50), order_dt DATE, amount INT, cntry NVARCHAR(50),\n    dwh_create_date DATETIME2 DEFAULT GETDATE()\n);\n\nINSERT INTO silver.phone_orders (order_no, cid, order_dt, amount, cntry)\nSELECT\n    TRIM(order_no),\n    REPLACE(TRIM(cid), '-', ''),\n    CASE WHEN order_dt = 0 OR LEN(order_dt) != 8 THEN NULL\n         ELSE CAST(CAST(order_dt AS VARCHAR) AS DATE) END,\n    ABS(amount),\n    CASE WHEN TRIM(cntry) = 'DE' THEN 'Germany'\n         WHEN TRIM(cntry) IN ('US', 'USA') THEN 'United States'\n         WHEN TRIM(cntry) = '' OR cntry IS NULL THEN 'n/a'\n         ELSE TRIM(cntry) END\nFROM (\n    SELECT *, ROW_NUMBER() OVER (PARTITION BY order_no ORDER BY order_dt DESC) AS n\n    FROM bronze.phone_orders\n) t\nWHERE n = 1;\n\nSELECT * FROM silver.phone_orders;  -- 4 rows"),
      ],
    },
    {
      id: 'warehouse-5',
      start: sec('3:28:09'),
      end: sec('4:23:09'),
      title: 'Gold layer: the star schema',
      summary: 'You will learn data modeling, build two dimensions and one fact table as views, and write a data catalog for the users.',
      chapters: [
        chapter('3:28:09', 'Gold: the process'), chapter('3:29:39', 'Data modeling'), chapter('3:32:17', 'Star and snowflake'), chapter('3:34:06', 'Dimensions and facts'), chapter('3:39:04', 'dim_customers'),
        chapter('3:55:30', 'dim_products'), chapter('4:02:43', 'fact_sales'), chapter('4:08:48', 'Draw the star schema'), chapter('4:13:58', 'Data catalog'), chapter('4:16:40', 'Data flow and commit'),
      ],
      setup: [
        'Finish parts 3 and 4 first. All six silver tables must have data: run EXEC silver.load_silver;',
        'Gold has only views. A view saves the query, not the data, so there is nothing to load.',
      ],
      sections: [
        note('3:29:39', 'What is data modeling?', [
          'Data modeling means to put raw tables into an order that people understand.',
          'Conceptual model: only the big things, like customer and order. Logical model: also the columns and keys. Physical model: the real tables with data types.',
        ]),
        note('3:32:17', 'Star or snowflake', [
          'Star schema: one fact table in the middle and dimensions around it. It is easy to read and good for reports.',
          'Snowflake schema: the dimensions are split into smaller tables. It saves some space, but you need more joins.',
          'This project uses a star schema.',
        ], '        dim_customers\n              |\n         fact_sales\n              |\n        dim_products'),
        note('3:34:06', 'Dimension or fact?', [
          'A dimension describes something: who, what, where. For example the name and country of a customer.',
          'A fact is something that happened, with numbers and dates: how much, how many. For example one sale.',
        ]),
        note('3:39:04', 'dim_customers: join three tables', [
          'Start with the main table and use LEFT JOIN for the others. With INNER JOIN you would lose customers who are not in the ERP.',
          'After the join, check that no customer is there twice. A join can make extra rows.',
        ], 'SELECT cst_id, COUNT(*)\nFROM (\n    SELECT ci.cst_id\n    FROM silver.crm_cust_info ci\n    LEFT JOIN silver.erp_cust_az12 ca ON ci.cst_key = ca.cid\n    LEFT JOIN silver.erp_loc_a101 la ON ci.cst_key = la.cid\n) t\nGROUP BY cst_id\nHAVING COUNT(*) > 1;'),
        note('3:44:00', 'Two sources, one gender', [
          'Both systems have a gender, and sometimes they do not agree. Ask which system is the master. Here it is the CRM.',
          'So take the CRM value. Only when it is n/a, take the ERP value.',
        ], "CASE\n    WHEN ci.cst_gndr != 'n/a' THEN ci.cst_gndr\n    ELSE COALESCE(ca.gen, 'n/a')\nEND AS gender"),
        note('3:49:30', 'Friendly names and a surrogate key', [
          'Give the columns names that everyone understands. cst_firstname becomes first_name.',
          'A surrogate key is a simple number that you make yourself to connect the tables. Then your model does not depend on the keys of the source.',
          'Know the limit: ROW_NUMBER in a view is calculated each time. The numbers can change when new customers arrive, so do not save them in other places.',
        ], "CREATE VIEW gold.dim_customers AS\nSELECT\n    ROW_NUMBER() OVER (ORDER BY ci.cst_id) AS customer_key,\n    ci.cst_id             AS customer_id,\n    ci.cst_key            AS customer_number,\n    ci.cst_firstname      AS first_name,\n    ci.cst_lastname       AS last_name,\n    la.cntry              AS country,\n    ci.cst_marital_status AS marital_status,\n    CASE WHEN ci.cst_gndr != 'n/a' THEN ci.cst_gndr\n         ELSE COALESCE(ca.gen, 'n/a') END AS gender,\n    ca.bdate              AS birthdate,\n    ci.cst_create_date    AS create_date\nFROM silver.crm_cust_info ci\nLEFT JOIN silver.erp_cust_az12 ca ON ci.cst_key = ca.cid\nLEFT JOIN silver.erp_loc_a101 la ON ci.cst_key = la.cid;"),
        note('3:55:30', 'dim_products: only current products', [
          'The product table has old prices. The project does not need history, so keep only rows without an end date. This gives 295 products.',
          'Then join the categories.',
        ], 'CREATE VIEW gold.dim_products AS\nSELECT\n    ROW_NUMBER() OVER (ORDER BY pn.prd_start_dt, pn.prd_key) AS product_key,\n    pn.prd_id       AS product_id,\n    pn.prd_key      AS product_number,\n    pn.prd_nm       AS product_name,\n    pn.cat_id       AS category_id,\n    pc.cat          AS category,\n    pc.subcat       AS subcategory,\n    pc.maintenance,\n    pn.prd_cost     AS cost,\n    pn.prd_line     AS product_line,\n    pn.prd_start_dt AS start_date\nFROM silver.crm_prd_info pn\nLEFT JOIN silver.erp_px_cat_g1v2 pc ON pn.cat_id = pc.id\nWHERE pn.prd_end_dt IS NULL;'),
        note('4:02:43', 'fact_sales: change the keys', [
          'The sales table has the keys of the source. Join the dimensions and take your surrogate keys instead. This is called a data lookup.',
          'Order the columns: keys first, then dates, then numbers.',
        ], 'CREATE VIEW gold.fact_sales AS\nSELECT\n    sd.sls_ord_num  AS order_number,\n    pr.product_key,\n    cu.customer_key,\n    sd.sls_order_dt AS order_date,\n    sd.sls_ship_dt  AS shipping_date,\n    sd.sls_due_dt   AS due_date,\n    sd.sls_sales    AS sales_amount,\n    sd.sls_quantity AS quantity,\n    sd.sls_price    AS price\nFROM silver.crm_sales_details sd\nLEFT JOIN gold.dim_products pr ON sd.sls_prd_key = pr.product_number\nLEFT JOIN gold.dim_customers cu ON sd.sls_cust_id = cu.customer_id;'),
        note('4:06:30', 'Check that the tables fit', [
          'Join the fact with both dimensions and look for sales without a match. No rows is good.',
        ], 'SELECT *\nFROM gold.fact_sales f\nLEFT JOIN gold.dim_customers c ON c.customer_key = f.customer_key\nLEFT JOIN gold.dim_products p ON p.product_key = f.product_key\nWHERE c.customer_key IS NULL OR p.product_key IS NULL;'),
        note('4:08:48', 'One to many', [
          'Draw the three tables with lines. One customer can have zero, one or many sales. Each sale has exactly one customer.',
          'Write the rule sales = quantity x price next to the fact table.',
        ]),
        note('4:13:58', 'Write a data catalog', [
          'A data catalog explains each table and column: name, type and meaning, with an example. Then people do not have to ask you the same questions.',
        ], '| Column       | Type         | Description                      |\n| customer_key | BIGINT       | Surrogate key of the customer    |\n| country      | NVARCHAR(50) | Country, for example Australia   |'),
        note('4:16:40', 'Finish the project', [
          'Add the gold layer to the data flow drawing, commit the scripts and complete the README.',
          'Now you have a full project: raw files, clean tables, a model for reports and documentation.',
        ]),
      ],
      terms: [
        term('Data modeling', 'Putting tables and their connections into a clear order.', 'Star schema'),
        term('Star schema', 'One fact table in the middle and dimensions around it.', 'fact_sales + dim_customers'),
        term('Snowflake schema', 'A star schema with split dimensions.', 'dim_products -> dim_categories'),
        term('Dimension', 'A table that describes something.', 'gold.dim_customers'),
        term('Fact', 'A table with events and numbers.', 'gold.fact_sales'),
        term('Measure', 'A number that you can sum or average.', 'sales_amount'),
        term('Surrogate key', 'A simple key that you make yourself.', 'customer_key = 1, 2, 3'),
        term('Data lookup', 'A join that gets a value from another table.', 'customer_key for fact_sales'),
        term('Foreign key', 'A column that points to a key in another table.', 'fact_sales.customer_key'),
        term('View', 'A saved query that looks like a table.', 'CREATE VIEW gold.dim_products AS ...'),
        term('Master source', 'The system you trust when two systems do not agree.', 'CRM for gender'),
        term('COALESCE', 'Gives the first value that is not NULL.', "COALESCE(ca.gen, 'n/a')"),
        term('One-to-many', 'One row in a table matches many rows in another.', 'One customer, many sales'),
        term('Data catalog', 'A list that explains tables and columns.', 'docs/data_catalog.md'),
        term('Data integration', 'Joining data from many systems into one table.', 'CRM + ERP customers'),
      ],
      quiz: [
        ask('Which table is a fact table?', ['Customers with name and country', 'Products with category', 'Sales with date and amount', 'A list of countries'], 2, 'A fact is an event with numbers.'),
        ask('Why LEFT JOIN from the CRM customers to the ERP tables?', ['To keep all customers, also without ERP data', 'It is faster', 'To remove duplicates', 'INNER JOIN is not allowed in views'], 0, 'INNER JOIN would remove customers that have no match.'),
        ask('CRM says Male and ERP says Female. The CRM is the master. What do you show?', ['Female', 'n/a', 'Both', 'Male'], 3, 'The master source wins when it has a value.'),
        ask('What is a surrogate key?', ['The password of the table', 'A key that you make yourself for the model', 'The key from the source system', 'An empty column'], 1, 'It is only used to connect the tables of your warehouse.'),
        ask('How do you find the current version of a product here?', ['prd_end_dt IS NULL', 'prd_cost = 0', 'The lowest prd_id', 'prd_line = n/a'], 0, 'The current row has no end date.'),
        ask('What is stored in a gold view?', ['A copy of all rows', 'A CSV file', 'Only the query', 'A backup'], 2, 'The view reads from silver each time you use it.'),
      ],
      activities: [
        todo('Easy', 'Sales for each country', 'Use the gold layer. Show the total sales amount and the number of different orders for each country. The country with the highest sales comes first.', 'Join fact_sales with dim_customers on customer_key. Use COUNT(DISTINCT ...).', 'SELECT\n    c.country,\n    SUM(f.sales_amount) AS total_sales,\n    COUNT(DISTINCT f.order_number) AS orders\nFROM gold.fact_sales f\nLEFT JOIN gold.dim_customers c ON f.customer_key = c.customer_key\nGROUP BY c.country\nORDER BY total_sales DESC;'),
        todo('Medium', 'Products that nobody buys', 'Find all products in gold.dim_products that were never sold. Show the category, the product name and the cost. Then write a second query that counts them for each category.', 'LEFT JOIN from the products to the sales and keep the rows without a match.', 'SELECT p.category, p.product_name, p.cost\nFROM gold.dim_products p\nLEFT JOIN gold.fact_sales f ON f.product_key = p.product_key\nWHERE f.product_key IS NULL\nORDER BY p.category, p.product_name;\n\nSELECT p.category, COUNT(*) AS never_sold\nFROM gold.dim_products p\nLEFT JOIN gold.fact_sales f ON f.product_key = p.product_key\nWHERE f.product_key IS NULL\nGROUP BY p.category\nORDER BY never_sold DESC;'),
        todo('Hard', 'A customer report view', 'Create a view gold.report_customers with one row for each customer who bought something: name, age, country, number of orders, total sales, date of the last order, and a group. Groups: VIP when total sales are over 5000, Regular when they are over 1000, New for all others. Then count the customers in each group.', 'First make a CTE with one row for each customer. Then add the CASE outside.', "CREATE VIEW gold.report_customers AS\nWITH totals AS (\n    SELECT\n        customer_key,\n        COUNT(DISTINCT order_number) AS orders,\n        SUM(sales_amount) AS total_sales,\n        MAX(order_date) AS last_order\n    FROM gold.fact_sales\n    GROUP BY customer_key\n)\nSELECT\n    c.customer_key,\n    CONCAT(c.first_name, ' ', c.last_name) AS customer_name,\n    -- minus 1 when the birthday is still coming this year\n    DATEDIFF(year, c.birthdate, GETDATE())\n        - CASE WHEN DATEADD(year, DATEDIFF(year, c.birthdate, GETDATE()), c.birthdate) > GETDATE()\n               THEN 1 ELSE 0 END AS age,\n    c.country,\n    t.orders,\n    t.total_sales,\n    t.last_order,\n    CASE\n        WHEN t.total_sales > 5000 THEN 'VIP'\n        WHEN t.total_sales > 1000 THEN 'Regular'\n        ELSE 'New'\n    END AS customer_group\nFROM totals t\nJOIN gold.dim_customers c ON c.customer_key = t.customer_key;\nGO\nSELECT customer_group, COUNT(*) AS customers\nFROM gold.report_customers\nGROUP BY customer_group;"),
      ],
    },
  ],
}
