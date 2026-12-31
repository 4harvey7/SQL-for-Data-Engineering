import { sec, chapter, note, term, ask, todo } from './make.js'

export default {
  slug: 'apis',
  short: 'API extraction',
  length: '15 min',
  about: 'The E in ETL. How to get data out of an API: requests, status codes, passwords, pages of data and the problems you will meet.',
  video: { id: 'YST1sWFPDh4', title: "Extracting Data From APIs As Data Engineers - The Basics And Challenges You'll Run Into", channel: 'Seattle Data Guy', url: 'https://www.youtube.com/watch?v=YST1sWFPDh4' },
  parts: [
    {
      id: 'apis-1',
      start: 0,
      end: sec('15:28'),
      title: 'Extract data from an API',
      summary: 'You will learn what an API is, how a request works, how APIs check who you are, how to collect many pages of data, and what often goes wrong.',
      chapters: [
        chapter('0:00', 'Introduction to extract'), chapter('1:06', 'What is an API?'), chapter('2:54', 'Request and parsing'), chapter('5:55', 'Security and secrets'),
        chapter('6:40', 'Authentication methods'), chapter('9:02', 'Pagination'), chapter('11:08', 'More pagination'), chapter('12:25', 'Common challenges'), chapter('13:52', 'API changes'),
      ],
      setup: [
        'Install Python 3 from python.org. On Windows, tick "Add Python to PATH".',
        'Open a terminal and run: python -m pip install requests',
        'The activities use the free GitHub API. You do not need an account or a key for them.',
      ],
      sections: [
        note('0:00', 'Extract always comes first', [
          'ETL and ELT both start with extract. The most common sources are databases, APIs and file servers.',
          'APIs are the hardest of the three, because every company builds its API in its own way.',
        ]),
        note('1:06', 'What is an API?', [
          'API means application programming interface. It lets two programs talk to each other.',
          'Think of a restaurant. You are the client. The menu is the documentation. The waiter is the API. The kitchen is the server with the database. You order from the menu, and you do not need to know how the kitchen works.',
        ]),
        note('2:54', 'Endpoints and parameters', [
          'An endpoint is a URL that gives one kind of data, for example /customers.',
          'Parameters make the request more exact, for example only customers from one week. In Python you pass them as a dictionary.',
          'Most APIs you will use are REST APIs. Older systems may use SOAP.',
        ], 'import requests\n\nresponse = requests.get(\n    "https://api.github.com/repos/duckdb/duckdb/issues",\n    params={"state": "open", "per_page": 5},\n    timeout=30,\n)\nprint(response.status_code)'),
        note('4:03', 'GET and POST', [
          'GET asks for data. You will use it most of the time.',
          'POST sends data to the server. Some APIs also use POST for reports: you send a form with your filters and get the report back.',
        ]),
        note('4:50', 'Status codes', [
          'Every answer has a number. 200 means it worked.',
          'Numbers in the 400s usually mean a problem on your side: a wrong URL, a missing key or too many requests. Numbers in the 500s mean a problem on the server.',
          'Always check the number before you use the data. raise_for_status() stops the script when the request failed.',
        ], '200  OK\n401  You are not logged in\n404  This page does not exist\n429  Too many requests, slow down\n500  The server has a problem'),
        note('5:15', 'Parsing JSON', [
          'Most APIs answer with JSON. Some send a CSV or a zip file.',
          'response.json() turns the text into Python lists and dictionaries. Then you pick the fields you need.',
          'If you have many APIs, keep their settings in a list or a config file. Do not copy the same script many times.',
        ], 'issues = response.json()\nfor issue in issues:\n    print(issue["number"], issue["title"])'),
        note('6:40', 'How APIs check who you are', [
          'API key: a long secret text that you send with each request. It is simple, but anyone who finds the key can use it.',
          'Basic authentication: a username and a password. It has the same weakness.',
          'IP allowlist: only computers with a known address may call the API. If your key is correct but you get no access, ask about this.',
          'OAuth: you log in, get an access token and send that token. The token ends after some time, so your code must get a new one.',
          'Never write a key in your code. Put it in an environment variable, so it does not end up on GitHub.',
        ], 'import os\nimport requests\n\ntoken = os.environ["GITHUB_TOKEN"]\nresponse = requests.get(\n    "https://api.github.com/user",\n    headers={"Authorization": f"Bearer {token}"},\n    timeout=30,\n)'),
        note('9:20', 'Pagination: data comes in pages', [
          'An API does not send a million rows at once. It sends small pages, for example 100 rows. Your code must ask for the next page until there is no more.',
          'Offset: you say how many rows to skip. Limit 100 and offset 0, then offset 100, then 200. If new rows arrive while you read, you can miss rows or get them twice.',
          'Page number: you ask for page 1, then page 2, then page 3.',
        ]),
        note('10:50', 'Next links and cursors', [
          'Next link: each answer contains the URL of the next page. You follow it until it is empty. This is the easiest way, because you do not count anything.',
          'Cursor: the answer contains a marker that says where you stopped. You send it back to get the next page.',
        ], 'import requests\n\nurl = "https://api.github.com/repos/duckdb/duckdb/events"\nrows = []\n\nwhile url:\n    response = requests.get(url, timeout=30)\n    response.raise_for_status()\n    rows.extend(response.json())\n    # requests reads the "next" link for you. It is None on the last page.\n    url = response.links.get("next", {}).get("url")\n\nprint(len(rows), "events")'),
        note('12:25', 'Problems you will meet', [
          'Hidden limits: some APIs stop at 10,000 rows and do not tell you. Compare your row count with the number you expect.',
          'Nested calls: first you get all projects, then the sections of each project, then the tasks of each section. The number of calls grows very fast.',
          'Many APIs were made for apps, not for moving all data. So the documentation may not explain how to get everything.',
        ]),
        note('13:52', 'APIs change', [
          'Fields are added or removed, and endpoints disappear. In one real case this happened about every six months.',
          'This is why companies buy ready connectors. But no tool has a connector for every API, so you still need to know how to write your own.',
        ]),
      ],
      terms: [
        term('API', 'A way for two programs to talk to each other.', 'api.github.com'),
        term('REST API', 'The most common type of web API. You call URLs with GET, POST and so on.', 'GET /customers'),
        term('Endpoint', 'One URL of an API that gives one kind of data.', '/repos/duckdb/duckdb/events'),
        term('Parameter', 'Extra information in the request, like a filter.', 'params={"per_page": 100}'),
        term('GET', 'A request that asks for data.', 'requests.get(url)'),
        term('POST', 'A request that sends data to the server.', 'requests.post(url, json=data)'),
        term('Status code', 'A number that says if the request worked.', '200, 404, 500'),
        term('JSON', 'A text format with lists and key-value pairs.', '{"id": 1, "name": "Ana"}'),
        term('Parse', 'Read a text and turn it into data your code can use.', 'response.json()'),
        term('Authentication', 'Proving who you are.', 'API key, OAuth'),
        term('API key', 'A secret text that you send with each request.', 'X-API-Key: ...'),
        term('OAuth', 'A login method that gives your program an access token for a limited time.', 'Sign in with Google'),
        term('Pagination', 'Sending a big result in small pages.', '?page=2'),
        term('Cursor', 'A marker that says where the next page starts.', 'next_cursor'),
        term('Rate limit', 'The highest number of requests you may send in a time.', '60 per hour'),
      ],
      quiz: [
        ask('In the restaurant example, what is the documentation?', ['The waiter', 'The menu', 'The kitchen', 'The customer'], 1, 'The menu shows what you can order, like documentation shows what you can request.'),
        ask('You get status code 404. What does it mean?', ['Everything worked', 'The server crashed', 'The URL you asked for does not exist', 'You must wait one hour'], 2, 'Numbers in the 400s are usually a problem in your request.'),
        ask('Which request do you use most to read data?', ['GET', 'POST', 'DELETE', 'SEND'], 0, 'GET asks the server for data.'),
        ask('Why can offset pagination lose rows?', ['It is slow', 'It needs a password', 'It only works with CSV', 'The rows can move while you are reading'], 3, 'If rows are added or deleted, your next offset starts at the wrong place.'),
        ask('How do you know that there are no more pages with next links?', ['The status code is 500', 'There is no next link', 'The page has 100 rows', 'After 10 pages'], 1, 'You keep going while a next link exists.'),
        ask('Where should an API key be?', ['In the Python file', 'In the README', 'In an environment variable', 'In the URL of a public page'], 2, 'Then the key is not in your code and not on GitHub.'),
      ],
      activities: [
        todo('Easy', 'Your first API call', '1) Call https://api.github.com/repos/duckdb/duckdb with Python. 2) Print the status code. 3) Print the name, the number of stars and the main language. 4) Change the URL to a repository that does not exist and look at the status code.', 'The stars are in stargazers_count.', 'import requests\n\nresponse = requests.get("https://api.github.com/repos/duckdb/duckdb", timeout=30)\nprint(response.status_code)\n\nrepo = response.json()\nprint(repo["name"], repo["stargazers_count"], repo["language"])\n\nbad = requests.get("https://api.github.com/repos/duckdb/no-such-repo", timeout=30)\nprint(bad.status_code)  # 404'),
        todo('Medium', 'Collect every page', 'Get the names of all public repositories of the duckdb organization: https://api.github.com/orgs/duckdb/repos. 1) Ask for 100 per page. 2) Follow the next link until it is gone. 3) Print how many repositories you found.', 'Use a while loop and response.links. Only the first request needs params, because the next link already contains them.', 'import requests\n\nurl = "https://api.github.com/orgs/duckdb/repos"\nparams = {"per_page": 100}\nnames = []\n\nwhile url:\n    response = requests.get(url, params=params, timeout=30)\n    response.raise_for_status()\n    names += [repo["name"] for repo in response.json()]\n    url = response.links.get("next", {}).get("url")\n    params = None  # the next link already has them\n\nprint(len(names), "repositories")'),
        todo('Hard', 'A safe extract function', 'Real jobs must survive small problems. Write a function get_json(url) that: 1) waits and tries again when the status is 429 or in the 500s, 2) tries at most 4 times and waits longer each time, 3) stops with an error for other problems like 404, 4) returns the JSON. Test it with a good URL and a wrong URL.', 'Wait 1, 2 and 4 seconds: 2 ** attempt. After the last try, call raise_for_status().', 'import time\nimport requests\n\n\ndef get_json(url, tries=4):\n    for attempt in range(tries):\n        response = requests.get(url, timeout=30)\n        can_retry = response.status_code == 429 or response.status_code >= 500\n        if can_retry and attempt < tries - 1:\n            time.sleep(2 ** attempt)  # 1, 2, 4 seconds\n            continue\n        response.raise_for_status()  # stops here for 404 and after the last try\n        return response.json()\n\n\nprint(get_json("https://api.github.com/repos/duckdb/duckdb")["name"])\n\ntry:\n    get_json("https://api.github.com/repos/duckdb/no-such-repo")\nexcept requests.HTTPError as error:\n    print("Stopped:", error)'),
      ],
    },
  ],
}
