import { sec, chapter, note, term, ask, todo } from './make.js'

export default {
  slug: 'crypto',
  short: 'API project',
  length: '51 min',
  about: 'Your first small pipeline in Python: call a crypto price API, save the data to a CSV file again and again, clean it with pandas and make a chart.',
  note: 'The video is from 2022. pandas removed df.append() after that, so use pd.concat() as shown in the notes. The code file of the video also shows an API key. Never do that with your own key.',
  code: { url: 'https://github.com/AlexTheAnalyst/PortfolioProjects/blob/main/Automate%20API%20Extraction%20%2B%20Appending%20Data%20%2B%20Extra%20--%20Project.ipynb', label: 'notebook on GitHub', credit: 'By Alex The Analyst.' },
  video: { id: 'KB2CtEDrglY', title: 'Automating Crypto Website API Pull Using Python | Data Analyst Project', channel: 'Alex The Analyst', url: 'https://www.youtube.com/watch?v=KB2CtEDrglY' },
  parts: [
    {
      id: 'crypto-1',
      start: 0,
      end: sec('51:13'),
      title: 'Automate an API pull with Python',
      summary: 'You will turn one API call into a function, run it on a timer, add every result to a CSV file, change the shape of the data with pandas and draw two charts.',
      chapters: [chapter('0:00', 'Intro'), chapter('1:04', 'Automate the data pull'), chapter('17:55', 'Save to CSV'), chapter('25:08', 'Transform the data'), chapter('39:21', 'Visualize the data'), chapter('49:22', 'Outro')],
      setup: [
        'Install the tools: python -m pip install requests pandas seaborn notebook',
        'Create a free account at coinmarketcap.com/api and copy your API key. Check the limits of the free plan there, because they can change.',
        'Save the key as an environment variable. In PowerShell: $env:CMC_API_KEY = "your key". It works only in that window, so start Jupyter from the same window.',
        'Start Jupyter with: python -m notebook. Then create a new Python notebook.',
        'The video starts from an older video by the same teacher about this API. The first note below has the starting code, so you can begin here.',
      ],
      sections: [
        note('1:04', 'The starting script', [
          'The script calls the listings endpoint of CoinMarketCap. The parameters say how many coins you want and in which currency.',
          'The key goes into the headers. Here we read it from an environment variable.',
        ], 'import os\nimport requests\nimport pandas as pd\n\nURL = "https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest"\n\nresponse = requests.get(\n    URL,\n    params={"start": 1, "limit": 15, "convert": "USD"},\n    headers={"X-CMC_PRO_API_KEY": os.environ["CMC_API_KEY"]},\n    timeout=30,\n)\nresponse.raise_for_status()\ndata = response.json()'),
        note('2:00', 'json_normalize: from JSON to a table', [
          'The price is deep inside the JSON: quote, then USD, then price. pd.json_normalize makes one flat table from it.',
          'The new column names show the path, with dots between the names.',
        ], 'df = pd.json_normalize(data["data"])\ndf[["name", "quote.USD.price"]].head()'),
        note('2:50', 'Add your own timestamp', [
          'Add a column with the time of your run. Then you can see which rows came from which run, and if a run is missing.',
          'The API also sends a last_updated time. That is when their system changed the price. It is not the time of your run.',
        ], 'df["timestamp"] = pd.Timestamp.now()'),
        note('6:20', 'Put the code in a function', [
          'You want to run the same steps many times, so put them in a function. Everything that must happen in each run goes inside: call the API, make the table, add the timestamp, save.',
          'The video limits the request to 15 coins. Small tests are faster and use less of your free limit.',
        ]),
        note('9:15', 'Run it on a timer', [
          'A for loop calls the function, and sleep(60) waits one minute between the calls.',
          'The free plan in the video allowed 333 runs per day, so the loop stops at 333. Always know your limit before you write a loop.',
          'This is fine for learning. A real pipeline uses a scheduler like cron or Airflow, because a loop stops when your laptop sleeps.',
        ], 'from time import sleep\n\nfor i in range(5):\n    api_runner()\n    print("Run", i + 1, "completed")\n    sleep(60)  # seconds'),
        note('14:00', 'The global variable problem', [
          'In the video the first runs saved nothing, because the function changed its own local copy of df. The fix there is the word global.',
          'A cleaner way is to return the new table from the function and join the tables outside.',
          'In new pandas, df.append() does not exist. Use pd.concat.',
        ], '# old, does not work in new pandas:\n# df = df.append(df2)\n\ndf = pd.concat([df, df2], ignore_index=True)'),
        note('17:55', 'Save each run to a CSV file', [
          'Data in memory is lost when the computer stops. A file stays.',
          'First run: the file does not exist, so write it with the column names. Next runs: open it in append mode (mode "a") and leave the column names out. If not, you get a header line after every 15 rows.',
          'index=False also removes the extra number column that you see in the video.',
        ], 'import os\n\nFILE = "crypto.csv"\n\ndef save(df):\n    is_new = not os.path.isfile(FILE)\n    df.to_csv(FILE, mode="a", header=is_new, index=False)'),
        note('25:30', 'Read big and small numbers', [
          'pandas shows some numbers like 1.2e+09. This option shows normal numbers with five decimals. It changes only the display, not the data.',
        ], "pd.set_option('display.float_format', lambda x: '%.5f' % x)"),
        note('29:00', 'Group and average', [
          'After many runs, each coin has many rows. groupby puts the rows of one coin together, like GROUP BY in SQL. Then you need a calculation, here the mean.',
        ], 'changes = ["1h", "24h", "7d", "30d", "60d", "90d"]\ncols = [f"quote.USD.percent_change_{c}" for c in changes]\n\ndf3 = df.groupby("name", sort=False)[cols].mean()'),
        note('32:30', 'From wide to long', [
          'The table is wide: one column for each time period. Most chart tools want a long table: one row for each coin and period.',
          'The video uses stack, to_frame, a new index and rename. melt does the same in one step.',
          'Then remove the long text from the names, so the chart is easy to read.',
        ], 'long = df3.reset_index().melt(\n    id_vars="name", var_name="percent_change", value_name="values"\n)\nlong["percent_change"] = long["percent_change"].str.replace(\n    "quote.USD.percent_change_", "", regex=False\n)'),
        note('39:21', 'Two charts', [
          'The first chart shows how much each coin changed over each period. hue gives each coin its own color.',
          'The second chart shows only Bitcoin over your runs. Let your pipeline run for some days and the line gets interesting.',
        ], 'import seaborn as sns\n\nsns.catplot(x="percent_change", y="values", hue="name", data=long, kind="point")\n\nbitcoin = df[df["name"] == "Bitcoin"]\nsns.lineplot(x="timestamp", y="quote.USD.price", data=bitcoin)'),
      ],
      terms: [
        term('pandas', 'A Python library for tables.', 'import pandas as pd'),
        term('DataFrame', 'A table in pandas with rows and columns.', 'df.head()'),
        term('json_normalize', 'Makes a flat table from nested JSON.', 'pd.json_normalize(data["data"])'),
        term('Nested JSON', 'JSON with objects inside other objects.', 'quote -> USD -> price'),
        term('Header (request)', 'Extra information sent with a request, often the API key.', 'X-CMC_PRO_API_KEY'),
        term('Timestamp', 'The date and time when something happened.', '2026-01-05 14:30:00'),
        term('Append', 'Add new rows at the end. Old rows stay.', 'mode="a"'),
        term('CSV', 'A text file with values between commas.', 'crypto.csv'),
        term('Local variable', 'A variable that exists only inside a function.', 'df2 in api_runner()'),
        term('groupby', 'Put rows with the same value together, like GROUP BY in SQL.', 'df.groupby("name")'),
        term('Wide table', 'Many columns, one for each measure.', '1h, 24h, 7d as columns'),
        term('Long table', 'Many rows, one for each measure.', 'name, period, value'),
        term('Environment variable', 'A setting outside your code. Good for secrets.', 'os.environ["CMC_API_KEY"]'),
      ],
      quiz: [
        ask('Why do you add your own timestamp column?', ['The API needs it', 'To know which run made each row', 'To make the file smaller', 'To sort the coins'], 1, 'It shows when your script ran and if a run is missing.'),
        ask('What does pd.json_normalize do?', ['It sorts JSON', 'It checks the API key', 'It makes a flat table from nested JSON', 'It saves a CSV'], 2, 'Nested fields become columns like quote.USD.price.'),
        ask('Why is header off when you append to a file that exists?', ['The column names would appear again inside the data', 'It is faster', 'CSV files have no header', 'pandas gives an error'], 0, 'The file already has the column names in the first line.'),
        ask('Which code adds rows in new pandas?', ['df.append(df2)', 'df + df2', 'df.push(df2)', 'pd.concat([df, df2])'], 3, 'append() was removed. concat joins the two tables.'),
        ask('Why does the loop in the video stop at 333 runs?', ['Python cannot count more', 'It was the daily limit of the free plan', 'The file is full', 'There are 333 coins'], 1, 'Know the rate limit before you call an API in a loop.'),
        ask('Which shape do most chart tools want?', ['Wide', 'Long', 'Nested', 'Empty'], 1, 'One row for each point makes it easy to choose x, y and color.'),
      ],
      activities: [
        todo('Easy', 'Flatten JSON without an API', 'Copy the data below into Python: data = [{"name": "Bitcoin", "quote": {"USD": {"price": 100.5}}}, {"name": "Tether", "quote": {"USD": {"price": 1.0}}}]. 1) Make a flat table. 2) Rename the price column to price_usd. 3) Add a timestamp column. 4) Print the table.', 'Use pd.json_normalize and df.rename(columns={...}).', 'import pandas as pd\n\ndata = [\n    {"name": "Bitcoin", "quote": {"USD": {"price": 100.5}}},\n    {"name": "Tether", "quote": {"USD": {"price": 1.0}}},\n]\n\ndf = pd.json_normalize(data)\ndf = df.rename(columns={"quote.USD.price": "price_usd"})\ndf["timestamp"] = pd.Timestamp.now()\nprint(df)'),
        todo('Medium', 'Weather to CSV, three times', 'Use the free Open-Meteo API. It needs no key: https://api.open-meteo.com/v1/forecast?latitude=14.6&longitude=121&current=temperature_2m. 1) Write a function that gets the temperature now. 2) Add it to weather.csv with a timestamp. 3) Run it three times with 5 seconds between the runs. 4) Read the file and check that it has three rows and one header.', 'The temperature is in answer["current"]["temperature_2m"].', 'import os\nfrom time import sleep\nimport pandas as pd\nimport requests\n\nFILE = "weather.csv"\n\n\ndef run():\n    response = requests.get(\n        "https://api.open-meteo.com/v1/forecast",\n        params={"latitude": 14.6, "longitude": 121, "current": "temperature_2m"},\n        timeout=30,\n    )\n    response.raise_for_status()\n    row = {\n        "temperature": response.json()["current"]["temperature_2m"],\n        "timestamp": pd.Timestamp.now(),\n    }\n    is_new = not os.path.isfile(FILE)\n    pd.DataFrame([row]).to_csv(FILE, mode="a", header=is_new, index=False)\n\n\nfor i in range(3):\n    run()\n    sleep(5)\n\nprint(pd.read_csv(FILE))'),
        todo('Hard', 'A full ETL with three functions', 'Build a small pipeline with Open-Meteo. 1) extract(): get hourly=temperature_2m,rain for the next 7 days. 2) transform(): one row per day with the highest temperature and the total rain. 3) load(): save it to a table in DuckDB. 4) Run it two times. The table must still have one row for each day.', 'Install DuckDB with python -m pip install duckdb. CREATE OR REPLACE TABLE makes the load safe to run again.', 'import duckdb\nimport pandas as pd\nimport requests\n\n\ndef extract():\n    response = requests.get(\n        "https://api.open-meteo.com/v1/forecast",\n        params={"latitude": 14.6, "longitude": 121, "hourly": "temperature_2m,rain"},\n        timeout=30,\n    )\n    response.raise_for_status()\n    return response.json()["hourly"]\n\n\ndef transform(hourly):\n    df = pd.DataFrame(hourly)\n    df["day"] = pd.to_datetime(df["time"]).dt.date\n    return df.groupby("day", as_index=False).agg(\n        max_temperature=("temperature_2m", "max"),\n        total_rain=("rain", "sum"),\n    )\n\n\ndef load(daily):\n    with duckdb.connect("weather.duckdb") as con:\n        con.execute("CREATE OR REPLACE TABLE weather_daily AS SELECT * FROM daily")\n        print(con.sql("SELECT * FROM weather_daily ORDER BY day"))\n\n\nload(transform(extract()))'),
      ],
    },
  ],
}
