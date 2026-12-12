/* FIELDCRAFT curriculum: 12 months at ~6 h/week, 26 two-week modules of about 12 hours.
   Job-ready core by month 6 (modules 1–12); months 7–12 add CS depth, ML, applied AI and system design.
   Every area is covered at about half depth. "deep" lists optional resources for going further.
   WEEKS keeps its old name for state compatibility: each entry is now a module. */
const PHASES = [
 {
  "t": "Foundations",
  "sub": "Python, Git and SQL from zero",
  "weeks": [
   0,
   5
  ]
 },
 {
  "t": "Job-ready core",
  "sub": "pandas, statistics, APIs, the LLM API and strategy. Apply by month 6: Palantir Vilnius, n8n and EU-remote deployment roles",
  "weeks": [
   6,
   11
  ]
 },
 {
  "t": "CS and engineering",
  "sub": "Algorithms, craft, shipping, data engineering",
  "weeks": [
   12,
   17
  ]
 },
 {
  "t": "ML and applied AI",
  "sub": "Models, LLM apps, evals, security, system design",
  "weeks": [
   18,
   22
  ]
 },
 {
  "t": "Capstone and interviews",
  "sub": "A real deployment, then the interview loop",
  "weeks": [
   23,
   25
  ]
 }
];
const WEEKS = [
 {
  "t": "Python from zero: values, functions, control flow",
  "sk": [
   "py"
  ],
  "goal": "Write and run small Python programs from a terminal, and set up the tools you'll use for 26 weeks.",
  "why": "Every FDE task starts in a terminal and an editor. Being fluent with the basics frees your attention for the client's problem.",
  "learn": [
   [
    "Harvard CS50P · Lectures 0–2 (Functions, Conditionals, Loops)",
    "https://cs50.harvard.edu/python/",
    "Pause before every demo and predict the output out loud, then run it (PRIMM: predict, run, investigate, modify, make)."
   ],
   [
    "MIT Missing Semester 2026 · Course overview and the shell",
    "https://missing.csail.mit.edu/2026/",
    "Follow along in your own terminal. Don't just watch."
   ]
  ],
  "deep": [
   [
    "Python tutorial · Chapters 3–4",
    "https://docs.python.org/3/tutorial/",
    "Reference reading. Type every example rather than copying it."
   ],
   [
    "MIT 6.100L (OCW) · Introduction to CS and Programming using Python",
    "https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/",
    "The full MIT intro course, for more depth and harder problem sets."
   ],
   [
    "Automate the Boring Stuff with Python",
    "https://automatetheboringstuff.com/",
    "Practical scripts for office work. Good for extra reps."
   ]
  ],
  "practice": [
   "Install Python 3.12+, VS Code and Git. Create a GitHub repo called learning-log and commit a short note every study day.",
   "CS50P Problem Sets 0–2. Solve them yourself first. If you're stuck for 20 minutes, read the docs, not a solution.",
   "Finance warm-ups: a compound-interest function, a loan amortization table and an IRR-by-bisection function."
  ],
  "kata": "10 tiny programs from a blank file, with AI autocomplete off: FizzBuzz, tip calculator, temperature converter, compound interest table, simple budget tracker. 15-minute timebox each.",
  "ops": [
   0,
   1,
   3
  ],
  "explain": "Explain to a finance colleague what a function is, using an Excel formula as the analogy. Then describe one way the analogy breaks.",
  "check": [
   "Write a function that returns the future value of principal, rate and years, and call it with three inputs.",
   "Write a loop that prints a 12-month amortization schedule.",
   "Explain the difference between = and ==, and between print and return.",
   "Create a folder, write a .py file and run it from the terminal without a GUI."
  ],
  "cards": [
   [
    "What is the difference between return and print?",
    "return hands a value back to the caller so it can be used. print only displays text. A function with no return gives back None."
   ],
   [
    "What does int('42') + 1 evaluate to? Why does '42' + 1 fail?",
    "43. Python is strongly typed: strings and ints don't add implicitly. Convert with int() or str()."
   ],
   [
    "What are Python's falsy values?",
    "False, None, 0, 0.0, '' and empty containers ([], {}, set(), ()). Everything else is truthy."
   ],
   [
    "When do you use a while loop instead of a for loop?",
    "for iterates over a known sequence. while repeats until a condition changes, when you don't know the iteration count in advance (e.g. retry until input is valid)."
   ],
   [
    "What does range(2, 10, 3) produce?",
    "2, 5, 8. Start is inclusive, stop is exclusive, step is 3."
   ],
   [
    "What do pwd, ls, cd .. and mkdir do?",
    "Print the working directory, list files, move up one directory, make a directory."
   ],
   [
    "Write an f-string that shows price to 2 decimals.",
    "f\"{price:.2f}\". An f-string interpolates expressions and accepts format specs."
   ],
   [
    "Why should a function do one thing?",
    "It's easier to name, test, reuse and debug. Small functions compose into larger programs."
   ]
  ]
 },
 {
  "t": "Data structures, exceptions and Git",
  "sk": [
   "py",
   "eng"
  ],
  "goal": "Pick the right container for the job, handle errors deliberately and version every piece of work with Git.",
  "why": "Client data is messy and code changes constantly. Dictionaries, error handling and Git are your daily tools.",
  "learn": [
   [
    "Harvard CS50P · Lectures 3–4 (Exceptions, Libraries)",
    "https://cs50.harvard.edu/python/",
    "Before each lecture, write down what you think happens when the code fails. Then compare."
   ],
   [
    "Python tutorial · Chapter 5 (Data Structures)",
    "https://docs.python.org/3/tutorial/",
    "For each structure, write one finance example in your log."
   ]
  ],
  "deep": [
   [
    "MIT Missing Semester 2026 · Version Control and Git",
    "https://missing.csail.mit.edu/2026/version-control/",
    "This lecture explains Git's data model, which makes the commands make sense."
   ],
   [
    "Pro Git · Chapters 1–3",
    "https://git-scm.com/book/en/v2",
    "Free book. Chapter 3 on branching is the essential one."
   ],
   [
    "Learn Git Branching",
    "https://learngitbranching.js.org/",
    "Visual, interactive branching and rebasing drills."
   ]
  ],
  "practice": [
   "CS50P Problem Sets 3–4.",
   "Commit every exercise with a meaningful message. Create a branch, merge it, then create and resolve a merge conflict on purpose.",
   "Rebuild a word-frequency counter three ways: a dict, collections.Counter and pure loops. Compare which is clearest."
  ],
  "kata": "Start NeetCode 'Arrays & Hashing' with 4 easy problems (e.g. Contains Duplicate, Valid Anagram, Two Sum). 25-minute timebox. If you're stuck, read only the idea, close it and re-implement from memory the next day.",
  "ops": [
   7,
   9,
   26
  ],
  "explain": "Explain why looking up a key in a dict is fast but searching a list is slow. Do it without the words 'hash table' first, then with them.",
  "check": [
   "Count word frequencies in a paragraph with a dict and print the top 3.",
   "Catch a ValueError when converting user input to a number, and ask again.",
   "From memory: initialise a repo, commit, create a branch, merge it and push to GitHub.",
   "For four scenarios, choose list, dict, set or tuple and justify each choice."
  ],
  "cards": [
   [
    "List vs tuple vs set vs dict: one use case for each?",
    "List: ordered, mutable sequence. Tuple: ordered, immutable record. Set: unique members with fast membership tests. Dict: key → value lookup."
   ],
   [
    "Average cost of `x in my_set` vs `x in my_list`?",
    "Set: O(1) on average, thanks to hashing. List: O(n), a linear scan."
   ],
   [
    "What do try / except / else / finally each do?",
    "try: the risky code. except: handles a matching error. else: runs only if there was no error. finally: always runs (cleanup)."
   ],
   [
    "Why catch specific exceptions instead of using a bare except?",
    "A bare except hides bugs, even typos and Ctrl-C. Catch only what you can actually handle."
   ],
   [
    "d.get(k, default) vs d[k]?",
    "d[k] raises KeyError if k is missing. get returns the default instead (None if none is given)."
   ],
   [
    "What are Git's three areas?",
    "The working directory, the staging area (git add) and the repository history (git commit)."
   ],
   [
    "What is a Git branch, really?",
    "A movable pointer to a commit. Branches are cheap to create. HEAD points at the current branch."
   ],
   [
    "What makes a good commit message?",
    "A short imperative summary of what changed and why (about 50 characters), a blank line, then a body if needed. One logical change per commit."
   ],
   [
    "Write a list comprehension for the squares of even numbers 0–9.",
    "[x*x for x in range(10) if x % 2 == 0]"
   ]
  ],
  "dcomp": "An ambulance service's average response time rose 15% this year. Decompose it out loud for 20 minutes, then write it up: who decides what, which decisions drive response time, what data exists (calls, dispatch logs, GPS, shift rosters), and the first thing you'd check."
 },
 {
  "t": "Functions, testing and files",
  "sk": [
   "py"
  ],
  "goal": "Write functions that are easy to test, test them with pytest, and read and write real files.",
  "why": "FDEs ship code that other people depend on. Tests prove it works and let you change it without fear.",
  "learn": [
   [
    "Harvard CS50P · Lectures 5–6 (Unit Tests, File I/O)",
    "https://cs50.harvard.edu/python/",
    "Write the test before watching the solution."
   ],
   [
    "Berkeley CS61A text · Composing Programs, Chapter 1.6 (Higher-Order Functions)",
    "https://www.composingprograms.com/",
    "Berkeley's intro CS text. Do the examples by hand on paper first."
   ]
  ],
  "deep": [
   [
    "pytest · Getting started",
    "https://docs.pytest.org/en/stable/getting-started.html",
    "Learn assert, fixtures and pytest.raises."
   ],
   [
    "pytest · How to use fixtures",
    "https://docs.pytest.org/en/stable/how-to/fixtures.html",
    "Fixtures and parametrisation, for cleaner test suites."
   ]
  ],
  "practice": [
   "CS50P Problem Sets 5–6.",
   "Red, green, refactor: for one function, write 4 failing tests first, then the code, then clean it up.",
   "Read a messy CSV, filter it and write a clean CSV, with tests for empty files and bad rows."
  ],
  "kata": "NeetCode Arrays & Hashing: 4 more (e.g. Group Anagrams, Top K Frequent Elements, Product of Array Except Self). Also re-solve one problem from last week cold. Re-solving old problems is spaced practice. Then 1 OA Gym coding drill (Jobs → OA Gym) with AI off and the timer on: Palantir's online assessment is timed coding with no AI help, so practise exactly that.",
  "ops": [
   11,
   17,
   32
  ],
  "explain": "Why do tests make you faster, not slower? Use an example from your problem sets.",
  "check": [
   "Write a function and 4 pytest tests, including an edge case and an expected exception.",
   "Read a CSV with csv.DictReader, filter the rows and write the result to a new CSV.",
   "Pass a function as an argument (e.g. sorted with key=lambda ...) and explain what happens.",
   "Explain scope: what happens when a function assigns to a variable with the same name as a global?"
  ],
  "cards": [
   [
    "What is a pure function, and why is it easy to test?",
    "Its output depends only on its inputs and it has no side effects. The same input always gives the same output, so a test is just an assert."
   ],
   [
    "What does sorted(rows, key=lambda r: r['amount'], reverse=True) do?",
    "Returns a new list of the rows ordered by amount, largest first. key computes the value to compare for each item."
   ],
   [
    "Why use `with open(path) as f:`?",
    "It's a context manager: the file is closed even if an exception happens."
   ],
   [
    "What is red, green, refactor?",
    "Write a failing test (red), write the minimum code to pass it (green), then clean up the code with the tests as a safety net (refactor)."
   ],
   [
    "How do you test that a function raises ValueError in pytest?",
    "with pytest.raises(ValueError):\n    func(bad_input)"
   ],
   [
    "What is a higher-order function?",
    "A function that takes a function as an argument or returns one (e.g. map, sorted with key, decorators)."
   ],
   [
    "csv.reader vs csv.DictReader?",
    "reader yields lists indexed by position. DictReader yields dicts keyed by the header, so it keeps working if the column order changes."
   ],
   [
    "Three edge cases for a 'sum of transactions' function?",
    "An empty file, negative amounts (refunds), and malformed or missing values. Duplicates are a fourth."
   ]
  ],
  "dcomp": "A regional hospital takes 6 hours on average to discharge a patient, and beds stay blocked. 20 minutes: map the steps from 'doctor signs off' to 'bed cleaned', who owns each step, where the time goes, the data you'd need, and a one-week pilot."
 },
 {
  "t": "Objects, regex, CLIs and Project 1",
  "sk": [
   "py"
  ],
  "goal": "Model records with classes, validate text with regular expressions, and ship your first real tool.",
  "why": "Your first portfolio piece: a tool that turns messy exports into reliable numbers, which is the core of FDE work.",
  "learn": [
   [
    "Harvard CS50P · Lectures 7–9 (Regular Expressions, OOP, Et Cetera)",
    "https://cs50.harvard.edu/python/",
    "For OOP, predict what each method call prints before running it."
   ],
   [
    "MIT 6.100L (OCW, Fall 2022) · The object-oriented programming lectures",
    "https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/",
    "MIT's intro course. Do the finger exercises for those lectures."
   ]
  ],
  "deep": [
   [
    "Python · Regular Expression HOWTO",
    "https://docs.python.org/3/howto/regex.html",
    "The official regex guide."
   ]
  ],
  "practice": [
   "CS50P Problem Sets 7–8.",
   "Optional: send one solution to an Exercism Python mentor for free human code review (exercism.org/tracks/python)."
  ],
  "kata": "NeetCode Two Pointers: 3 problems (Valid Palindrome, Two Sum II, 3Sum) plus 1 cold re-solve. Plus 1 OA Gym coding drill, AI off.",
  "ops": [
   16,
   4
  ],
  "explain": "When should you use a class instead of a dict plus functions? Argue both sides.",
  "check": [
   "Define a class with __init__, a method, a property and __str__, then create two instances.",
   "Write a regex that validates an ISO date (YYYY-MM-DD) and explain each part.",
   "Read a command-line argument with argparse and exit with a non-zero code on bad input."
  ],
  "cards": [
   [
    "What is self in a Python method?",
    "The instance the method was called on. Python passes it automatically as the first argument."
   ],
   [
    "Class attribute vs instance attribute?",
    "A class attribute is shared by all instances. An instance attribute (set via self.x in __init__) belongs to one object."
   ],
   [
    "Composition vs inheritance?",
    "Inheritance is 'is-a': reusing a parent class. Composition is 'has-a': building objects out of other objects. Prefer composition when in doubt."
   ],
   [
    "Regex: what do ^ $ \\d + ? {4} mean?",
    "Start of string, end of string, a digit, one or more, optional (zero or one), exactly four of the preceding item."
   ],
   [
    "re.match vs re.search vs re.fullmatch?",
    "match: only at the start of the string. search: anywhere. fullmatch: the whole string must match."
   ],
   [
    "What does @dataclass give you?",
    "It generates __init__, __repr__ and __eq__ from typed fields. Ideal for plain records."
   ],
   [
    "What belongs in a project README?",
    "What it does and for whom, how to install and run it, example usage, how to test, design choices and limitations."
   ],
   [
    "What is an exit code?",
    "The integer a program returns to the shell: 0 means success, anything else means an error. sys.exit(1) signals failure to scripts and CI."
   ]
  ],
  "dcomp": "A city transport operator gets 4,000 free-text complaints a month and nobody reads them. 20 minutes: who should act on them, which categories matter, how you'd turn the text into a weekly decision (a script? a dashboard?), and how you'd know it worked."
 },
 {
  "t": "SQL foundations",
  "sk": [
   "sql"
  ],
  "goal": "Query, join and aggregate relational data, and design a small normalised schema.",
  "why": "SQL is the most-used skill for FDEs and deployment strategists alike, and Palantir's DS technical rounds reportedly test SQL-like reasoning.",
  "learn": [
   [
    "Harvard CS50 SQL · Weeks 0–2 (Querying, Relating, Designing)",
    "https://cs50.harvard.edu/sql/",
    "Harvard's databases course. After each lecture, re-type the queries from memory the next morning."
   ],
   [
    "SQLBolt · Interactive lessons 1–12",
    "https://sqlbolt.com/",
    "Quick reps in the browser. Do them without hints."
   ]
  ],
  "deep": [
   [
    "SQLite · Language reference",
    "https://www.sqlite.org/lang.html",
    "Reference only."
   ],
   [
    "SQLZoo",
    "https://sqlzoo.net/",
    "Extra graded SQL exercises."
   ]
  ],
  "practice": [
   "CS50 SQL Problem Sets 0–2.",
   "Model a fund, its portfolio companies and their monthly KPIs as 3 tables with keys. Draw the ER diagram by hand.",
   "Use the in-app Lab (SQL) to answer five questions about the factory dataset."
  ],
  "kata": "LeetCode SQL 50: the first 10 problems (Select, Basic Joins). Plus 2 cold NeetCode re-solves. Plus 1 OA Gym SQL drill.",
  "ops": [
   2,
   5,
   8,
   10
  ],
  "explain": "Explain the order SQL logically evaluates a query, and use it to explain why you can't use a SELECT alias in WHERE.",
  "check": [
   "Write a query using WHERE, GROUP BY, HAVING and ORDER BY on a given table.",
   "Explain primary vs foreign keys and design a 3-table schema for funds, companies and KPIs.",
   "Predict COUNT(*) vs COUNT(col) when col contains NULLs."
  ],
  "cards": [
   [
    "In what logical order is a SQL query evaluated?",
    "FROM/JOIN, WHERE, GROUP BY, HAVING, SELECT, DISTINCT, ORDER BY, LIMIT."
   ],
   [
    "WHERE vs HAVING?",
    "WHERE filters rows before grouping. HAVING filters groups after aggregation."
   ],
   [
    "COUNT(*) vs COUNT(column)?",
    "COUNT(*) counts rows. COUNT(column) counts the non-NULL values in that column."
   ],
   [
    "Why is `col = NULL` wrong?",
    "NULL means unknown, so comparing with it yields unknown. Use IS NULL or IS NOT NULL."
   ],
   [
    "Primary key vs foreign key?",
    "A PK uniquely identifies each row of its table. An FK references a PK in another table and enforces the relationship."
   ],
   [
    "What is normalisation, in one sentence?",
    "Storing each fact once, by splitting repeated data into related tables, so updates can't leave copies out of sync."
   ],
   [
    "How are one-to-many and many-to-many modelled?",
    "One-to-many: an FK on the 'many' side. Many-to-many: a junction table with two FKs."
   ],
   [
    "What do LIKE 'A%' and LIKE '_b%' match?",
    "Strings that start with A. Strings whose second character is b."
   ]
  ],
  "dcomp": "A grocery chain throws away 8% of its fresh produce. 20 minutes: the decision that causes the waste (ordering), who makes it, the tables you'd ask for and their grain (sales by store, SKU and day; deliveries; write-offs), and the first query you'd run."
 },
 {
  "t": "Advanced SQL and Project 2",
  "sk": [
   "sql"
  ],
  "goal": "Use joins, CTEs, window functions and indexes correctly, and prove your totals reconcile.",
  "why": "Investment-committee questions such as 'top performers by sector, LTM growth, covenant breaches' are window-function problems. Your finance background is an edge here.",
  "learn": [
   [
    "Harvard CS50 SQL · Weeks 3–5 (Writing, Viewing, Optimizing)",
    "https://cs50.harvard.edu/sql/",
    "Pay attention to indexes and EXPLAIN QUERY PLAN in week 5."
   ],
   [
    "SQLite · Window functions",
    "https://www.sqlite.org/windowfunctions.html",
    "Work the examples, changing PARTITION BY each time."
   ]
  ],
  "deep": [
   [
    "CMU 15-445 (Fall 2025) · Lecture on Modern SQL",
    "https://15445.courses.cs.cmu.edu/fall2025/",
    "CMU's database course. Watch the Modern SQL lecture and skim its slides."
   ],
   [
    "Use The Index, Luke",
    "https://use-the-index-luke.com/",
    "How indexes really work, by database."
   ]
  ],
  "practice": [
   "CS50 SQL Problem Sets 3–5.",
   "Write one query that double counts through a join on purpose, then fix it two ways."
  ],
  "kata": "LeetCode SQL 50: the next 12 problems (Aggregation, Sorting & Grouping, Subqueries). Then a learn-cold drill: 10 minutes with the PRQL docs, then rewrite 3 of today's queries in PRQL. (Palantir's learning round teaches an unfamiliar query language and watches how fast you pick it up.) Plus 2 OA Gym SQL drills.",
  "ops": [
   14,
   15,
   18,
   21,
   6
  ],
  "explain": "Explain how a LEFT JOIN can silently inflate a SUM, and two ways to prevent it.",
  "check": [
   "With a CTE and a window function, return the top 3 companies by revenue growth per quarter, handling ties.",
   "Find customers with no orders two ways: LEFT JOIN ... IS NULL, and NOT EXISTS.",
   "Explain what an index is, when it helps and what it costs.",
   "Explain what a transaction is and what ACID stands for."
  ],
  "cards": [
   [
    "INNER JOIN vs LEFT JOIN?",
    "INNER keeps only rows with a match. LEFT keeps every left row and fills unmatched right-side columns with NULL."
   ],
   [
    "Why can joins inflate totals (fan-out)?",
    "Joining one row to many duplicates the 'one' side, so aggregating its values double counts. Aggregate before joining, or join at the same grain."
   ],
   [
    "ROW_NUMBER vs RANK vs DENSE_RANK on ties?",
    "ROW_NUMBER: always unique (1,2,3). RANK: ties share a rank and leave gaps (1,1,3). DENSE_RANK: ties share a rank with no gaps (1,1,2)."
   ],
   [
    "What does PARTITION BY do in a window function?",
    "Restarts the calculation for each group while keeping every row, unlike GROUP BY."
   ],
   [
    "What is a CTE, and why use one?",
    "WITH name AS (...): a named subquery. It makes multi-step logic readable and lets you check each step."
   ],
   [
    "What is an index, and what's the trade-off?",
    "A sorted lookup structure (usually a B-tree) that speeds up reads on the indexed columns. It costs storage and slows down writes."
   ],
   [
    "What does ACID stand for?",
    "Atomicity (all or nothing), Consistency (the rules always hold), Isolation (concurrent transactions don't interfere), Durability (committed data survives crashes)."
   ],
   [
    "What is query grain?",
    "What one row of the result represents, e.g. one company per month. State it before writing any aggregate."
   ],
   [
    "What is LAG() used for?",
    "Reading the previous row within a window, e.g. revenue - LAG(revenue) OVER (PARTITION BY co ORDER BY month)."
   ]
  ],
  "dcomp": "A national vaccine programme has full fridges in some clinics and shortages in others. 20 minutes: users, decisions, data (stock, deliveries, appointments, population), the metric that defines 'the right place', and the report the logistics team would open every morning."
 },
 {
  "t": "pandas and data wrangling",
  "sk": [
   "data",
   "py"
  ],
  "goal": "Clean, reshape, merge and aggregate tabular data in pandas, and reconcile it to the cent.",
  "why": "Most of the time at a new customer goes into getting the data right. This week turns your Excel skill into code.",
  "learn": [
   [
    "Berkeley Data 100 · Course notes: Pandas I–III, Data Cleaning and EDA",
    "https://ds100.org/course-notes/",
    "Berkeley's data science course. Before each code cell, write down what you expect the output to be."
   ],
   [
    "pandas · Comparison with spreadsheets",
    "https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_spreadsheets.html",
    "Map every Excel move you know (VLOOKUP, pivot, SUMIFS) to its pandas equivalent."
   ]
  ],
  "deep": [
   [
    "pandas · Getting started tutorials",
    "https://pandas.pydata.org/docs/getting_started/",
    "Reference."
   ],
   [
    "Python for Data Analysis, 3rd ed. (Wes McKinney, open access)",
    "https://wesmckinney.com/book/",
    "By the creator of pandas."
   ]
  ],
  "practice": [
   "Rebuild one of your real Excel models (a KPI pack or simple LBO) in pandas, and reconcile every total to the original.",
   "Clean a deliberately messy dataset: dtypes, missing values, duplicates, inconsistent categories. Log each decision.",
   "Check the row count before and after every merge."
  ],
  "kata": "NeetCode Sliding Window: 3 problems, plus 2 cold re-solves. Plus 1 OA Gym coding drill and 1 SQL drill.",
  "ops": [
   19,
   22,
   12,
   13
  ],
  "explain": "What is tidy data, and why do merges break when the grain is wrong?",
  "check": [
   "Load a CSV, fix dtypes and handle missing values and duplicates, justifying each choice.",
   "Use groupby + agg + merge to build a monthly KPI table, verifying row counts before and after the merge.",
   "Explain loc vs iloc and boolean masks."
  ],
  "cards": [
   [
    "loc vs iloc?",
    "loc selects by labels or boolean masks. iloc selects by integer position."
   ],
   [
    "How do you check that a merge didn't duplicate rows?",
    "Compare row counts before and after, pass validate='many_to_one' (or similar) to merge, and check the keys are unique."
   ],
   [
    "What is tidy data?",
    "Each variable is a column, each observation is a row, and each type of observational unit is a table."
   ],
   [
    "Three strategies for missing values?",
    "Drop them (if rare and random), impute them (median, forward-fill, with a justification), or flag them and keep them. Always ask why they're missing."
   ],
   [
    "What does df.groupby('co')['rev'].agg(['sum','mean']) return?",
    "A DataFrame indexed by co, with the sum and mean of rev for each company."
   ],
   [
    "Why avoid looping over rows in pandas?",
    "Vectorised column operations run in optimised C and are much faster and clearer."
   ],
   [
    "What does pd.to_datetime(errors='coerce') do?",
    "Parses dates and turns invalid strings into NaT instead of raising, so you can count and inspect them."
   ],
   [
    "Why does a merge on non-unique keys explode the row count?",
    "Each key match pairs every left row with every right row for that key, so the result grows multiplicatively."
   ]
  ],
  "dcomp": "An airline's maintenance team says unplanned aircraft groundings cost too much. 20 minutes: what counts as a grounding, which decisions prevent one, the data (sensor readings, work orders, parts stock) and its quality problems, and what you'd build first."
 },
 {
  "t": "Statistics, visualisation and Project 3",
  "sk": [
   "data"
  ],
  "goal": "Reason about uncertainty, base rates and causality, and make charts that drive a decision.",
  "why": "Clients ask 'is this real?'. Base rates, confidence intervals and confounders keep you from shipping false insights.",
  "learn": [
   [
    "Brown University · Seeing Theory, Chapters 1–4",
    "https://seeing-theory.brown.edu/",
    "An interactive visual introduction to probability. Play with every widget."
   ],
   [
    "Harvard Stat 110 · Lectures 1–6 (counting, conditional probability, Bayes)",
    "https://stat110.hsites.harvard.edu/",
    "Harvard's probability course. Do the strategic practice problems for these topics."
   ]
  ],
  "deep": [
   [
    "Berkeley Data 100 · Course notes: Visualisation and Sampling",
    "https://ds100.org/course-notes/",
    "Focus on choosing the right chart and on sampling bias."
   ],
   [
    "Think Stats (Allen Downey)",
    "https://allendowney.github.io/ThinkStats/",
    "Statistics through Python code."
   ]
  ],
  "practice": [
   "Simulate the base-rate fraud example in Python and confirm the answer analytically.",
   "Bootstrap a 95% confidence interval for a mean and for a difference between two groups.",
   "Make 4 charts from a real dataset, each with a one-sentence 'so what' headline."
  ],
  "kata": "NeetCode Stack: 3 problems, plus 5 LeetCode SQL 50 problems. Plus 1 OA Gym coding drill and 1 SQL drill.",
  "ops": [
   28,
   20
  ],
  "explain": "Explain base-rate neglect using fraud detection: a 99%-accurate test with a 0.1% fraud rate.",
  "check": [
   "Apply Bayes' rule to a 99%-accurate test with 0.1% prevalence and compute the posterior.",
   "Bootstrap a 95% confidence interval for a mean in Python.",
   "Pick the right chart for a trend, a distribution, a comparison and a relationship.",
   "Explain correlation vs causation using a business example with a confounder."
  ],
  "cards": [
   [
    "What is Bayes' rule, in words?",
    "Posterior ∝ likelihood × prior. P(A|B) = P(B|A)·P(A) / P(B)."
   ],
   [
    "A test is 99% accurate and prevalence is 0.1%. What's the chance a positive is real?",
    "About 9%. Of 100,000 people, 100 are real cases and 99 get caught. Of the 99,900 clean, about 999 test falsely positive. 99 / (99 + 999) ≈ 9%."
   ],
   [
    "When should you prefer the median to the mean?",
    "With skewed data or outliers, such as deal sizes or salaries. The median is robust to them."
   ],
   [
    "What does a 95% confidence interval mean?",
    "If you repeated the sampling procedure many times, about 95% of the intervals built would contain the true value."
   ],
   [
    "What is the bootstrap?",
    "Resample your data with replacement many times, recompute the statistic each time, and use the spread of results as its uncertainty."
   ],
   [
    "What is a confounder?",
    "A variable that affects both the treatment and the outcome, creating a spurious association."
   ],
   [
    "Best chart for a distribution? For a trend?",
    "Distribution: a histogram or box plot. Trend: a line chart with time on the x-axis."
   ],
   [
    "Standard deviation vs standard error?",
    "SD is the spread of individual values. SE is the uncertainty of an estimate such as the mean, roughly SD / √n."
   ]
  ],
  "dcomp": "A border crossing introduced a new lane system and waits 'feel' shorter. 20 minutes: how you'd define the metric, the data you need, what else changed at the same time, how you'd tell a real effect from noise, and what you'd tell the minister."
 },
 {
  "t": "HTTP, APIs and integration; Project 4 opens",
  "sk": [
   "eng",
   "py"
  ],
  "goal": "Consume and build HTTP APIs robustly: timeouts, retries, validation, secrets.",
  "why": "FDEs connect customer systems to each other. Integration is the job, and it's where most projects break.",
  "learn": [
   [
    "MDN · An overview of HTTP",
    "https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview",
    "Then trace one request in your browser's network tab."
   ],
   [
    "Requests · Quickstart",
    "https://requests.readthedocs.io/en/latest/user/quickstart/",
    "Timeouts, status codes, JSON."
   ],
   [
    "FastAPI · Tutorial (First Steps → Request Body → Handling Errors → SQL Databases)",
    "https://fastapi.tiangolo.com/tutorial/",
    "Type it, don't paste it."
   ]
  ],
  "deep": [
   [
    "FRED API (St. Louis Fed) · Documentation",
    "https://fred.stlouisfed.org/docs/api/fred/",
    "Free macro data for your project."
   ],
   [
    "SEC EDGAR APIs · Documentation",
    "https://www.sec.gov/search-filings/edgar-application-programming-interfaces",
    "Free company filings and XBRL financials, no key needed. Set a descriptive User-Agent and respect the fair-access rate limits."
   ],
   [
    "FastAPI · Advanced user guide",
    "https://fastapi.tiangolo.com/advanced/",
    "Dependencies, background tasks and testing."
   ]
  ],
  "practice": [
   "Call two public APIs, handling pagination, rate limits (429), retries with backoff and error responses."
  ],
  "kata": "NeetCode Trees: 2 problems. Heap: 2 problems. Plus 5 LeetCode SQL 50 problems. Then a learn-an-API drill, AI off: pick a public API you've never used (for example Open-Meteo), read its docs for 10 minutes, then write a paginated fetch-and-summarise script in 30 minutes. Then 1 OA Gym API drill: the same \"learn something unfamiliar fast\" skill, graded.",
  "ops": [
   24,
   25,
   27
  ],
  "explain": "What happens, step by step, when your Python script calls an HTTPS API? Cover DNS, the TCP/TLS connection, the request, the status code and the JSON body.",
  "check": [
   "Build a FastAPI endpoint with a typed request body, validation, and 404 and 422 error paths.",
   "Write an API client with a timeout and retry with backoff that treats 429 and 5xx differently from 4xx.",
   "Explain GET, POST, PUT and DELETE, the status-code classes, and idempotency."
  ],
  "cards": [
   [
    "What do the HTTP status-code classes mean?",
    "2xx success, 3xx redirect, 4xx client error (400 bad request, 401 unauthenticated, 403 forbidden, 404 not found, 429 rate limited), 5xx server error."
   ],
   [
    "Which HTTP methods are idempotent?",
    "GET, PUT, DELETE (and HEAD): repeating them has the same effect as doing them once. POST generally is not."
   ],
   [
    "Why always set a timeout on requests?",
    "Without one, a hung server can block your program forever."
   ],
   [
    "What is exponential backoff?",
    "Retrying after growing waits (1s, 2s, 4s... plus random jitter) for transient errors such as 429 or 503. Don't retry 4xx validation errors."
   ],
   [
    "401 vs 403?",
    "401: not authenticated (who are you?). 403: authenticated, but not allowed."
   ],
   [
    "What does a Pydantic model give you in FastAPI?",
    "Request parsing and validation with automatic 422 errors, plus OpenAPI docs generated from your type hints."
   ],
   [
    "Where should API keys live?",
    "In environment variables or a secrets manager, never in code or Git. Put .env in .gitignore and commit a .env.example."
   ],
   [
    "What are the common pagination styles?",
    "Offset/limit, page numbers and cursors. Cursors stay stable when new rows are inserted: follow the next cursor until there is none."
   ]
  ],
  "dcomp": "A utility's field technicians re-enter job notes into three systems. 20 minutes: map the systems and their owners, where an integration saves the most time, what could go wrong (offline sites, mismatched IDs), and how you'd roll it out to 200 technicians."
 },
 {
  "t": "The LLM API for analysts",
  "sk": [
   "ai",
   "py"
  ],
  "goal": "Use an LLM API from Python like an analyst-engineer: structured output, validation, retries, cost estimates and a small eval.",
  "why": "Almost every deployment role now touches LLM features. Being able to wire one in safely by month 6 is a differentiator for a junior hire.",
  "learn": [
   [
    "Anthropic · Courses (API fundamentals, prompt engineering)",
    "https://github.com/anthropics/courses",
    "Free notebooks. Swap in a current model name where older ones are used."
   ],
   [
    "Claude Developer Platform docs · Messages API and structured outputs",
    "https://platform.claude.com/docs",
    "Read the Messages API, structured outputs and prompt engineering pages. Build as you read."
   ]
  ],
  "deep": [
   [
    "Hugging Face · LLM Course, Chapters 1–2",
    "https://huggingface.co/learn/llm-course/chapter1/1",
    "Transformers, tokenizers, pipelines."
   ],
   [
    "Anthropic · Claude cookbooks",
    "https://github.com/anthropics/anthropic-cookbook",
    "Recipes for extraction, classification and tool use."
   ]
  ],
  "practice": [
   "Call an LLM API, force JSON output against a schema, validate it with Pydantic, and retry once when it fails.",
   "Extract 5 fields from 20 synthetic deal memos into a CSV, then hand-check 10 and report the accuracy.",
   "Work out the token cost of processing 10,000 documents of 3,000 tokens each at a given price per million tokens."
  ],
  "kata": "5 LeetCode SQL 50 problems plus 2 cold Python re-solves. Plus 1 OA Gym API drill. Project 9 opens: build your first n8n workflow this module.",
  "ops": [
   35
  ],
  "explain": "Explain tokens, the context window, temperature and why LLMs hallucinate, to a portfolio-company CEO.",
  "check": [
   "Call an LLM API, force JSON output, validate it and retry on schema failure.",
   "Estimate the cost of a batch job from token counts and prices.",
   "Measure extraction accuracy on a small hand-labelled set and name two failure modes."
  ],
  "cards": [
   [
    "What is a token?",
    "A chunk of text, often a piece of a word, that the model reads and writes. Pricing and context limits are counted in tokens."
   ],
   [
    "What does temperature control?",
    "How random the sampling is: low is more deterministic, high is more varied. Use low temperature for extraction."
   ],
   [
    "Why do LLMs hallucinate?",
    "They generate plausible next tokens, not verified facts. Without grounding, they fill gaps confidently."
   ],
   [
    "System prompt vs user message?",
    "The system prompt sets the role, rules and context for the whole conversation. The user message carries the specific request."
   ],
   [
    "How do you get reliable structured output?",
    "Specify a schema, use the API's structured or tool output, validate it (e.g. with Pydantic), and retry or fall back on failure."
   ],
   [
    "What is the context window?",
    "The maximum number of tokens (input plus output) the model can attend to in one call."
   ],
   [
    "Why validate model output even with structured outputs?",
    "The schema guarantees shape, not truth: values can still be wrong, missing or invented. Validate ranges and cross-check a sample."
   ],
   [
    "How do you estimate an LLM batch cost?",
    "documents × (input tokens × input price + output tokens × output price) / 1,000,000, plus retries and overhead."
   ]
  ],
  "dcomp": "An insurer's claims team wants 'AI' to speed up claims handling. 20 minutes: the claim journey, which step an LLM could help with first, how you'd measure accuracy and time saved, what must stay human, and the risks (privacy, wrong payouts)."
 },
 {
  "t": "Deployment strategy and decomposition",
  "sk": [
   "strat"
  ],
  "goal": "Run discovery, structure ambiguous problems, design pilots and drive adoption. Start your capstone with a real user.",
  "why": "This is the deployment strategist's core job, and your finance and PE background is a genuine advantage here.",
  "learn": [
   [
    "The Mom Test (Rob Fitzpatrick) · How to run discovery conversations",
    "https://www.momtestbook.com/",
    "Short book. Its rules make customer interviews useful."
   ],
   [
    "Exponent · Palantir Deployment Strategist interview guide",
    "https://www.tryexponent.com/guides/palantir-deployment-strategist-interview",
    "Rehearse the decomposition format."
   ]
  ],
  "deep": [
   [
    "Palantir · Students and early talent",
    "https://www.palantir.com/careers/students-and-early-talent/",
    "Check the current roles, dates and requirements."
   ],
   [
    "Shape Up (Basecamp)",
    "https://basecamp.com/shapeup",
    "Scoping and appetite: how to cut a project down to something shippable."
   ]
  ],
  "practice": [
   "Three recorded decomposition reps of 20 minutes each, plus two written one-page deployment plans.",
   "Interview a real operator (e.g. a portfolio-company manager) about a workflow pain, following Mom Test rules. This starts your capstone.",
   "Learn an unfamiliar query language in 15 minutes (e.g. DuckDB's SQL extensions or PRQL), then solve 3 problems in it. DS technical rounds reportedly test exactly this."
  ],
  "kata": "Timed SQL: 5 medium problems in 60 minutes. Then a learn-cold drill: 10 minutes with the KQL (Kusto) tutorial, then 3 tasks. Then your first full OA Gym mock (90 minutes: 1 coding, 1 SQL and 1 API task, AI off). Aim for 70%+.",
  "ops": [
   33,
   46,
   47,
   48
  ],
  "explain": "How would you measure whether a deployed tool actually changed decisions? Adoption is not the same as impact.",
  "check": [
   "Run a full decomposition in 20 minutes: users, decisions, data, MVP, metrics, risks, rollout.",
   "Write a pilot plan with a baseline, success metric, guardrail metric, duration and go/no-go criteria.",
   "Handle three skeptical stakeholder objections without notes.",
   "Score 70%+ on a full OA Gym mock with AI off."
  ],
  "cards": [
   [
    "What's the core rule of The Mom Test?",
    "Ask about their life and past behaviour (specifics, what they did last time), not their opinion of your idea or hypothetical futures."
   ],
   [
    "Adoption metrics vs impact metrics?",
    "Adoption measures usage (weekly active users, tasks done in the tool). Impact measures the business outcome against the baseline (downtime, cash, hours saved)."
   ],
   [
    "What is a guardrail metric?",
    "A metric that must not get worse while you optimise the primary one, e.g. safety incidents or false negatives."
   ],
   [
    "What are go/no-go criteria?",
    "Thresholds on impact, quality, cost and risk, agreed in advance, that decide whether to scale, iterate or stop."
   ],
   [
    "What should an FDE do in the first two weeks at a new customer?",
    "Map workflows and decision owners, get data access, find a painful, high-value use case, ship something small and useful fast, and build trust."
   ],
   [
    "What's a good decomposition structure?",
    "Clarify the goal, then users and decisions, current workflow and baseline, data (including proxies), MVP, metrics, risks and rollout plan."
   ],
   [
    "How do you present ROI under uncertainty?",
    "Use ranges or scenarios (low, base, high), state the key assumptions, find the break-even point, and pilot to reduce the biggest uncertainty."
   ],
   [
    "What are the essentials of change management?",
    "An executive sponsor, champions inside the workflow, training, a feedback loop, and retiring the old way once the new one is proven."
   ]
  ],
  "dcomp": "A PE firm wants to know which portfolio companies will miss covenant thresholds next quarter. Decompose it: users, decisions, data, MVP, metrics, risks, rollout."
 },
 {
  "t": "Job-ready sprint: portfolio, CV and first applications",
  "sk": [
   "strat",
   "py",
   "sql"
  ],
  "goal": "Turn the first six months into job applications: a sharp CV, a portfolio that proves it, and a first round of applications and mock interviews.",
  "why": "You are hireable for analyst-engineer and junior deployment roles now. Applying early creates feedback loops that months 7–12 can fix.",
  "learn": [
   [
    "Tech Interview Handbook · Resume and behavioural sections",
    "https://www.techinterviewhandbook.org/",
    "Rewrite every CV bullet as action → result → number. Prepare 6 STAR stories."
   ],
   [
    "Exponent · Palantir Deployment Strategist interview guide",
    "https://www.tryexponent.com/guides/palantir-deployment-strategist-interview",
    "Note the decomposition and behavioural formats. Rehearse out loud."
   ]
  ],
  "deep": [],
  "practice": [
   "Polish Projects 1–4: READMEs with a 2-minute summary, a demo GIF or screenshot, and a clear \"how to run\".",
   "Write a one-page CV and a LinkedIn headline aimed at Deployment Strategist and analyst-engineer roles. Get two people to critique it.",
   "Apply to 10 roles, ask 3 people for referrals, and do 2 mock interviews (1 decomposition, 1 SQL/Python)."
  ],
  "kata": "Timed mixed set: 2 SQL mediums and 1 Python medium in 60 minutes. Then a second full OA Gym mock. Score 70%+ before you apply to Palantir Vilnius; below that, drill the weak type for a week and retake.",
  "ops": [],
  "explain": "Tell your career-change story in 90 seconds: why PE gives you an edge in deployment work, and what you can already build.",
  "check": [
   "Pass a mixed closed-book exam across Python, SQL, pandas and APIs.",
   "Have a CV, LinkedIn and 5 shipped projects (the n8n workflow pack included) that a stranger can understand in 2 minutes.",
   "Deliver a 20-minute decomposition and a 90-second story without notes."
  ],
  "cards": [
   [
    "What is the STAR format?",
    "Situation, Task, Action, Result. Spend most of the time on your actions and a quantified result."
   ],
   [
    "What makes a strong CV bullet?",
    "A verb, what you built or changed, and a measurable result: \"Automated X, cutting Y from 6 h to 20 min.\""
   ],
   [
    "What is a Deployment Strategist, in one line?",
    "Someone who embeds with a customer, finds the decisions that matter, and gets software adopted to change them."
   ],
   [
    "How do you answer \"why are you leaving finance?\"",
    "Toward, not away: the problems you want to solve, the edge PE gives you, and proof you can already build."
   ],
   [
    "What should a portfolio README open with?",
    "One line on the problem and the user, a screenshot or demo, then how to run it in under 5 commands."
   ],
   [
    "How many applications per week is a reasonable floor?",
    "About 5–10 targeted applications plus 2–3 referral asks. Track them like a pipeline."
   ]
  ],
  "dcomp": "A logistics company says its dispatchers ignore the routing tool. Decompose it in 20 minutes: users, decisions, data, MVP, metrics, risks, rollout.",
  "mixed": true
 },
 {
  "t": "Algorithms I: complexity, hashing, sorting and searching",
  "sk": [
   "algo"
  ],
  "goal": "Analyse time and space complexity, and implement binary search and merge sort without bugs.",
  "why": "This is where CS majors have the head start. FDE coding rounds test exactly these fundamentals under time pressure.",
  "learn": [
   [
    "MIT 6.006 Introduction to Algorithms (Spring 2020) · Lectures 1–4",
    "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    "MIT's core algorithms course: algorithms and computation, data structures, sorting, hashing. Read the lecture notes, then try the recitation problems."
   ],
   [
    "Tech Interview Handbook · Algorithm study cheatsheets",
    "https://www.techinterviewhandbook.org/",
    "A per-topic checklist of what interviewers expect."
   ]
  ],
  "deep": [
   [
    "NeetCode · Roadmap",
    "https://neetcode.io/roadmap",
    "Your problem list for the next 18 weeks. Watch an explanation only after a real attempt."
   ],
   [
    "Jeff Erickson · Algorithms (free textbook, UIUC)",
    "http://jeffe.cs.illinois.edu/teaching/algorithms/",
    "Rigorous and readable."
   ]
  ],
  "practice": [
   "Write the Big-O of every function you wrote this month in a comment.",
   "Implement binary search and merge sort from scratch, with tests for empty, single-element and duplicate inputs.",
   "Solve 6 hash-map problems and explain the trade-off in each."
  ],
  "kata": "NeetCode Binary Search: 3 problems plus 2 cold re-solves. Start timing yourself: 30 minutes per medium.",
  "ops": [
   49,
   50
  ],
  "explain": "Explain why a hash map turns an O(n²) 'two sum' into O(n), and what you give up in return.",
  "check": [
   "Implement binary search correctly on the first run, tested on empty, one-element and not-found cases.",
   "State the time and space complexity of 5 code snippets.",
   "Implement merge sort and explain why it's O(n log n)."
  ],
  "cards": [
   [
    "Big-O of: dict lookup, list append, list.insert(0), sorting, a nested loop over n?",
    "O(1) on average, O(1) amortised, O(n), O(n log n), O(n²)."
   ],
   [
    "Binary search: precondition and complexity?",
    "The input must be sorted. O(log n) time, O(1) space when iterative."
   ],
   [
    "Why is merge sort O(n log n)?",
    "There are log n levels of halving, and each level does O(n) work merging."
   ],
   [
    "What does amortised O(1) mean?",
    "Occasional expensive operations (like resizing an array), averaged over many cheap ones, give a constant cost per operation."
   ],
   [
    "When does the two-pointer technique work?",
    "On sorted arrays, or sequences where moving the left and right pointers monotonically narrows the search (pairs, palindromes, partitions)."
   ],
   [
    "What is the sliding-window pattern?",
    "Keep a window [l, r] over a sequence, growing r and shrinking l to maintain a constraint. Gives O(n) for many substring and subarray problems."
   ],
   [
    "How should you approach an interview problem?",
    "Understand it with examples, match it to a pattern, plan out loud, implement, review with tests, then state the complexity."
   ],
   [
    "Give an example of a space-time trade-off.",
    "A hash map of values already seen: O(n) extra memory cuts the time from O(n²) to O(n)."
   ]
  ],
  "dcomp": "A parcel depot sorts 50,000 parcels a night and keeps missing trucks. 20 minutes: find the bottleneck, which decisions are about ordering and matching, the data, what you'd prototype first (a rule or an optimiser), and how you'd prove it helped."
 },
 {
  "t": "Algorithms II: recursion, linked lists, trees and heaps",
  "sk": [
   "algo"
  ],
  "goal": "Think recursively, and manipulate linked lists, binary trees and heaps.",
  "why": "Trees and recursion appear in a large share of coding interviews, and they train the decomposition habit itself.",
  "learn": [
   [
    "MIT 6.006 (Spring 2020) · Lectures 5–8 (linear sorting, binary trees I–II, binary heaps)",
    "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    "Draw every tree operation by hand before coding it."
   ],
   [
    "Berkeley CS61A text · Composing Programs, Chapter 1.7 (Recursive Functions)",
    "https://www.composingprograms.com/",
    "Trace each example on paper."
   ]
  ],
  "deep": [
   [
    "Princeton · Algorithms, Part I (Coursera)",
    "https://www.coursera.org/learn/algorithms-part1",
    "Sedgewick and Wayne, with Java assignments."
   ]
  ],
  "practice": [
   "Implement a linked list and a binary search tree (insert, search, in-order traversal) with tests.",
   "Solve 'top-k' three ways: sort, heapq and a quickselect sketch. Compare their complexities."
  ],
  "kata": "NeetCode Linked List: 3 problems. Trees: 3 problems. Plus 1 cold re-solve.",
  "ops": [],
  "explain": "Explain recursion using the 'trust the recursive call' leap of faith, then trace factorial(4) by hand.",
  "check": [
   "Reverse a linked list both iteratively and recursively.",
   "Write a BFS level-order traversal and a DFS in-order traversal of a binary tree.",
   "Explain the heap operations and their complexity, and use heapq for top-k."
  ],
  "cards": [
   [
    "What does every recursive function need?",
    "A base case that stops, and a recursive case that moves toward it."
   ],
   [
    "What is the BST property?",
    "Every key in the left subtree < node key < every key in the right subtree. This allows O(h) search."
   ],
   [
    "Why can a BST degrade to O(n)?",
    "Inserting sorted data produces a tree shaped like a linked list. Balanced trees (AVL, red-black) keep the height at O(log n)."
   ],
   [
    "Heap: push/pop cost and typical uses?",
    "O(log n) to push or pop, O(1) to peek. Used for priority queues and top-k. Python's heapq is a min-heap."
   ],
   [
    "DFS vs BFS: which data structure?",
    "DFS uses a stack (or recursion). BFS uses a queue and finds shortest paths in unweighted graphs."
   ],
   [
    "What does an in-order traversal of a BST produce?",
    "The keys in sorted order."
   ],
   [
    "How do you find the k largest of n items efficiently?",
    "Keep a min-heap of size k: O(n log k)."
   ],
   [
    "What do fast and slow pointers detect?",
    "Cycles in a linked list (Floyd's algorithm), and the middle node."
   ]
  ],
  "dcomp": "A defence logistics unit must keep spare parts stocked across 30 bases. 20 minutes: users and decisions, what 'stocked' means, the data including data two steps away (usage forecasts, supplier lead times), the MVP, and what happens when the data is wrong."
 },
 {
  "t": "Algorithms III: graphs and dynamic programming",
  "sk": [
   "algo"
  ],
  "goal": "Model problems as graphs, solve them with BFS, DFS and Dijkstra, use dynamic programming, and start decomposition practice.",
  "why": "Supply chains, org charts and dependency graphs are real FDE work. Decomposition is the deployment strategist's signature interview.",
  "learn": [
   [
    "MIT 6.006 (Spring 2020) · Lectures 9–11 (BFS, DFS, weighted shortest paths) and the dynamic programming lectures",
    "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    "For DP, write the recurrence before writing any code."
   ],
   [
    "Tech Interview Handbook · Coding interview techniques",
    "https://www.techinterviewhandbook.org/",
    "How to communicate while coding."
   ]
  ],
  "deep": [
   [
    "Exponent · Palantir Deployment Strategist interview guide",
    "https://www.tryexponent.com/guides/palantir-deployment-strategist-interview",
    "Learn the decomposition format before your first rep."
   ]
  ],
  "practice": [
   "Model a real network as a graph (suppliers → plants → customers) and compute shortest paths and connected components.",
   "First timed mock coding interview: 45 minutes, 2 problems, with a peer watching. Record it.",
   "Decomposition rep #1 (see below). Record yourself, then watch it back."
  ],
  "kata": "NeetCode Graphs: 3 problems. 1-D Dynamic Programming: 3 problems.",
  "ops": [
   52
  ],
  "explain": "Explain dynamic programming as 'recursion plus memory' using climbing stairs, then convert it to bottom-up.",
  "check": [
   "Implement BFS on a grid and return the shortest path length.",
   "Solve coin change top-down with memoisation and bottom-up with a table.",
   "Detect a cycle in a directed graph (course schedule)."
  ],
  "cards": [
   [
    "Which two properties make dynamic programming applicable?",
    "Optimal substructure and overlapping subproblems."
   ],
   [
    "Memoisation vs tabulation?",
    "Top-down recursion with a cache vs bottom-up filling of a table in dependency order."
   ],
   [
    "Graph representations and their trade-offs?",
    "Adjacency list: suits sparse graphs, O(V+E) space. Adjacency matrix: suits dense graphs, O(1) edge check, O(V²) space."
   ],
   [
    "What does Dijkstra's algorithm require?",
    "Non-negative edge weights. With a priority queue it runs in O((V+E) log V)."
   ],
   [
    "What is a topological sort for?",
    "Ordering tasks with dependencies in a DAG (build steps, course prerequisites). A cycle makes it impossible."
   ],
   [
    "BFS on a grid: what goes in the queue?",
    "(row, col, distance), plus a visited set to avoid revisiting cells."
   ],
   [
    "What does a decomposition interview test?",
    "Whether you can structure an ambiguous problem out loud: users, decisions, data, constraints, a first useful deliverable and how to measure it."
   ],
   [
    "In decomposition, what does 'any data' mean?",
    "Use available, imperfect proxies 2–3 steps removed from the problem (foot traffic, email volume, logs). State your assumptions and how you'd validate them."
   ]
  ],
  "dcomp": "A hospital network wants to reduce ER wait times. You have 20 minutes, out loud: users, their decisions, the data (including proxies 2–3 steps removed), the first useful product, and how you'd measure success."
 },
 {
  "t": "Software engineering craft and OS basics",
  "sk": [
   "eng"
  ],
  "goal": "Package, type, lint, log and debug like a professional, and understand processes, threads and concurrency.",
  "why": "Clean, observable code is what lets a customer trust you with production. OS basics close a gap you have with CS graduates.",
  "learn": [
   [
    "MIT Missing Semester 2026 · Packaging and shipping code; Code quality",
    "https://missing.csail.mit.edu/2026/",
    "Apply each tool to Project 4 as you watch."
   ],
   [
    "Python Packaging User Guide · Packaging projects tutorial",
    "https://packaging.python.org/en/latest/tutorials/packaging-projects/",
    "pyproject.toml from scratch."
   ]
  ],
  "deep": [
   [
    "OSTEP (University of Wisconsin) · Intro, Processes, Concurrency intro chapters",
    "https://pages.cs.wisc.edu/~remzi/OSTEP/",
    "Free OS textbook. Read for concepts, not for the C code."
   ],
   [
    "Python · Logging HOWTO",
    "https://docs.python.org/3/howto/logging.html",
    "Replace print() with logging in your projects."
   ],
   [
    "Google · Engineering practices (code review)",
    "https://google.github.io/eng-practices/",
    "How Google reviews code."
   ]
  ],
  "practice": [
   "Fix one real bug using a debugger breakpoint instead of print statements, and write it up as a short post-mortem."
  ],
  "kata": "NeetCode Backtracking: 2 problems, plus 3 cold re-solves from weeks 2–11 (interleaved). Then a debugging drill, AI off: in an unfamiliar open-source Python repo, break a test yourself (or take a 'good first issue' bug) and find the cause within 45 minutes. FDE loops include debugging 200–1,000 lines of code you've never seen.",
  "ops": [
   42,
   51
  ],
  "explain": "Teach the scientific method of debugging: reproduce, hypothesise, test one variable, fix, then add a regression test.",
  "check": [
   "Package a module with pyproject.toml and install it in a fresh virtual environment.",
   "Find a bug using a breakpoint and step through the code.",
   "Explain process vs thread, and why Python async helps I/O-bound but not CPU-bound work."
  ],
  "cards": [
   [
    "Why use a virtual environment?",
    "It isolates each project's dependencies so projects don't conflict and setups are reproducible."
   ],
   [
    "Process vs thread?",
    "A process has its own memory space. Threads share memory within a process: cheaper, but they need synchronisation."
   ],
   [
    "What does async help with in Python?",
    "I/O-bound concurrency, such as many network calls waiting at once. CPU-bound work needs multiprocessing or native code."
   ],
   [
    "What are the logging levels, in order?",
    "DEBUG < INFO < WARNING < ERROR < CRITICAL."
   ],
   [
    "What does a linter catch vs a type checker?",
    "A linter (ruff) catches style problems and bug patterns. A type checker (mypy) catches type mismatches before the code runs."
   ],
   [
    "What is the debugging loop?",
    "Reproduce reliably, isolate (bisect), hypothesise, test one change, fix, add a regression test."
   ],
   [
    "What is a regression test?",
    "A test that captures a fixed bug so it can't silently come back."
   ],
   [
    "What does twelve-factor app say about config?",
    "Keep config that varies between environments in environment variables, not in code."
   ]
  ],
  "dcomp": "A hospital's in-house rota tool crashes every Monday and nurses swap shifts on WhatsApp instead. 20 minutes: what's really failing (the tech or the adoption?), who you'd interview, what you'd fix in week one versus month three, and how you'd measure trust."
 },
 {
  "t": "Containers, CI/CD and cloud, and Project 5",
  "sk": [
   "eng"
  ],
  "goal": "Containerise, test automatically on every push, deploy publicly and observe a running service.",
  "why": "'It works on my laptop' is worthless to a customer. Shipping and operating is what makes you forward-deployed.",
  "learn": [
   [
    "Docker · Get started",
    "https://docs.docker.com/get-started/",
    "Build an image for your Project 4 service as you go."
   ],
   [
    "GitHub Actions · Documentation (building and testing Python)",
    "https://docs.github.com/en/actions",
    "Make a workflow that runs lint and tests."
   ]
  ],
  "deep": [
   [
    "Google SRE Book · Monitoring Distributed Systems (chapter 6)",
    "https://sre.google/sre-book/monitoring-distributed-systems/",
    "The four golden signals."
   ],
   [
    "The Twelve-Factor App",
    "https://12factor.net/",
    "Config, logs, processes: deployable-app principles."
   ]
  ],
  "practice": [
   "Deploy it to a free or cheap host with HTTPS and a /health endpoint, and add structured logs."
  ],
  "kata": "NeetCode Tries: 1 problem. Intervals: 2 problems. Plus 2 cold re-solves.",
  "ops": [
   43,
   44
  ],
  "explain": "Explain image vs container vs volume to a CFO in three sentences, and why containers prevent 'works on my machine'.",
  "check": [
   "Write a Dockerfile for a FastAPI app from memory, and explain how layer order affects caching.",
   "Write a CI workflow that installs dependencies, lints and runs the tests.",
   "Define two SLIs and one alert for your deployed service."
  ],
  "cards": [
   [
    "Image vs container?",
    "An image is an immutable template made of layers. A container is a running instance of an image, with its own process and a writable layer."
   ],
   [
    "Why copy requirements.txt before the source code in a Dockerfile?",
    "Layer caching: dependencies only reinstall when requirements change, not on every code edit."
   ],
   [
    "What is a volume?",
    "Persistent storage mounted into a container. It survives the container being restarted or replaced."
   ],
   [
    "CI vs CD?",
    "CI builds and tests every change automatically. CD releases or deploys the changes that pass, automatically."
   ],
   [
    "SLI vs SLO vs SLA?",
    "SLI: what you measure (e.g. p95 latency). SLO: your internal target. SLA: a contract with consequences if missed."
   ],
   [
    "What is a health-check endpoint?",
    "A cheap route (e.g. /health) the platform polls to decide whether the service should get traffic or be restarted."
   ],
   [
    "What makes a good rollback strategy?",
    "Release versioned image tags and keep the previous one deployable, so you can redeploy the last good version in minutes."
   ],
   [
    "What are the four golden signals?",
    "Latency, traffic, errors and saturation (from the Google SRE book)."
   ]
  ],
  "dcomp": "A city's emergency call line wants to move its call-routing software to the cloud. 20 minutes: stakeholders, what must never go down, a staged migration plan, how you'd test it, and the rollback plan."
 },
 {
  "t": "Data engineering and data modelling",
  "sk": [
   "sql",
   "eng"
  ],
  "goal": "Design analytical schemas, build idempotent pipelines and understand how databases store and index data.",
  "why": "Palantir-style FDE work is mostly pipelines and an ontology over messy source systems.",
  "learn": [
   [
    "CMU 15-445 (Fall 2025) · Lectures on the relational model, storage and indexes (selected)",
    "https://15445.courses.cs.cmu.edu/fall2025/",
    "CMU's database course. Watch for intuition, skip the implementation projects."
   ],
   [
    "Designing Data-Intensive Applications (2nd ed., 2026) · Chapters on data models and storage",
    "https://dataintensive.net/",
    "The standard book. Your library or O'Reilly access may have it."
   ]
  ],
  "deep": [
   [
    "dbt · Introduction",
    "https://docs.getdbt.com/docs/introduction",
    "SQL transformations as tested, versioned code."
   ]
  ],
  "practice": [
   "Design a star schema (facts and dimensions) for portfolio KPIs and state the fact grain.",
   "Write an idempotent ETL job (extract, validate, load) with incremental loads and a data-quality report."
  ],
  "kata": "3 cold re-solves, plus NeetCode Greedy: 2 problems. Then a learn-cold drill: 10 minutes in the docs of a pandas or dplyr function you've never used, then 3 tasks.",
  "ops": [
   23
  ],
  "explain": "Explain OLTP vs OLAP, and why analytics warehouses store data by column.",
  "check": [
   "Design fact and dimension tables for a business process and state the grain.",
   "Make an ETL job idempotent (safe to re-run) and explain how.",
   "Explain how a B-tree index speeds up lookups."
  ],
  "cards": [
   [
    "OLTP vs OLAP?",
    "OLTP: many small transactional reads and writes (applications). OLAP: large analytical scans and aggregations (warehouses)."
   ],
   [
    "Why are column stores fast for analytics?",
    "Queries read only the columns they need, similar values compress well, and scans can be vectorised."
   ],
   [
    "Fact table vs dimension table?",
    "A fact table holds measurable events at a declared grain (revenue per company per month). A dimension table holds descriptive context (company, date, sector)."
   ],
   [
    "What makes a pipeline idempotent?",
    "Running it twice gives the same result as running it once: use upserts on merge keys, overwrite partitions, deduplicate."
   ],
   [
    "ETL vs ELT?",
    "ETL transforms data before loading it. ELT loads raw data and transforms it inside the warehouse, which is common with cloud warehouses."
   ],
   [
    "What is a type 2 slowly changing dimension?",
    "When an attribute changes, keep history by adding a new row with valid_from and valid_to dates."
   ],
   [
    "What is an ontology, in an FDE context?",
    "A semantic model of the business: objects (asset, order), their properties and links, mapped onto raw data so operators work with real-world concepts."
   ],
   [
    "What is a data contract?",
    "An agreed schema and set of quality expectations between a data producer and a consumer, checked automatically."
   ]
  ],
  "dcomp": "A rail operator's train-delay data lives in five systems that disagree. 20 minutes: which decisions need one trusted number, the source of truth for each field, the pipeline and its grain, data-quality checks, and who owns the fixes."
 },
 {
  "t": "Machine learning I: supervised learning",
  "sk": [
   "ml"
  ],
  "goal": "Understand regression, classification, gradient descent and overfitting, and always beat a baseline.",
  "why": "FDEs are often asked to build an AI model. The first job is to know whether a model is warranted at all.",
  "learn": [
   [
    "Stanford / DeepLearning.AI · Machine Learning Specialization, Course 1 (Andrew Ng)",
    "https://www.coursera.org/specializations/machine-learning-introduction",
    "The modern version of Ng's Stanford course. Audit it, or apply for financial aid."
   ],
   [
    "Google · Machine Learning Crash Course (linear and logistic regression, classification)",
    "https://developers.google.com/machine-learning/crash-course",
    "Do the interactive exercises."
   ]
  ],
  "deep": [
   [
    "scikit-learn · Getting started",
    "https://scikit-learn.org/stable/getting_started.html",
    "fit, predict, pipelines."
   ],
   [
    "Stanford CS229 · Lecture notes (optional, maths depth)",
    "https://cs229.stanford.edu/",
    "Only if you want the derivations."
   ],
   [
    "An Introduction to Statistical Learning (free book)",
    "https://www.statlearning.com/",
    "The classic applied ML text, with Python labs."
   ]
  ],
  "practice": [
   "Implement linear regression with gradient descent in NumPy once, then do the same with scikit-learn and compare.",
   "On a classification dataset, compare logistic regression with a majority-class baseline using precision, recall and ROC-AUC."
  ],
  "kata": "3 cold re-solves (interleaved topics), plus NeetCode 2-D Dynamic Programming: 1 problem.",
  "ops": [
   29
  ],
  "explain": "Explain overfitting vs underfitting with a diagram you draw. How do training and validation curves reveal each?",
  "check": [
   "Split data into train, validation and test sets, and explain why the test set is used only once.",
   "Fit logistic regression and report precision, recall and ROC-AUC against a baseline.",
   "Explain gradient descent and the learning rate, in words and in one equation."
  ],
  "cards": [
   [
    "Supervised vs unsupervised learning?",
    "Supervised learns from labelled examples (predict y from X). Unsupervised finds structure without labels (e.g. clustering)."
   ],
   [
    "Why compare a model to a baseline?",
    "A model is only worth it if it beats the simplest alternative (majority class, last value, a rule) by enough to change the decision."
   ],
   [
    "What are the signs of overfitting?",
    "Low training error but much higher validation error. Fix it with more data, a simpler model or regularisation."
   ],
   [
    "Precision vs recall?",
    "Precision: of the cases flagged positive, how many are right. Recall: of the actual positives, how many were caught."
   ],
   [
    "Why is accuracy misleading on imbalanced data?",
    "Predicting the majority class every time scores high accuracy while catching none of the rare cases."
   ],
   [
    "What is the gradient descent update?",
    "θ ← θ − α·∇J(θ): take a step against the gradient of the loss, where α is the learning rate."
   ],
   [
    "What does regularisation do?",
    "It penalises model complexity (L2 shrinks weights, L1 can zero them) to reduce overfitting."
   ],
   [
    "Classification vs regression?",
    "Predicting a category vs predicting a continuous number."
   ]
  ],
  "dcomp": "A food-delivery company wants to predict which restaurants will leave the platform. 20 minutes: the action the prediction drives, the label definition, features and leakage risks, a baseline without ML, and the metric account managers care about."
 },
 {
  "t": "Machine learning II: evaluation for real decisions, and Project 6",
  "sk": [
   "ml"
  ],
  "goal": "Avoid leakage, use time-based splits, compare tree ensembles and pick thresholds from business costs.",
  "why": "Offline accuracy means nothing if it leaks or optimises the wrong cost. This is what separates a deployer from a Kaggler.",
  "learn": [
   [
    "Stanford / DeepLearning.AI · ML Specialization, Course 2 (advice for applying ML, decision trees, ensembles)",
    "https://www.coursera.org/specializations/machine-learning-introduction",
    "The 'advice for applying ML' week is the most important."
   ],
   [
    "Google · Rules of Machine Learning",
    "https://developers.google.com/machine-learning/guides/rules-of-ml",
    "Read rules 1–20 slowly. They're deployment wisdom."
   ]
  ],
  "deep": [
   [
    "scikit-learn · Model evaluation and Cross-validation",
    "https://scikit-learn.org/stable/modules/model_evaluation.html",
    "Includes TimeSeriesSplit and threshold tuning."
   ],
   [
    "fast.ai · Practical Deep Learning for Coders",
    "https://course.fast.ai/",
    "Top-down deep learning, if you want to go further."
   ]
  ],
  "practice": [
   "On temporal data (credit default, churn or failures), use a time-based split, engineer features without leakage and tune gradient boosting.",
   "Choose a decision threshold from a cost matrix and capacity constraint, and show the expected cost curve."
  ],
  "kata": "3 cold re-solves, plus 2 SQL window-function problems to keep SQL warm.",
  "ops": [
   30,
   31,
   34
  ],
  "explain": "Explain data leakage with two finance examples: look-ahead bias, and features derived from the target.",
  "check": [
   "Do a time-based split, and explain why random splits leak on time series.",
   "Pick the threshold that minimises expected cost, given false-positive and false-negative costs.",
   "Explain how gradient boosting differs from a random forest."
  ],
  "cards": [
   [
    "What is data leakage?",
    "Information that wouldn't be available at prediction time (future data, features derived from the target) sneaks into training and inflates offline metrics."
   ],
   [
    "What is look-ahead bias?",
    "Using data that wasn't known yet on the decision date. It's the classic leakage in finance backtests."
   ],
   [
    "Random forest vs gradient boosting?",
    "A random forest averages many deep, independent trees, which reduces variance. Gradient boosting adds shallow trees one after another, each correcting the last, which reduces bias."
   ],
   [
    "How should you choose a classification threshold?",
    "Minimise expected cost (FP cost × FPs + FN cost × FNs) on validation data, within capacity constraints."
   ],
   [
    "What is k-fold cross-validation?",
    "Split the data into k folds, train on k−1 and validate on the remaining one, rotate and average. For temporal data, use time-series splits instead."
   ],
   [
    "What is the bias-variance trade-off?",
    "Simple models underfit (high bias), complex models overfit (high variance), and total error is lowest in between."
   ],
   [
    "What is calibration?",
    "Predicted probabilities match observed frequencies: of the cases scored 0.7, about 70% are positive. It matters when probabilities drive decisions."
   ],
   [
    "What is rule #1 of Google's Rules of ML?",
    "Don't be afraid to launch a product without machine learning. Start with heuristics if they work."
   ]
  ],
  "dcomp": "A payments company's fraud model flags 2% of transactions, but the ops team can review only 0.5%. 20 minutes: the cost of each error type, how you'd set the threshold, how you'd evaluate it, and how you'd explain the trade-off to the head of operations."
 },
 {
  "t": "LLM internals, retrieval (RAG) and tool use",
  "sk": [
   "ai"
  ],
  "goal": "Ground LLM answers in documents with citations, and let models call your own tools safely.",
  "why": "'Chat with our documents and systems' is the most common enterprise AI deployment. You'll be expected to build it well.",
  "learn": [
   [
    "Anthropic · Courses (real-world prompting, tool use)",
    "https://github.com/anthropics/courses",
    "Do the tool-use notebooks end to end."
   ],
   [
    "Hugging Face · LLM Course (semantic search with embeddings)",
    "https://huggingface.co/learn/llm-course/chapter1/1",
    "Find the semantic search section in the Datasets chapter."
   ]
  ],
  "deep": [
   [
    "Anthropic · Building effective agents",
    "https://www.anthropic.com/engineering/building-effective-agents",
    "Workflows vs agents. Start simple."
   ],
   [
    "Andrej Karpathy · Neural Networks: Zero to Hero (micrograd, then Let's build GPT)",
    "https://karpathy.ai/zero-to-hero.html",
    "Karpathy taught Stanford's CS231n. Type along. Don't copy the repo."
   ],
   [
    "Hugging Face · LLM Course, Chapters 1–2",
    "https://huggingface.co/learn/llm-course/chapter1/1",
    "Transformers, tokenizers, pipelines."
   ]
  ],
  "practice": [
   "Build retrieval over a few 10-K filings: chunking, embeddings, vector search and cited answers."
  ],
  "kata": "2 cold re-solves plus 1 new medium.",
  "ops": [
   36,
   40
  ],
  "explain": "RAG vs fine-tuning: when is each the right call? Consider freshness, citations, cost and changing behaviour.",
  "check": [
   "Chunk documents with overlap and justify your chunk size with retrieval results.",
   "Return answers with citations, and say 'not found' when retrieval is weak.",
   "Implement one tool-call loop: the model requests a tool, your code runs it and returns the result."
  ],
  "cards": [
   [
    "What is RAG, in one sentence?",
    "Retrieve relevant documents for a query and put them in the prompt, so the model answers from them with citations."
   ],
   [
    "RAG vs fine-tuning?",
    "RAG suits knowledge that changes or needs citations. Fine-tuning changes style, format or behaviour. Usually try prompting, then RAG, first."
   ],
   [
    "What is an embedding?",
    "A vector that represents meaning. Similar texts end up close together (by cosine similarity)."
   ],
   [
    "What's the chunking trade-off?",
    "Small chunks are precise but lose context. Large chunks keep context but add noise and cost. Use overlap and measure retrieval quality."
   ],
   [
    "What is hybrid search?",
    "Combining keyword search (BM25) with vector similarity. It catches exact terms such as tickers and IDs as well as paraphrases."
   ],
   [
    "What is the tool-use loop?",
    "The model returns a tool call, your code validates and executes it, returns the result, and the model continues until it answers."
   ],
   [
    "Why must tools validate their inputs?",
    "The model can produce wrong or malicious arguments, so the tool must enforce permissions and schemas itself."
   ],
   [
    "What metric tells you retrieval works?",
    "Recall@k (hit rate): for labelled questions, does the right chunk appear in the top k results?"
   ],
   [
    "What is backpropagation, in one line?",
    "Applying the chain rule backwards through the computation graph to get the gradient of the loss for every parameter."
   ],
   [
    "What is attention doing in a transformer?",
    "Each token scores how relevant every other token is and mixes in their information according to those weights."
   ],
   [
    "What is the context window?",
    "The maximum number of tokens (input plus output) the model can attend to in one call."
   ]
  ],
  "dcomp": "A manufacturer's engineers spend hours searching 10,000 PDF manuals. 20 minutes: the users and their questions, what a retrieval assistant must get right, how you'd build an eval set, the failure modes (outdated manuals, made-up torque values), and a pilot plan."
 },
 {
  "t": "Evals, guardrails, security and agents, and Project 7",
  "sk": [
   "ai",
   "eng"
  ],
  "goal": "Measure LLM application quality systematically and defend against prompt injection and data leakage. Then make it safe to roll out: least privilege, logging and a kill switch.",
  "why": "A customer will only scale an AI tool that's measured and safe. Evals are how you earn that trust.",
  "learn": [
   [
    "Hamel Husain · Your AI Product Needs Evals",
    "https://hamel.dev/blog/posts/evals/",
    "A practical framework from a practitioner."
   ],
   [
    "OWASP · Top 10 for LLM Applications",
    "https://genai.owasp.org/llm-top-10/",
    "Map each risk to your Project 7."
   ]
  ],
  "deep": [
   [
    "Anthropic · Courses (prompt evaluations)",
    "https://github.com/anthropics/courses",
    "Build an eval harness while you go through it."
   ],
   [
    "Anthropic · Building effective agents (re-read the patterns section)",
    "https://www.anthropic.com/engineering/building-effective-agents",
    "Map Project 7 onto one of the patterns."
   ],
   [
    "Full Stack Deep Learning · LLM Bootcamp (deployment, UX, LLMOps lectures)",
    "https://fullstackdeeplearning.com/llm-bootcamp/",
    "Founded by UC Berkeley PhD alumni. Some tooling is dated; the principles still hold."
   ],
   [
    "Eugene Yan · Patterns for building LLM-based systems",
    "https://eugeneyan.com/writing/llm-patterns/",
    "Evals, RAG, guardrails and caching, with examples."
   ]
  ],
  "practice": [
   "Measure retrieval recall@k, answer correctness and refusal behaviour, and run the evals on every prompt change.",
   "Draw your architecture diagram and mark every trust boundary."
  ],
  "kata": "Mock interview plus 2 cold re-solves. Then a 45-minute debugging drill in an unfamiliar codebase, AI off.",
  "ops": [
   37,
   38,
   45,
   41
  ],
  "explain": "Explain prompt injection to a security officer, along with three layered defences.",
  "check": [
   "Build an eval harness that runs on every change and reports pass rates.",
   "Demonstrate a prompt injection against your app, then show the mitigation working.",
   "Explain how you would roll out an AI assistant to 50 analysts safely: pilot, training, feedback, kill switch."
  ],
  "cards": [
   [
    "Why build evals before adding features?",
    "Without a test set you can't tell whether a prompt or model change helped or broke things. Evals are unit tests for AI behaviour."
   ],
   [
    "What is prompt injection?",
    "Untrusted text (user input, retrieved documents) containing instructions that hijack the model's behaviour."
   ],
   [
    "What are layered defences against injection?",
    "Least-privilege tools, treating retrieved text as data, human approval for risky actions, output validation, and monitoring."
   ],
   [
    "What's the risk with LLM-as-judge, and the fix?",
    "The judge can be biased or wrong. Validate it against human labels on a sample and track the agreement rate."
   ],
   [
    "What goes in an eval set?",
    "Typical cases, edge cases, adversarial and injection cases, and cases where the right answer is to refuse or say 'not found', each with an expected outcome."
   ],
   [
    "Offline vs online evaluation?",
    "Offline: a fixed test set run before release. Online: real usage metrics and feedback after release (A/B tests, thumbs up/down, task success)."
   ],
   [
    "What are the basics of handling PII?",
    "Collect as little as possible, mask or redact it before sending to third parties, restrict access and set a retention period."
   ],
   [
    "What levers reduce cost and latency in LLM apps?",
    "Smaller models for easy steps, caching, shorter prompts, batching, streaming, and less retrieved context."
   ],
   [
    "Workflow vs agent?",
    "A workflow runs predefined steps orchestrated by code: predictable. An agent lets the model choose the steps and tools: flexible but harder to control. Start with a workflow."
   ],
   [
    "What is human-in-the-loop?",
    "A person approves or corrects high-impact model outputs before they take effect."
   ],
   [
    "What is a kill switch?",
    "A fast way to turn off the AI feature and fall back to the manual process if quality or safety drops."
   ],
   [
    "What is a trust boundary?",
    "A point where data crosses between trust levels (user to server, server to a third-party API). Validate and log there."
   ]
  ],
  "dcomp": "A government agency wants an AI agent to draft replies to citizens' benefit questions. 20 minutes: the workflow, what the agent may and may not do, guardrails, the eval set and pass bar before launch, and who approves the outputs."
 },
 {
  "t": "System design",
  "sk": [
   "eng"
  ],
  "goal": "Design scalable, reliable systems out loud, including ML systems, and ship your decision model.",
  "why": "Junior FDE loops often include a light system-design round, and real deployments need these trade-offs.",
  "learn": [
   [
    "System Design Primer · How to approach a system design interview, plus the core topics",
    "https://github.com/donnemartin/system-design-primer",
    "Do the worked examples by hand before reading the answers."
   ],
   [
    "Stanford CS329S · Machine Learning Systems Design (lecture notes)",
    "https://stanford-cs329s.github.io/",
    "Stanford's ML systems course. Read the deployment and monitoring notes."
   ]
  ],
  "deep": [
   [
    "Designing Data-Intensive Applications · Replication and partitioning overview",
    "https://dataintensive.net/",
    "Concepts only."
   ]
  ],
  "practice": [
   "Write up two system designs: a URL shortener, and a daily ML scoring pipeline for 10,000 assets.",
   "Mock coding interview #2: 45 minutes, timed, with a peer.",
   "Decomposition rep #2 (see below)."
  ],
  "kata": "Mock interview plus 3 cold re-solves.",
  "ops": [
   39,
   53
  ],
  "explain": "Explain caching, queues and replication with one real example each, and the failure mode each one introduces.",
  "check": [
   "Run a 35-minute system design out loud: requirements, API, data model, scale estimate, bottlenecks.",
   "Explain horizontal vs vertical scaling, and where state lives.",
   "Explain the CAP trade-off in practical terms."
  ],
  "cards": [
   [
    "What are the steps of a system design interview?",
    "Clarify requirements and scale, define the API, the data model, a high-level design, then deep-dive on bottlenecks, trade-offs and failure modes."
   ],
   [
    "Vertical vs horizontal scaling?",
    "A bigger machine vs more machines. Horizontal scaling needs stateless services and shared or partitioned state."
   ],
   [
    "Why add a message queue?",
    "To decouple producers from consumers, absorb traffic spikes and retry failed work asynchronously."
   ],
   [
    "What's the main risk of caching?",
    "Serving stale data. Choose TTLs or invalidate on write, depending on how much staleness is tolerable."
   ],
   [
    "Replication vs partitioning?",
    "Replication copies data for availability and read scale. Partitioning (sharding) splits data for write and storage scale."
   ],
   [
    "What does CAP mean in practice?",
    "During a network partition you must choose consistency (refuse or stall) or availability (serve possibly stale data)."
   ],
   [
    "Batch vs real-time scoring?",
    "Batch scores on a schedule: cheap and simple, fine for daily decisions. Real-time scores per request: fresh, but costlier and latency-sensitive."
   ],
   [
    "10,000 assets scored hourly is how much load?",
    "About 240,000 predictions a day, roughly 3 per second. One worker handles that easily. Estimate before you over-engineer."
   ]
  ],
  "dcomp": "A logistics firm loses 3% of shipments to delays. What would you build first? 20 minutes, recorded."
 },
 {
  "t": "Capstone build",
  "sk": [
   "strat",
   "eng"
  ],
  "goal": "Build a thin, end-to-end slice of a real deployment for a real user.",
  "why": "One real deployment with measured impact beats ten tutorial projects. This is the centrepiece of your story.",
  "learn": [
   [
    "Made With ML · Design, develop, deploy, iterate",
    "https://madewithml.com/",
    "Use it as a checklist for production readiness."
   ],
   [
    "Stanford CS329S · Deployment and monitoring notes",
    "https://stanford-cs329s.github.io/",
    "Re-read the deployment and monitoring material."
   ]
  ],
  "deep": [
   [
    "Full Stack Deep Learning · LLM Bootcamp",
    "https://fullstackdeeplearning.com/llm-bootcamp/",
    "Deployment, UX and LLMOps lectures."
   ]
  ],
  "practice": [
   "Capstone sprint 1: discovery notes, a scope document with non-goals, the data pipeline, and a first end-to-end slice deployed. Ugly is fine; it must be real.",
   "Put it in front of your user this week and collect their feedback."
  ],
  "kata": "Mock coding interview #4 plus 3 cold re-solves.",
  "ops": [
   56,
   57
  ],
  "explain": "Write a one-paragraph problem statement for your capstone, naming the actor, the decision, the metric and the deadline.",
  "check": [
   "Your capstone has a real user who has seen it and given feedback.",
   "The end-to-end slice works, from raw data to a decision the user can act on.",
   "You can explain every component without notes."
  ],
  "cards": [
   [
    "What is a thin vertical slice?",
    "A minimal end-to-end version that touches every layer (data, logic, UI), so integration risks show up early."
   ],
   [
    "How do you defend against scope creep?",
    "Write the non-goals down. Anything new goes to a backlog unless the pilot metric needs it."
   ],
   [
    "How should a 5-minute demo be structured?",
    "Problem and user, the workflow before and after, a live demo of the core path, impact and metrics, architecture and trade-offs, next steps."
   ],
   [
    "What makes a portfolio project credible?",
    "A real user and problem, a live demo, tests, a clear README, honest limitations and a measured result."
   ],
   [
    "What is STAR?",
    "Situation, Task, Action, Result, plus what you learned or would change."
   ],
   [
    "Why ship an ugly version first?",
    "Real feedback beats polish, and early integration exposes the hard problems while there's still time to fix them."
   ]
  ],
  "mixed": true,
  "dcomp": "Pick the customer for your capstone. 20 minutes: their goal, the users, the decision your build improves, the metric tree, the data and its gaps, the MVP you're shipping and the rollout risks. This becomes the opening of your demo."
 },
 {
  "t": "Ship the capstone and run the interview loop",
  "sk": [
   "strat",
   "eng",
   "algo"
  ],
  "goal": "Ship the capstone with measured results, and rehearse the full interview loop.",
  "why": "Your proof and your story have to come together: a live product, a memo, a demo and confident answers.",
  "learn": [
   [
    "Tech Interview Handbook · Behavioural interview section",
    "https://www.techinterviewhandbook.org/",
    "Prepare your STAR stories from it."
   ],
   [
    "System Design Primer · Practice questions",
    "https://github.com/donnemartin/system-design-primer",
    "Do one per day, out loud."
   ]
  ],
  "deep": [
   [
    "Exponent · Palantir DS guide (revisit)",
    "https://www.tryexponent.com/guides/palantir-deployment-strategist-interview",
    "Final format check."
   ]
  ],
  "practice": [
   "A full mock loop: coding, decomposition, system design and behavioural. Ask engineers, FDEs or alumni, and record it."
  ],
  "kata": "Two timed medium problems a day, mixing patterns (interleaved).",
  "ops": [
   58,
   54
  ],
  "explain": "Record a 5-minute demo, watch it back, and write down three things you'd change.",
  "check": [
   "The capstone is live, documented, tested and reviewed by someone else.",
   "Six STAR stories ready: conflict, failure, ownership, ambiguity, impact, learning fast.",
   "You can explain your capstone's architecture and trade-offs in 3 minutes."
  ],
  "cards": [
   [
    "Which six behavioural stories should you prepare?",
    "Conflict, failure, leadership/ownership, ambiguity, measurable impact, and learning something fast."
   ],
   [
    "How should you answer 'tell me about yourself' for an FDE or DS role?",
    "Your finance/PE analytical base, then the pivot (what you built and the proof), then why this role and company, then what you bring (domain knowledge plus shipping)."
   ],
   [
    "What do you do when you don't know an answer?",
    "Say what you do know, reason from first principles out loud, and explain how you'd find out. Don't bluff."
   ],
   [
    "Good questions to ask your interviewers?",
    "How success is measured in the first 90 days, a recent deployment that went wrong, and how FDEs and product teams work together."
   ],
   [
    "What sections go in a go/no-go memo?",
    "Context, the decision being asked for, evidence against the criteria, risks, cost, recommendation and rollback plan."
   ]
  ],
  "mixed": true,
  "dcomp": "Mock decomposition round: a hospital network says its emergency departments are overcrowded. 30 minutes, timed and recorded: clarify the goal, users, metric tree, data inventory (including data two or three steps away), priorities, MVP workflow, rollout and risks. Write the summary afterwards."
 },
 {
  "t": "Interview sprint and final review",
  "sk": [
   "algo",
   "sql",
   "py",
   "strat"
  ],
  "goal": "Pass a closed-book final exam across all skills, polish the portfolio and run applications at volume.",
  "why": "Readiness is demonstrated under time pressure and confirmed by external review, not by finishing a course.",
  "learn": [
   [
    "NeetCode · Roadmap (review by pattern)",
    "https://neetcode.io/roadmap",
    "Re-solve one problem from each pattern cold."
   ]
  ],
  "deep": [],
  "practice": [
   "Final exam, closed book and timed: 2 medium coding problems in 60 minutes, 1 SQL set, 1 decomposition, 1 system design and 1 ML/LLM evaluation question. Grade it against the rubric.",
   "Apply to roles every week and follow up. Ask each person who reviewed your work for a referral or an introduction."
  ],
  "kata": "A daily timed mixed set (interleaved patterns).",
  "ops": [
   55,
   59
  ],
  "explain": "Write a letter to yourself in week 1: what worked, what you'd change, and what you still need to learn on the job.",
  "check": [
   "Score at least 80% on every component of the final exam.",
   "Portfolio: 9 projects (or 5 strong ones) public, with READMEs and demos.",
   "An external reviewer (an engineer or FDE) has reviewed your capstone and given you a mock interview."
  ],
  "cards": [
   [
    "What should you do in the first 5 minutes of a coding interview?",
    "Restate the problem, ask clarifying questions, write 2–3 examples including edge cases, propose the brute force, then optimise."
   ],
   [
    "What should you do when stuck in an interview?",
    "Say so, revisit the examples, try a simpler version, run through common patterns (hash map, two pointers, BFS, DP), and ask for a hint gracefully."
   ],
   [
    "What sets a junior FDE apart beyond coding?",
    "Domain fluency, comfort with ambiguity, communicating with non-technical users, and owning outcomes end to end."
   ],
   [
    "What should you check at the offer stage?",
    "The team, mentorship, travel and on-site client time, the growth path, and all components of compensation."
   ]
  ],
  "mixed": true,
  "dcomp": "Final mock decomposition round: a national wildfire service wants to position crews and equipment before fire season. 30 minutes, timed and recorded, using the full structure. Write the summary and the one thing you'd do differently."
 }
];
const PROJECTS = [
 {
  "t": "Clean Ledger",
  "skills": "Python · testing · Git",
  "open": 2,
  "week": 3,
  "brief": "A fund's back office gets monthly transaction exports from five portfolio companies, each in a slightly different format. Build a command-line tool that validates, normalises and summarises them.",
  "must": [
   "Reads at least 2 CSV formats (different column names and date formats) through a config mapping",
   "Writes rejected rows to a separate errors file, with a reason for each row",
   "Handles duplicates and negative amounts (refunds) explicitly",
   "Outputs totals by company and month",
   "At least 10 pytest tests, including an empty file, malformed rows and duplicates",
   "README with usage, example input and output, and limitations",
   "Built up incrementally in Git (at least 15 meaningful commits)"
  ],
  "stretch": [
   "Installable CLI via a pyproject.toml entry point",
   "Property-based tests with Hypothesis",
   "Process 1 million rows in under 10 seconds (profile it)"
  ],
  "story": "A time you turned messy inputs into reliable numbers: which failure modes you found and how tests caught them.",
  "verify": {
   "commits": 15,
   "tests": 10,
   "readme": 1200,
   "py": true
  }
 },
 {
  "t": "Portfolio KPI Warehouse",
  "skills": "SQL · data modelling",
  "open": 4,
  "week": 5,
  "brief": "Design a database for a PE fund: funds, portfolio companies, sectors, monthly KPIs (revenue, EBITDA, cash, headcount) and covenants. Answer the questions an investment committee actually asks.",
  "must": [
   "Normalised schema with primary and foreign keys, constraints and an ER diagram",
   "Synthetic but realistic data for at least 20 companies × 36 months, generated by a Python script",
   "10 analysis queries: LTM revenue, YoY growth (LAG), top 3 per sector per quarter (window function), covenant breaches, missing reports",
   "A reconciliation query proving totals aren't inflated by joins",
   "Indexes justified with EXPLAIN QUERY PLAN, before and after",
   "README stating the grain of every query's output"
  ],
  "stretch": [
   "Views that feed an investment-committee dashboard",
   "Port to PostgreSQL and compare",
   "Data-quality checks written as SQL tests"
  ],
  "story": "How you'd give an investment committee numbers it can trust, and how you proved the totals reconcile.",
  "verify": {
   "commits": 10,
   "sql": true,
   "readme": 1200,
   "tests": 3
  }
 },
 {
  "t": "Decision Memo",
  "skills": "pandas · statistics · communication",
  "open": 6,
  "week": 7,
  "brief": "Pick a public dataset tied to a real decision (e.g. FRED macro series with SEC financials for a sector, city service-request data, or a public loan dataset). Deliver an analysis an executive would act on.",
  "must": [
   "One sentence up front stating the decision, its owner and the metric",
   "Data audit: grain, missing values, duplicates, biases, and what can't be concluded",
   "A baseline and at least one segment comparison, with uncertainty (bootstrap confidence intervals)",
   "3–5 charts, each with a 'so what' headline",
   "Reproducible with one command, with a requirements file",
   "A one-page memo: recommendation, evidence, risks, next step"
  ],
  "stretch": [
   "A simple interactive dashboard (e.g. Streamlit)",
   "Sensitivity analysis on the key assumptions"
  ],
  "story": "A recommendation you made from imperfect data, and how you communicated the uncertainty.",
  "verify": {
   "commits": 10,
   "readme": 1500,
   "py": true,
   "deps": true
  }
 },
 {
  "t": "Integration Service",
  "skills": "APIs · FastAPI · data pipelines",
  "open": 8,
  "week": 11,
  "brief": "Build a service that pulls data from a public API (FRED or SEC EDGAR, or any public API you care about), stores it incrementally and exposes a FastAPI endpoint that answers a decision question, e.g. 'latest leverage and 4-quarter trend for ticker X'.",
  "must": [
   "API client with timeouts, retries with backoff, rate-limit handling and logging",
   "Incremental, idempotent loads: re-running never duplicates data",
   "FastAPI endpoints with Pydantic validation, clear error responses and OpenAPI docs",
   "Unit tests with mocked HTTP, plus one integration test",
   "Secrets in environment variables: commit a .env.example, never real keys",
   "README with an architecture diagram, setup steps and example calls"
  ],
  "stretch": [
   "A scheduled job (cron or a GitHub Actions schedule)",
   "A caching layer",
   "A simple front-end page"
  ],
  "story": "Integrating an unreliable external system: what broke and how you made it robust.",
  "verify": {
   "commits": 15,
   "tests": 8,
   "readme": 1500,
   "deps": true,
   "envExample": true
  }
 },
 {
  "t": "Ship It",
  "skills": "Docker · CI/CD · cloud · observability",
  "open": 15,
  "week": 16,
  "brief": "Make Project 4 production-shaped: containerised, tested in CI, deployed publicly, observable and recoverable.",
  "must": [
   "A slim Dockerfile running as a non-root user, plus docker compose for the local database",
   "GitHub Actions running lint, type checks and tests on every push, with a badge in the README",
   "Deployed to a free or cheap host with HTTPS and a /health endpoint",
   "Structured logs, and one dashboard or saved query for errors and latency",
   "A runbook: deploy, roll back, rotate a secret, and what to do when the upstream API is down",
   "A post-mortem of one real bug you hit"
  ],
  "stretch": [
   "Infrastructure as code (e.g. Terraform)",
   "Automatic deploy on tag (CD)",
   "A load test with a p95 latency report"
  ],
  "story": "How you'd keep a customer's service running, and how you'd recover when it failed.",
  "verify": {
   "commits": 15,
   "tests": 8,
   "readme": 1500,
   "ci": true,
   "docker": true
  }
 },
 {
  "t": "Decision Model",
  "skills": "ML · evaluation · deployment",
  "open": 18,
  "week": 19,
  "brief": "Predict something that drives a costly decision (which loans default, which customers churn, which machines fail next week) and serve it so an operator can act on it. Pick a domain outside private equity this time (health, energy, retail, logistics, public services) to show range.",
  "must": [
   "Framed first as a decision with a cost matrix and a baseline (a rule or the majority class)",
   "A time-based split, with a documented leakage audit",
   "At least 2 models compared against the baseline, with the threshold chosen by expected cost",
   "A model card: data, metrics, limitations, fairness and risk considerations",
   "Batch or API scoring, served through your Project 5 stack",
   "A pilot design: users, success metric, guardrail metric, duration and go/no-go criteria"
  ],
  "stretch": [
   "A calibration plot and drift monitoring",
   "SHAP explanations of the top features",
   "Experiment tracking (e.g. MLflow)"
  ],
  "story": "A model you deliberately didn't over-trust: the baseline, the leakage you avoided, and how the threshold fitted the business.",
  "verify": {
   "commits": 15,
   "tests": 5,
   "readme": 1500,
   "deps": true
  }
 },
 {
  "t": "Grounded Copilot",
  "skills": "LLMs · RAG · evals · security",
  "open": 20,
  "week": 21,
  "brief": "An analyst copilot over real documents (e.g. 10-K filings or credit agreements) that answers with citations, extracts structured fields and knows when to say 'not found'. Use a corpus outside finance if you can (public health guidance, building codes, a product manual set) to show range.",
  "must": [
   "Ingestion, chunking, embeddings and retrieval, with citations",
   "Structured extraction into a validated schema (e.g. covenant terms, revenue by segment)",
   "An eval set of at least 50 questions, including adversarial, injection and 'not in the documents' cases, with reported metrics",
   "Guardrails: injection mitigations, PII redaction in logs, least-privilege tools",
   "Cost and latency per query measured, and a fallback when the model fails",
   "A short rollout plan for 20 analysts, including training and a feedback loop"
  ],
  "stretch": [
   "Hybrid search with reranking",
   "A tool that queries your Project 2 database",
   "A human review queue for low-confidence answers"
  ],
  "story": "How you measured and secured an AI system before putting it in front of users.",
  "verify": {
   "commits": 20,
   "tests": 8,
   "readme": 1500,
   "ci": true,
   "envExample": true
  }
 },
 {
  "t": "Capstone: Real Deployment",
  "skills": "Everything",
  "open": 23,
  "week": 24,
  "brief": "Find a real user with a real workflow problem (a portfolio company, a family business, a student organisation, a former colleague) and deploy something that changes a decision or saves time. Then measure it.",
  "must": [
   "Discovery notes from at least 3 conversations with users (Mom Test style), plus a workflow map",
   "A scope document with non-goals, a success metric and the baseline",
   "A working, deployed product (data, then logic/model/LLM, then UI or API) with tests and CI",
   "Used by the real user for at least 2 weeks, with adoption and impact measured against the baseline",
   "A go/no-go memo and a 5-minute demo video",
   "An external technical review (by an engineer or FDE), with their feedback and your response documented"
  ],
  "stretch": [
   "A rollout to a second user or site",
   "A cost model and the ROI case for scaling"
  ],
  "story": "Your headline interview story: from discovery to measured impact at a real user.",
  "verify": {
   "commits": 30,
   "tests": 10,
   "readme": 2000,
   "ci": true
  }
 },
 {
  "t": "PE Workflow Pack (n8n)",
  "skills": "n8n · automation · AI nodes · APIs",
  "open": 9,
  "week": 10,
  "brief": "Build three n8n workflows that automate real private-equity chores, export them as JSON to a public repo and publish one as an n8n community template. It is the application artifact for n8n's own Forward Deployed Engineer and Deployment Strategist roles (Lithuania is on their EMEA list), and it shows any FDE employer that you can ship a working automation for a business user in days, not months.",
  "must": [
   "Three workflows, each solving one PE task end to end. For example: (1) a portfolio company's monthly KPI pack arrives by email, an LLM node extracts the figures, they are validated and appended to a table, and a summary goes to Slack or Teams; (2) a weekly deal-pipeline digest from a CRM or sheet; (3) a news and filings monitor for portfolio companies with LLM triage",
   "Failure handling in every workflow: an Error Trigger workflow that alerts you, retries on HTTP nodes, and a dead-letter path for records that fail validation",
   "At least one Code node doing real transformation (JavaScript or Python), and one HTTP Request node calling an API that has no built-in n8n node",
   "LLM steps return structured JSON that is validated before it is used; record the cost per run and the accuracy on 10 hand-labelled samples",
   "Credentials live only in n8n's credential store: the exported workflow JSON holds credential references, never keys (check every export before committing), and a .env.example lists what is needed",
   "A README per workflow: the business problem, a screenshot of the canvas, setup steps, sample input and output, and the time it saves per week"
  ],
  "stretch": [
   "Publish one workflow on the n8n community templates site and link it from the README",
   "Self-host n8n with Docker Compose and document the setup",
   "A 2-minute screen recording of one workflow running on sample data",
   "Use the AI Agent node with a tool, e.g. SQL over your Project 2 warehouse"
  ],
  "story": "Automating a recurring analyst chore for non-technical users: what you automated, how you handled bad inputs, and the hours it saves each week.",
  "verify": {
   "commits": 8,
   "readme": 1500,
   "workflows": 3,
   "envExample": true
  }
 }
];
const RUBRIC = [
 [
  "Correctness and tests",
  "Works on new inputs; edge cases are tested; nothing is copied blindly."
 ],
 [
  "Engineering quality",
  "Clear structure, README, reproducible setup, no secrets committed."
 ],
 [
  "Decision impact",
  "Clear framing: owner, decision, metric, baseline and limitations."
 ],
 [
  "Communication",
  "A memo, demo or README that a busy stakeholder understands in 2 minutes."
 ]
];
const METHOD = [
 [
  "Retrieval practice",
  "Recalling an answer strengthens memory more than rereading it. Every day starts with recall cards: type or say the answer before you reveal it. Dunlosky et al. (2013) rated practice testing as a high-utility technique; rereading and highlighting rated low."
 ],
 [
  "Spaced repetition",
  "Reviews are scheduled just before you'd forget, using an FSRS-style scheduler (as used in Anki) aiming for about 90% recall. Grade honestly: Again, Hard, Good or Easy."
 ],
 [
  "Interleaving",
  "Daily reviews and cold kata re-solves mix topics instead of drilling one at a time. This trains you to recognise which tool a problem needs, which is the actual interview skill (Rohrer & Taylor)."
 ],
 [
  "Pretesting",
  "Each week opens by attempting the checkpoint cold and predicting your score. Failed attempts before instruction improve later learning, and comparing your prediction with your real score trains calibration."
 ],
 [
  "Predict, run, modify (PRIMM)",
  "Before running any example from a lecture, predict its output, then run it, investigate, modify it and finally build your own version. Worked examples come first, then you work more on your own."
 ],
 [
  "Deliberate practice",
  "Timed katas just beyond your current level, with immediate feedback, focused on your weak patterns. When you're stuck: read only the idea, close it, and re-implement from memory the next day."
 ],
 [
  "Explain it (Feynman)",
  "Each week you write a plain-language explanation for a non-technical reader. Gaps in your explanation are gaps in your understanding (self-explanation research)."
 ],
 [
  "Mastery gates",
  "A week passes only when you score at least 80% on a closed-book checkpoint (and ship the project, if one is due). Moving on with gaps compounds them (Bloom's mastery learning)."
 ],
 [
  "Building",
  "Nine projects with rubrics turn knowledge into evidence. Every project needs a public repo, a README, an interview story and, where there is code, tests."
 ],
 [
  "AI as a tutor, not a crutch",
  "Weeks 1–12: no AI code generation for katas or problem sets. Ask for hints and explanations only, after 15 minutes stuck. From week 13 use AI tools as you would on the job, but you must be able to explain and rewrite every line yourself."
 ],
 [
  "Sleep and recovery",
  "Memory consolidates during sleep. Seven or more hours beats a late-night cram, and a rest day each week keeps 26 weeks sustainable."
 ],
 [
  "Real ratings, not self-ratings",
  "Checkpoints are auto-graded exams: code runs against hidden tests, SQL is compared with a reference query, answers are checked exactly. Each skill carries a Glicko-2 rating (the system used in competitive chess) with an uncertainty band, so the app knows how good you are and picks practice just above your level."
 ]
];
const SESSIONS = [
 [
  "Session 1 · Cold start",
  "Rated cold probe on this module (a pretest: getting things wrong first makes the lesson stick), then the first learning block."
 ],
 [
  "Session 2 · Learn",
  "Finish the core material with PRIMM: predict, run, investigate, modify, make."
 ],
 [
  "Session 3 · Build",
  "Practice set and kata. Most learning happens here."
 ],
 [
  "Session 4 · Build",
  "Field ops, project work or more practice."
 ],
 [
  "Session 5 · Explain",
  "Feynman write-up (and decomposition rep), then rated Arena practice on weak spots."
 ],
 [
  "Session 6 · Checkpoint",
  "Auto-graded exam. 80% to pass and unlock the next module."
 ]
];
const DAY_PLAN = [
 [
  "Recall cards",
  0.08,
  "Spaced, interleaved review. Do this first, before anything else."
 ],
 [
  "Kata",
  0.14,
  "Timed deliberate practice: a new problem or a cold re-solve."
 ],
 [
  "Learn",
  0.36,
  "Lectures and readings with PRIMM: pause, predict, then run."
 ],
 [
  "Build",
  0.36,
  "Problem sets and projects. Most of the learning happens here."
 ],
 [
  "Log and plan",
  0.06,
  "What clicked, what confused you, tomorrow's first task."
 ]
];
