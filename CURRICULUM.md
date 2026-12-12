# FIELDCRAFT: a 12-month path to junior Deployment Strategist / FDE

_Generated from `curriculum.js` and `items/`, the same data the app uses. Edit those, not this file._

**About 6 focused hours a week (~310 hours in total).** There are 26 modules of two weeks each. A module is six sessions of about two hours, three a week, plus about 10 minutes of phone recall on most days. Modules 1–12 make you job-ready for analyst-engineer and junior deployment roles by month 6. Modules 13–26 add CS depth, ML, applied AI, system design and the interview loop. Every area is covered at about half depth; each module lists optional deeper resources.

## How progress is measured

- **Auto-graded checkpoint exams.** Each module ends with an exam drawn from a bank of rated items (260 items in total). Python runs against hidden tests in the browser, SQL is compared with a reference query, and other answers are checked exactly. You need 80% to pass (75% on mixed review modules). A failed attempt locks retakes for 8 hours.
- **Glicko-2 skill ratings.** Every graded answer updates a rating with an uncertainty band for one of eight skills (Python, SQL, data analysis, algorithms, engineering, ML, applied AI, deployment strategy). These blend into Deployment Strategist and FDE readiness scores, measured against a junior bar of 1500.
- **Arena.** Adaptive rated practice that picks items just above your level, weighted toward weak skills. An item only counts toward your rating once every 30 days.
- **Verified projects.** A project ships only when its public GitHub repo passes an automated check: commits, README, test count, CI and Docker where relevant, and no committed secrets.

## Method

- **Retrieval practice.** Recalling an answer strengthens memory more than rereading it. Every day starts with recall cards: type or say the answer before you reveal it. Dunlosky et al. (2013) rated practice testing as a high-utility technique; rereading and highlighting rated low.
- **Spaced repetition.** Reviews are scheduled just before you'd forget, using an FSRS-style scheduler (as used in Anki) aiming for about 90% recall. Grade honestly: Again, Hard, Good or Easy.
- **Interleaving.** Daily reviews and cold kata re-solves mix topics instead of drilling one at a time. This trains you to recognise which tool a problem needs, which is the actual interview skill (Rohrer & Taylor).
- **Pretesting.** Each week opens by attempting the checkpoint cold and predicting your score. Failed attempts before instruction improve later learning, and comparing your prediction with your real score trains calibration.
- **Predict, run, modify (PRIMM).** Before running any example from a lecture, predict its output, then run it, investigate, modify it and finally build your own version. Worked examples come first, then you work more on your own.
- **Deliberate practice.** Timed katas just beyond your current level, with immediate feedback, focused on your weak patterns. When you're stuck: read only the idea, close it, and re-implement from memory the next day.
- **Explain it (Feynman).** Each week you write a plain-language explanation for a non-technical reader. Gaps in your explanation are gaps in your understanding (self-explanation research).
- **Mastery gates.** A week passes only when you score at least 80% on a closed-book checkpoint (and ship the project, if one is due). Moving on with gaps compounds them (Bloom's mastery learning).
- **Building.** Nine projects with rubrics turn knowledge into evidence. Every project needs a public repo, a README, an interview story and, where there is code, tests.
- **AI as a tutor, not a crutch.** Weeks 1–12: no AI code generation for katas or problem sets. Ask for hints and explanations only, after 15 minutes stuck. From week 13 use AI tools as you would on the job, but you must be able to explain and rewrite every line yourself.
- **Sleep and recovery.** Memory consolidates during sleep. Seven or more hours beats a late-night cram, and a rest day each week keeps 26 weeks sustainable.
- **Real ratings, not self-ratings.** Checkpoints are auto-graded exams: code runs against hidden tests, SQL is compared with a reference query, answers are checked exactly. Each skill carries a Glicko-2 rating (the system used in competitive chess) with an uncertainty band, so the app knows how good you are and picks practice just above your level.

## The six sessions of a module

- **Session 1 · Cold start:** Rated cold probe on this module (a pretest: getting things wrong first makes the lesson stick), then the first learning block.
- **Session 2 · Learn:** Finish the core material with PRIMM: predict, run, investigate, modify, make.
- **Session 3 · Build:** Practice set and kata. Most learning happens here.
- **Session 4 · Build:** Field ops, project work or more practice.
- **Session 5 · Explain:** Feynman write-up (and decomposition rep), then rated Arena practice on weak spots.
- **Session 6 · Checkpoint:** Auto-graded exam. 80% to pass and unlock the next module.

## Phase 1: Foundations (Modules 1–6)

_Python, Git and SQL from zero_

### Module 1: Python from zero: values, functions, control flow

**Goal:** Write and run small Python programs from a terminal, and set up the tools you'll use for 26 weeks.  
**Why it matters:** Every FDE task starts in a terminal and an editor. Being fluent with the basics frees your attention for the client's problem.

**Core learning**

- [Harvard CS50P · Lectures 0–2 (Functions, Conditionals, Loops)](https://cs50.harvard.edu/python/): Pause before every demo and predict the output out loud, then run it (PRIMM: predict, run, investigate, modify, make).
- [MIT Missing Semester 2026 · Course overview and the shell](https://missing.csail.mit.edu/2026/): Follow along in your own terminal. Don't just watch.

**Go deeper (optional)**

- [Python tutorial · Chapters 3–4](https://docs.python.org/3/tutorial/): Reference reading. Type every example rather than copying it.
- [MIT 6.100L (OCW) · Introduction to CS and Programming using Python](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/): The full MIT intro course, for more depth and harder problem sets.
- [Automate the Boring Stuff with Python](https://automatetheboringstuff.com/): Practical scripts for office work. Good for extra reps.

**Practice**

- Install Python 3.12+, VS Code and Git. Create a GitHub repo called learning-log and commit a short note every study day.
- CS50P Problem Sets 0–2. Solve them yourself first. If you're stuck for 20 minutes, read the docs, not a solution.
- Finance warm-ups: a compound-interest function, a loan amortization table and an IRR-by-bisection function.

**Kata:** 10 tiny programs from a blank file, with AI autocomplete off: FizzBuzz, tip calculator, temperature converter, compound interest table, simple budget tracker. 15-minute timebox each.

**Explain it:** Explain to a finance colleague what a function is, using an Excel formula as the analogy. Then describe one way the analogy breaks.

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Write a function that returns the future value of principal, rate and years, and call it with three inputs.
- Write a loop that prints a 12-month amortization schedule.
- Explain the difference between = and ==, and between print and return.
- Create a folder, write a .py file and run it from the terminal without a GUI.

_8 recall cards in the app._

### Module 2: Data structures, exceptions and Git

**Goal:** Pick the right container for the job, handle errors deliberately and version every piece of work with Git.  
**Why it matters:** Client data is messy and code changes constantly. Dictionaries, error handling and Git are your daily tools.

**Core learning**

- [Harvard CS50P · Lectures 3–4 (Exceptions, Libraries)](https://cs50.harvard.edu/python/): Before each lecture, write down what you think happens when the code fails. Then compare.
- [Python tutorial · Chapter 5 (Data Structures)](https://docs.python.org/3/tutorial/): For each structure, write one finance example in your log.

**Go deeper (optional)**

- [MIT Missing Semester 2026 · Version Control and Git](https://missing.csail.mit.edu/2026/version-control/): This lecture explains Git's data model, which makes the commands make sense.
- [Pro Git · Chapters 1–3](https://git-scm.com/book/en/v2): Free book. Chapter 3 on branching is the essential one.
- [Learn Git Branching](https://learngitbranching.js.org/): Visual, interactive branching and rebasing drills.

**Practice**

- CS50P Problem Sets 3–4.
- Commit every exercise with a meaningful message. Create a branch, merge it, then create and resolve a merge conflict on purpose.
- Rebuild a word-frequency counter three ways: a dict, collections.Counter and pure loops. Compare which is clearest.

**Kata:** Start NeetCode 'Arrays & Hashing' with 4 easy problems (e.g. Contains Duplicate, Valid Anagram, Two Sum). 25-minute timebox. If you're stuck, read only the idea, close it and re-implement from memory the next day.

**Decomposition rep:** An ambulance service's average response time rose 15% this year. Decompose it out loud for 20 minutes, then write it up: who decides what, which decisions drive response time, what data exists (calls, dispatch logs, GPS, shift rosters), and the first thing you'd check.

**Explain it:** Explain why looking up a key in a dict is fast but searching a list is slow. Do it without the words 'hash table' first, then with them.

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Count word frequencies in a paragraph with a dict and print the top 3.
- Catch a ValueError when converting user input to a number, and ask again.
- From memory: initialise a repo, commit, create a branch, merge it and push to GitHub.
- For four scenarios, choose list, dict, set or tuple and justify each choice.

_9 recall cards in the app._

### Module 3: Functions, testing and files

**Goal:** Write functions that are easy to test, test them with pytest, and read and write real files.  
**Why it matters:** FDEs ship code that other people depend on. Tests prove it works and let you change it without fear.

**Core learning**

- [Harvard CS50P · Lectures 5–6 (Unit Tests, File I/O)](https://cs50.harvard.edu/python/): Write the test before watching the solution.
- [Berkeley CS61A text · Composing Programs, Chapter 1.6 (Higher-Order Functions)](https://www.composingprograms.com/): Berkeley's intro CS text. Do the examples by hand on paper first.

**Go deeper (optional)**

- [pytest · Getting started](https://docs.pytest.org/en/stable/getting-started.html): Learn assert, fixtures and pytest.raises.
- [pytest · How to use fixtures](https://docs.pytest.org/en/stable/how-to/fixtures.html): Fixtures and parametrisation, for cleaner test suites.

**Practice**

- CS50P Problem Sets 5–6.
- Red, green, refactor: for one function, write 4 failing tests first, then the code, then clean it up.
- Read a messy CSV, filter it and write a clean CSV, with tests for empty files and bad rows.

**Kata:** NeetCode Arrays & Hashing: 4 more (e.g. Group Anagrams, Top K Frequent Elements, Product of Array Except Self). Also re-solve one problem from last week cold. Re-solving old problems is spaced practice. Then 1 OA Gym coding drill (Jobs → OA Gym) with AI off and the timer on: Palantir's online assessment is timed coding with no AI help, so practise exactly that.

**Decomposition rep:** A regional hospital takes 6 hours on average to discharge a patient, and beds stay blocked. 20 minutes: map the steps from 'doctor signs off' to 'bed cleaned', who owns each step, where the time goes, the data you'd need, and a one-week pilot.

**Explain it:** Why do tests make you faster, not slower? Use an example from your problem sets.

**Project 1 opens:** Clean Ledger

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Write a function and 4 pytest tests, including an edge case and an expected exception.
- Read a CSV with csv.DictReader, filter the rows and write the result to a new CSV.
- Pass a function as an argument (e.g. sorted with key=lambda ...) and explain what happens.
- Explain scope: what happens when a function assigns to a variable with the same name as a global?

_8 recall cards in the app._

### Module 4: Objects, regex, CLIs and Project 1

**Goal:** Model records with classes, validate text with regular expressions, and ship your first real tool.  
**Why it matters:** Your first portfolio piece: a tool that turns messy exports into reliable numbers, which is the core of FDE work.

**Core learning**

- [Harvard CS50P · Lectures 7–9 (Regular Expressions, OOP, Et Cetera)](https://cs50.harvard.edu/python/): For OOP, predict what each method call prints before running it.
- [MIT 6.100L (OCW, Fall 2022) · The object-oriented programming lectures](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/): MIT's intro course. Do the finger exercises for those lectures.

**Go deeper (optional)**

- [Python · Regular Expression HOWTO](https://docs.python.org/3/howto/regex.html): The official regex guide.

**Practice**

- CS50P Problem Sets 7–8.
- Optional: send one solution to an Exercism Python mentor for free human code review (exercism.org/tracks/python).

**Kata:** NeetCode Two Pointers: 3 problems (Valid Palindrome, Two Sum II, 3Sum) plus 1 cold re-solve. Plus 1 OA Gym coding drill, AI off.

**Decomposition rep:** A city transport operator gets 4,000 free-text complaints a month and nobody reads them. 20 minutes: who should act on them, which categories matter, how you'd turn the text into a weekly decision (a script? a dashboard?), and how you'd know it worked.

**Explain it:** When should you use a class instead of a dict plus functions? Argue both sides.

**Project 1 due:** Clean Ledger (the module can't pass until it ships)

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Define a class with __init__, a method, a property and __str__, then create two instances.
- Write a regex that validates an ISO date (YYYY-MM-DD) and explain each part.
- Read a command-line argument with argparse and exit with a non-zero code on bad input.

_8 recall cards in the app._

### Module 5: SQL foundations

**Goal:** Query, join and aggregate relational data, and design a small normalised schema.  
**Why it matters:** SQL is the most-used skill for FDEs and deployment strategists alike, and Palantir's DS technical rounds reportedly test SQL-like reasoning.

**Core learning**

- [Harvard CS50 SQL · Weeks 0–2 (Querying, Relating, Designing)](https://cs50.harvard.edu/sql/): Harvard's databases course. After each lecture, re-type the queries from memory the next morning.
- [SQLBolt · Interactive lessons 1–12](https://sqlbolt.com/): Quick reps in the browser. Do them without hints.

**Go deeper (optional)**

- [SQLite · Language reference](https://www.sqlite.org/lang.html): Reference only.
- [SQLZoo](https://sqlzoo.net/): Extra graded SQL exercises.

**Practice**

- CS50 SQL Problem Sets 0–2.
- Model a fund, its portfolio companies and their monthly KPIs as 3 tables with keys. Draw the ER diagram by hand.
- Use the in-app Lab (SQL) to answer five questions about the factory dataset.

**Kata:** LeetCode SQL 50: the first 10 problems (Select, Basic Joins). Plus 2 cold NeetCode re-solves. Plus 1 OA Gym SQL drill.

**Decomposition rep:** A grocery chain throws away 8% of its fresh produce. 20 minutes: the decision that causes the waste (ordering), who makes it, the tables you'd ask for and their grain (sales by store, SKU and day; deliveries; write-offs), and the first query you'd run.

**Explain it:** Explain the order SQL logically evaluates a query, and use it to explain why you can't use a SELECT alias in WHERE.

**Project 2 opens:** Portfolio KPI Warehouse

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Write a query using WHERE, GROUP BY, HAVING and ORDER BY on a given table.
- Explain primary vs foreign keys and design a 3-table schema for funds, companies and KPIs.
- Predict COUNT(*) vs COUNT(col) when col contains NULLs.

_8 recall cards in the app._

### Module 6: Advanced SQL and Project 2

**Goal:** Use joins, CTEs, window functions and indexes correctly, and prove your totals reconcile.  
**Why it matters:** Investment-committee questions such as 'top performers by sector, LTM growth, covenant breaches' are window-function problems. Your finance background is an edge here.

**Core learning**

- [Harvard CS50 SQL · Weeks 3–5 (Writing, Viewing, Optimizing)](https://cs50.harvard.edu/sql/): Pay attention to indexes and EXPLAIN QUERY PLAN in week 5.
- [SQLite · Window functions](https://www.sqlite.org/windowfunctions.html): Work the examples, changing PARTITION BY each time.

**Go deeper (optional)**

- [CMU 15-445 (Fall 2025) · Lecture on Modern SQL](https://15445.courses.cs.cmu.edu/fall2025/): CMU's database course. Watch the Modern SQL lecture and skim its slides.
- [Use The Index, Luke](https://use-the-index-luke.com/): How indexes really work, by database.

**Practice**

- CS50 SQL Problem Sets 3–5.
- Write one query that double counts through a join on purpose, then fix it two ways.

**Kata:** LeetCode SQL 50: the next 12 problems (Aggregation, Sorting & Grouping, Subqueries). Then a learn-cold drill: 10 minutes with the PRQL docs, then rewrite 3 of today's queries in PRQL. (Palantir's learning round teaches an unfamiliar query language and watches how fast you pick it up.) Plus 2 OA Gym SQL drills.

**Decomposition rep:** A national vaccine programme has full fridges in some clinics and shortages in others. 20 minutes: users, decisions, data (stock, deliveries, appointments, population), the metric that defines 'the right place', and the report the logistics team would open every morning.

**Explain it:** Explain how a LEFT JOIN can silently inflate a SUM, and two ways to prevent it.

**Project 2 due:** Portfolio KPI Warehouse (the module can't pass until it ships)

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- With a CTE and a window function, return the top 3 companies by revenue growth per quarter, handling ties.
- Find customers with no orders two ways: LEFT JOIN ... IS NULL, and NOT EXISTS.
- Explain what an index is, when it helps and what it costs.
- Explain what a transaction is and what ACID stands for.

_9 recall cards in the app._


## Phase 2: Job-ready core (Modules 7–12)

_pandas, statistics, APIs, the LLM API and strategy. Apply by month 6: Palantir Vilnius, n8n and EU-remote deployment roles_

### Module 7: pandas and data wrangling

**Goal:** Clean, reshape, merge and aggregate tabular data in pandas, and reconcile it to the cent.  
**Why it matters:** Most of the time at a new customer goes into getting the data right. This week turns your Excel skill into code.

**Core learning**

- [Berkeley Data 100 · Course notes: Pandas I–III, Data Cleaning and EDA](https://ds100.org/course-notes/): Berkeley's data science course. Before each code cell, write down what you expect the output to be.
- [pandas · Comparison with spreadsheets](https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_spreadsheets.html): Map every Excel move you know (VLOOKUP, pivot, SUMIFS) to its pandas equivalent.

**Go deeper (optional)**

- [pandas · Getting started tutorials](https://pandas.pydata.org/docs/getting_started/): Reference.
- [Python for Data Analysis, 3rd ed. (Wes McKinney, open access)](https://wesmckinney.com/book/): By the creator of pandas.

**Practice**

- Rebuild one of your real Excel models (a KPI pack or simple LBO) in pandas, and reconcile every total to the original.
- Clean a deliberately messy dataset: dtypes, missing values, duplicates, inconsistent categories. Log each decision.
- Check the row count before and after every merge.

**Kata:** NeetCode Sliding Window: 3 problems, plus 2 cold re-solves. Plus 1 OA Gym coding drill and 1 SQL drill.

**Decomposition rep:** An airline's maintenance team says unplanned aircraft groundings cost too much. 20 minutes: what counts as a grounding, which decisions prevent one, the data (sensor readings, work orders, parts stock) and its quality problems, and what you'd build first.

**Explain it:** What is tidy data, and why do merges break when the grain is wrong?

**Project 3 opens:** Decision Memo

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Load a CSV, fix dtypes and handle missing values and duplicates, justifying each choice.
- Use groupby + agg + merge to build a monthly KPI table, verifying row counts before and after the merge.
- Explain loc vs iloc and boolean masks.

_8 recall cards in the app._

### Module 8: Statistics, visualisation and Project 3

**Goal:** Reason about uncertainty, base rates and causality, and make charts that drive a decision.  
**Why it matters:** Clients ask 'is this real?'. Base rates, confidence intervals and confounders keep you from shipping false insights.

**Core learning**

- [Brown University · Seeing Theory, Chapters 1–4](https://seeing-theory.brown.edu/): An interactive visual introduction to probability. Play with every widget.
- [Harvard Stat 110 · Lectures 1–6 (counting, conditional probability, Bayes)](https://stat110.hsites.harvard.edu/): Harvard's probability course. Do the strategic practice problems for these topics.

**Go deeper (optional)**

- [Berkeley Data 100 · Course notes: Visualisation and Sampling](https://ds100.org/course-notes/): Focus on choosing the right chart and on sampling bias.
- [Think Stats (Allen Downey)](https://allendowney.github.io/ThinkStats/): Statistics through Python code.

**Practice**

- Simulate the base-rate fraud example in Python and confirm the answer analytically.
- Bootstrap a 95% confidence interval for a mean and for a difference between two groups.
- Make 4 charts from a real dataset, each with a one-sentence 'so what' headline.

**Kata:** NeetCode Stack: 3 problems, plus 5 LeetCode SQL 50 problems. Plus 1 OA Gym coding drill and 1 SQL drill.

**Decomposition rep:** A border crossing introduced a new lane system and waits 'feel' shorter. 20 minutes: how you'd define the metric, the data you need, what else changed at the same time, how you'd tell a real effect from noise, and what you'd tell the minister.

**Explain it:** Explain base-rate neglect using fraud detection: a 99%-accurate test with a 0.1% fraud rate.

**Project 3 due:** Decision Memo (the module can't pass until it ships)

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Apply Bayes' rule to a 99%-accurate test with 0.1% prevalence and compute the posterior.
- Bootstrap a 95% confidence interval for a mean in Python.
- Pick the right chart for a trend, a distribution, a comparison and a relationship.
- Explain correlation vs causation using a business example with a confounder.

_8 recall cards in the app._

### Module 9: HTTP, APIs and integration; Project 4 opens

**Goal:** Consume and build HTTP APIs robustly: timeouts, retries, validation, secrets.  
**Why it matters:** FDEs connect customer systems to each other. Integration is the job, and it's where most projects break.

**Core learning**

- [MDN · An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview): Then trace one request in your browser's network tab.
- [Requests · Quickstart](https://requests.readthedocs.io/en/latest/user/quickstart/): Timeouts, status codes, JSON.
- [FastAPI · Tutorial (First Steps → Request Body → Handling Errors → SQL Databases)](https://fastapi.tiangolo.com/tutorial/): Type it, don't paste it.

**Go deeper (optional)**

- [FRED API (St. Louis Fed) · Documentation](https://fred.stlouisfed.org/docs/api/fred/): Free macro data for your project.
- [SEC EDGAR APIs · Documentation](https://www.sec.gov/search-filings/edgar-application-programming-interfaces): Free company filings and XBRL financials, no key needed. Set a descriptive User-Agent and respect the fair-access rate limits.
- [FastAPI · Advanced user guide](https://fastapi.tiangolo.com/advanced/): Dependencies, background tasks and testing.

**Practice**

- Call two public APIs, handling pagination, rate limits (429), retries with backoff and error responses.

**Kata:** NeetCode Trees: 2 problems. Heap: 2 problems. Plus 5 LeetCode SQL 50 problems. Then a learn-an-API drill, AI off: pick a public API you've never used (for example Open-Meteo), read its docs for 10 minutes, then write a paginated fetch-and-summarise script in 30 minutes. Then 1 OA Gym API drill: the same "learn something unfamiliar fast" skill, graded.

**Decomposition rep:** A utility's field technicians re-enter job notes into three systems. 20 minutes: map the systems and their owners, where an integration saves the most time, what could go wrong (offline sites, mismatched IDs), and how you'd roll it out to 200 technicians.

**Explain it:** What happens, step by step, when your Python script calls an HTTPS API? Cover DNS, the TCP/TLS connection, the request, the status code and the JSON body.

**Project 4 opens:** Integration Service

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Build a FastAPI endpoint with a typed request body, validation, and 404 and 422 error paths.
- Write an API client with a timeout and retry with backoff that treats 429 and 5xx differently from 4xx.
- Explain GET, POST, PUT and DELETE, the status-code classes, and idempotency.

_8 recall cards in the app._

### Module 10: The LLM API for analysts

**Goal:** Use an LLM API from Python like an analyst-engineer: structured output, validation, retries, cost estimates and a small eval.  
**Why it matters:** Almost every deployment role now touches LLM features. Being able to wire one in safely by month 6 is a differentiator for a junior hire.

**Core learning**

- [Anthropic · Courses (API fundamentals, prompt engineering)](https://github.com/anthropics/courses): Free notebooks. Swap in a current model name where older ones are used.
- [Claude Developer Platform docs · Messages API and structured outputs](https://platform.claude.com/docs): Read the Messages API, structured outputs and prompt engineering pages. Build as you read.

**Go deeper (optional)**

- [Hugging Face · LLM Course, Chapters 1–2](https://huggingface.co/learn/llm-course/chapter1/1): Transformers, tokenizers, pipelines.
- [Anthropic · Claude cookbooks](https://github.com/anthropics/anthropic-cookbook): Recipes for extraction, classification and tool use.

**Practice**

- Call an LLM API, force JSON output against a schema, validate it with Pydantic, and retry once when it fails.
- Extract 5 fields from 20 synthetic deal memos into a CSV, then hand-check 10 and report the accuracy.
- Work out the token cost of processing 10,000 documents of 3,000 tokens each at a given price per million tokens.

**Kata:** 5 LeetCode SQL 50 problems plus 2 cold Python re-solves. Plus 1 OA Gym API drill. Project 9 opens: build your first n8n workflow this module.

**Decomposition rep:** An insurer's claims team wants 'AI' to speed up claims handling. 20 minutes: the claim journey, which step an LLM could help with first, how you'd measure accuracy and time saved, what must stay human, and the risks (privacy, wrong payouts).

**Explain it:** Explain tokens, the context window, temperature and why LLMs hallucinate, to a portfolio-company CEO.

**Project 9 opens:** PE Workflow Pack (n8n)

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Call an LLM API, force JSON output, validate it and retry on schema failure.
- Estimate the cost of a batch job from token counts and prices.
- Measure extraction accuracy on a small hand-labelled set and name two failure modes.

_8 recall cards in the app._

### Module 11: Deployment strategy and decomposition

**Goal:** Run discovery, structure ambiguous problems, design pilots and drive adoption. Start your capstone with a real user.  
**Why it matters:** This is the deployment strategist's core job, and your finance and PE background is a genuine advantage here.

**Core learning**

- [The Mom Test (Rob Fitzpatrick) · How to run discovery conversations](https://www.momtestbook.com/): Short book. Its rules make customer interviews useful.
- [Exponent · Palantir Deployment Strategist interview guide](https://www.tryexponent.com/guides/palantir-deployment-strategist-interview): Rehearse the decomposition format.

**Go deeper (optional)**

- [Palantir · Students and early talent](https://www.palantir.com/careers/students-and-early-talent/): Check the current roles, dates and requirements.
- [Shape Up (Basecamp)](https://basecamp.com/shapeup): Scoping and appetite: how to cut a project down to something shippable.

**Practice**

- Three recorded decomposition reps of 20 minutes each, plus two written one-page deployment plans.
- Interview a real operator (e.g. a portfolio-company manager) about a workflow pain, following Mom Test rules. This starts your capstone.
- Learn an unfamiliar query language in 15 minutes (e.g. DuckDB's SQL extensions or PRQL), then solve 3 problems in it. DS technical rounds reportedly test exactly this.

**Kata:** Timed SQL: 5 medium problems in 60 minutes. Then a learn-cold drill: 10 minutes with the KQL (Kusto) tutorial, then 3 tasks. Then your first full OA Gym mock (90 minutes: 1 coding, 1 SQL and 1 API task, AI off). Aim for 70%+.

**Decomposition rep:** A PE firm wants to know which portfolio companies will miss covenant thresholds next quarter. Decompose it: users, decisions, data, MVP, metrics, risks, rollout.

**Explain it:** How would you measure whether a deployed tool actually changed decisions? Adoption is not the same as impact.

**Project 9 due:** PE Workflow Pack (n8n) (the module can't pass until it ships)

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Run a full decomposition in 20 minutes: users, decisions, data, MVP, metrics, risks, rollout.
- Write a pilot plan with a baseline, success metric, guardrail metric, duration and go/no-go criteria.
- Handle three skeptical stakeholder objections without notes.
- Score 70%+ on a full OA Gym mock with AI off.

_8 recall cards in the app._

### Module 12: Job-ready sprint: portfolio, CV and first applications

**Goal:** Turn the first six months into job applications: a sharp CV, a portfolio that proves it, and a first round of applications and mock interviews.  
**Why it matters:** You are hireable for analyst-engineer and junior deployment roles now. Applying early creates feedback loops that months 7–12 can fix.

**Core learning**

- [Tech Interview Handbook · Resume and behavioural sections](https://www.techinterviewhandbook.org/): Rewrite every CV bullet as action → result → number. Prepare 6 STAR stories.
- [Exponent · Palantir Deployment Strategist interview guide](https://www.tryexponent.com/guides/palantir-deployment-strategist-interview): Note the decomposition and behavioural formats. Rehearse out loud.

**Practice**

- Polish Projects 1–4: READMEs with a 2-minute summary, a demo GIF or screenshot, and a clear "how to run".
- Write a one-page CV and a LinkedIn headline aimed at Deployment Strategist and analyst-engineer roles. Get two people to critique it.
- Apply to 10 roles, ask 3 people for referrals, and do 2 mock interviews (1 decomposition, 1 SQL/Python).

**Kata:** Timed mixed set: 2 SQL mediums and 1 Python medium in 60 minutes. Then a second full OA Gym mock. Score 70%+ before you apply to Palantir Vilnius; below that, drill the weak type for a week and retake.

**Decomposition rep:** A logistics company says its dispatchers ignore the routing tool. Decompose it in 20 minutes: users, decisions, data, MVP, metrics, risks, rollout.

**Explain it:** Tell your career-change story in 90 seconds: why PE gives you an edge in deployment work, and what you can already build.

**Project 4 due:** Integration Service (the module can't pass until it ships)

**Checkpoint exam** (mixed review, 75%). Can-do objectives:

- Pass a mixed closed-book exam across Python, SQL, pandas and APIs.
- Have a CV, LinkedIn and 5 shipped projects (the n8n workflow pack included) that a stranger can understand in 2 minutes.
- Deliver a 20-minute decomposition and a 90-second story without notes.

_6 recall cards in the app._


## Phase 3: CS and engineering (Modules 13–18)

_Algorithms, craft, shipping, data engineering_

### Module 13: Algorithms I: complexity, hashing, sorting and searching

**Goal:** Analyse time and space complexity, and implement binary search and merge sort without bugs.  
**Why it matters:** This is where CS majors have the head start. FDE coding rounds test exactly these fundamentals under time pressure.

**Core learning**

- [MIT 6.006 Introduction to Algorithms (Spring 2020) · Lectures 1–4](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/): MIT's core algorithms course: algorithms and computation, data structures, sorting, hashing. Read the lecture notes, then try the recitation problems.
- [Tech Interview Handbook · Algorithm study cheatsheets](https://www.techinterviewhandbook.org/): A per-topic checklist of what interviewers expect.

**Go deeper (optional)**

- [NeetCode · Roadmap](https://neetcode.io/roadmap): Your problem list for the next 18 weeks. Watch an explanation only after a real attempt.
- [Jeff Erickson · Algorithms (free textbook, UIUC)](http://jeffe.cs.illinois.edu/teaching/algorithms/): Rigorous and readable.

**Practice**

- Write the Big-O of every function you wrote this month in a comment.
- Implement binary search and merge sort from scratch, with tests for empty, single-element and duplicate inputs.
- Solve 6 hash-map problems and explain the trade-off in each.

**Kata:** NeetCode Binary Search: 3 problems plus 2 cold re-solves. Start timing yourself: 30 minutes per medium.

**Decomposition rep:** A parcel depot sorts 50,000 parcels a night and keeps missing trucks. 20 minutes: find the bottleneck, which decisions are about ordering and matching, the data, what you'd prototype first (a rule or an optimiser), and how you'd prove it helped.

**Explain it:** Explain why a hash map turns an O(n²) 'two sum' into O(n), and what you give up in return.

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Implement binary search correctly on the first run, tested on empty, one-element and not-found cases.
- State the time and space complexity of 5 code snippets.
- Implement merge sort and explain why it's O(n log n).

_8 recall cards in the app._

### Module 14: Algorithms II: recursion, linked lists, trees and heaps

**Goal:** Think recursively, and manipulate linked lists, binary trees and heaps.  
**Why it matters:** Trees and recursion appear in a large share of coding interviews, and they train the decomposition habit itself.

**Core learning**

- [MIT 6.006 (Spring 2020) · Lectures 5–8 (linear sorting, binary trees I–II, binary heaps)](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/): Draw every tree operation by hand before coding it.
- [Berkeley CS61A text · Composing Programs, Chapter 1.7 (Recursive Functions)](https://www.composingprograms.com/): Trace each example on paper.

**Go deeper (optional)**

- [Princeton · Algorithms, Part I (Coursera)](https://www.coursera.org/learn/algorithms-part1): Sedgewick and Wayne, with Java assignments.

**Practice**

- Implement a linked list and a binary search tree (insert, search, in-order traversal) with tests.
- Solve 'top-k' three ways: sort, heapq and a quickselect sketch. Compare their complexities.

**Kata:** NeetCode Linked List: 3 problems. Trees: 3 problems. Plus 1 cold re-solve.

**Decomposition rep:** A defence logistics unit must keep spare parts stocked across 30 bases. 20 minutes: users and decisions, what 'stocked' means, the data including data two steps away (usage forecasts, supplier lead times), the MVP, and what happens when the data is wrong.

**Explain it:** Explain recursion using the 'trust the recursive call' leap of faith, then trace factorial(4) by hand.

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Reverse a linked list both iteratively and recursively.
- Write a BFS level-order traversal and a DFS in-order traversal of a binary tree.
- Explain the heap operations and their complexity, and use heapq for top-k.

_8 recall cards in the app._

### Module 15: Algorithms III: graphs and dynamic programming

**Goal:** Model problems as graphs, solve them with BFS, DFS and Dijkstra, use dynamic programming, and start decomposition practice.  
**Why it matters:** Supply chains, org charts and dependency graphs are real FDE work. Decomposition is the deployment strategist's signature interview.

**Core learning**

- [MIT 6.006 (Spring 2020) · Lectures 9–11 (BFS, DFS, weighted shortest paths) and the dynamic programming lectures](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/): For DP, write the recurrence before writing any code.
- [Tech Interview Handbook · Coding interview techniques](https://www.techinterviewhandbook.org/): How to communicate while coding.

**Go deeper (optional)**

- [Exponent · Palantir Deployment Strategist interview guide](https://www.tryexponent.com/guides/palantir-deployment-strategist-interview): Learn the decomposition format before your first rep.

**Practice**

- Model a real network as a graph (suppliers → plants → customers) and compute shortest paths and connected components.
- First timed mock coding interview: 45 minutes, 2 problems, with a peer watching. Record it.
- Decomposition rep #1 (see below). Record yourself, then watch it back.

**Kata:** NeetCode Graphs: 3 problems. 1-D Dynamic Programming: 3 problems.

**Decomposition rep:** A hospital network wants to reduce ER wait times. You have 20 minutes, out loud: users, their decisions, the data (including proxies 2–3 steps removed), the first useful product, and how you'd measure success.

**Explain it:** Explain dynamic programming as 'recursion plus memory' using climbing stairs, then convert it to bottom-up.

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Implement BFS on a grid and return the shortest path length.
- Solve coin change top-down with memoisation and bottom-up with a table.
- Detect a cycle in a directed graph (course schedule).

_8 recall cards in the app._

### Module 16: Software engineering craft and OS basics

**Goal:** Package, type, lint, log and debug like a professional, and understand processes, threads and concurrency.  
**Why it matters:** Clean, observable code is what lets a customer trust you with production. OS basics close a gap you have with CS graduates.

**Core learning**

- [MIT Missing Semester 2026 · Packaging and shipping code; Code quality](https://missing.csail.mit.edu/2026/): Apply each tool to Project 4 as you watch.
- [Python Packaging User Guide · Packaging projects tutorial](https://packaging.python.org/en/latest/tutorials/packaging-projects/): pyproject.toml from scratch.

**Go deeper (optional)**

- [OSTEP (University of Wisconsin) · Intro, Processes, Concurrency intro chapters](https://pages.cs.wisc.edu/~remzi/OSTEP/): Free OS textbook. Read for concepts, not for the C code.
- [Python · Logging HOWTO](https://docs.python.org/3/howto/logging.html): Replace print() with logging in your projects.
- [Google · Engineering practices (code review)](https://google.github.io/eng-practices/): How Google reviews code.

**Practice**

- Fix one real bug using a debugger breakpoint instead of print statements, and write it up as a short post-mortem.

**Kata:** NeetCode Backtracking: 2 problems, plus 3 cold re-solves from weeks 2–11 (interleaved). Then a debugging drill, AI off: in an unfamiliar open-source Python repo, break a test yourself (or take a 'good first issue' bug) and find the cause within 45 minutes. FDE loops include debugging 200–1,000 lines of code you've never seen.

**Decomposition rep:** A hospital's in-house rota tool crashes every Monday and nurses swap shifts on WhatsApp instead. 20 minutes: what's really failing (the tech or the adoption?), who you'd interview, what you'd fix in week one versus month three, and how you'd measure trust.

**Explain it:** Teach the scientific method of debugging: reproduce, hypothesise, test one variable, fix, then add a regression test.

**Project 5 opens:** Ship It

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Package a module with pyproject.toml and install it in a fresh virtual environment.
- Find a bug using a breakpoint and step through the code.
- Explain process vs thread, and why Python async helps I/O-bound but not CPU-bound work.

_8 recall cards in the app._

### Module 17: Containers, CI/CD and cloud, and Project 5

**Goal:** Containerise, test automatically on every push, deploy publicly and observe a running service.  
**Why it matters:** 'It works on my laptop' is worthless to a customer. Shipping and operating is what makes you forward-deployed.

**Core learning**

- [Docker · Get started](https://docs.docker.com/get-started/): Build an image for your Project 4 service as you go.
- [GitHub Actions · Documentation (building and testing Python)](https://docs.github.com/en/actions): Make a workflow that runs lint and tests.

**Go deeper (optional)**

- [Google SRE Book · Monitoring Distributed Systems (chapter 6)](https://sre.google/sre-book/monitoring-distributed-systems/): The four golden signals.
- [The Twelve-Factor App](https://12factor.net/): Config, logs, processes: deployable-app principles.

**Practice**

- Deploy it to a free or cheap host with HTTPS and a /health endpoint, and add structured logs.

**Kata:** NeetCode Tries: 1 problem. Intervals: 2 problems. Plus 2 cold re-solves.

**Decomposition rep:** A city's emergency call line wants to move its call-routing software to the cloud. 20 minutes: stakeholders, what must never go down, a staged migration plan, how you'd test it, and the rollback plan.

**Explain it:** Explain image vs container vs volume to a CFO in three sentences, and why containers prevent 'works on my machine'.

**Project 5 due:** Ship It (the module can't pass until it ships)

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Write a Dockerfile for a FastAPI app from memory, and explain how layer order affects caching.
- Write a CI workflow that installs dependencies, lints and runs the tests.
- Define two SLIs and one alert for your deployed service.

_8 recall cards in the app._

### Module 18: Data engineering and data modelling

**Goal:** Design analytical schemas, build idempotent pipelines and understand how databases store and index data.  
**Why it matters:** Palantir-style FDE work is mostly pipelines and an ontology over messy source systems.

**Core learning**

- [CMU 15-445 (Fall 2025) · Lectures on the relational model, storage and indexes (selected)](https://15445.courses.cs.cmu.edu/fall2025/): CMU's database course. Watch for intuition, skip the implementation projects.
- [Designing Data-Intensive Applications (2nd ed., 2026) · Chapters on data models and storage](https://dataintensive.net/): The standard book. Your library or O'Reilly access may have it.

**Go deeper (optional)**

- [dbt · Introduction](https://docs.getdbt.com/docs/introduction): SQL transformations as tested, versioned code.

**Practice**

- Design a star schema (facts and dimensions) for portfolio KPIs and state the fact grain.
- Write an idempotent ETL job (extract, validate, load) with incremental loads and a data-quality report.

**Kata:** 3 cold re-solves, plus NeetCode Greedy: 2 problems. Then a learn-cold drill: 10 minutes in the docs of a pandas or dplyr function you've never used, then 3 tasks.

**Decomposition rep:** A rail operator's train-delay data lives in five systems that disagree. 20 minutes: which decisions need one trusted number, the source of truth for each field, the pipeline and its grain, data-quality checks, and who owns the fixes.

**Explain it:** Explain OLTP vs OLAP, and why analytics warehouses store data by column.

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Design fact and dimension tables for a business process and state the grain.
- Make an ETL job idempotent (safe to re-run) and explain how.
- Explain how a B-tree index speeds up lookups.

_8 recall cards in the app._


## Phase 4: ML and applied AI (Modules 19–23)

_Models, LLM apps, evals, security, system design_

### Module 19: Machine learning I: supervised learning

**Goal:** Understand regression, classification, gradient descent and overfitting, and always beat a baseline.  
**Why it matters:** FDEs are often asked to build an AI model. The first job is to know whether a model is warranted at all.

**Core learning**

- [Stanford / DeepLearning.AI · Machine Learning Specialization, Course 1 (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction): The modern version of Ng's Stanford course. Audit it, or apply for financial aid.
- [Google · Machine Learning Crash Course (linear and logistic regression, classification)](https://developers.google.com/machine-learning/crash-course): Do the interactive exercises.

**Go deeper (optional)**

- [scikit-learn · Getting started](https://scikit-learn.org/stable/getting_started.html): fit, predict, pipelines.
- [Stanford CS229 · Lecture notes (optional, maths depth)](https://cs229.stanford.edu/): Only if you want the derivations.
- [An Introduction to Statistical Learning (free book)](https://www.statlearning.com/): The classic applied ML text, with Python labs.

**Practice**

- Implement linear regression with gradient descent in NumPy once, then do the same with scikit-learn and compare.
- On a classification dataset, compare logistic regression with a majority-class baseline using precision, recall and ROC-AUC.

**Kata:** 3 cold re-solves (interleaved topics), plus NeetCode 2-D Dynamic Programming: 1 problem.

**Decomposition rep:** A food-delivery company wants to predict which restaurants will leave the platform. 20 minutes: the action the prediction drives, the label definition, features and leakage risks, a baseline without ML, and the metric account managers care about.

**Explain it:** Explain overfitting vs underfitting with a diagram you draw. How do training and validation curves reveal each?

**Project 6 opens:** Decision Model

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Split data into train, validation and test sets, and explain why the test set is used only once.
- Fit logistic regression and report precision, recall and ROC-AUC against a baseline.
- Explain gradient descent and the learning rate, in words and in one equation.

_8 recall cards in the app._

### Module 20: Machine learning II: evaluation for real decisions, and Project 6

**Goal:** Avoid leakage, use time-based splits, compare tree ensembles and pick thresholds from business costs.  
**Why it matters:** Offline accuracy means nothing if it leaks or optimises the wrong cost. This is what separates a deployer from a Kaggler.

**Core learning**

- [Stanford / DeepLearning.AI · ML Specialization, Course 2 (advice for applying ML, decision trees, ensembles)](https://www.coursera.org/specializations/machine-learning-introduction): The 'advice for applying ML' week is the most important.
- [Google · Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml): Read rules 1–20 slowly. They're deployment wisdom.

**Go deeper (optional)**

- [scikit-learn · Model evaluation and Cross-validation](https://scikit-learn.org/stable/modules/model_evaluation.html): Includes TimeSeriesSplit and threshold tuning.
- [fast.ai · Practical Deep Learning for Coders](https://course.fast.ai/): Top-down deep learning, if you want to go further.

**Practice**

- On temporal data (credit default, churn or failures), use a time-based split, engineer features without leakage and tune gradient boosting.
- Choose a decision threshold from a cost matrix and capacity constraint, and show the expected cost curve.

**Kata:** 3 cold re-solves, plus 2 SQL window-function problems to keep SQL warm.

**Decomposition rep:** A payments company's fraud model flags 2% of transactions, but the ops team can review only 0.5%. 20 minutes: the cost of each error type, how you'd set the threshold, how you'd evaluate it, and how you'd explain the trade-off to the head of operations.

**Explain it:** Explain data leakage with two finance examples: look-ahead bias, and features derived from the target.

**Project 6 due:** Decision Model (the module can't pass until it ships)

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Do a time-based split, and explain why random splits leak on time series.
- Pick the threshold that minimises expected cost, given false-positive and false-negative costs.
- Explain how gradient boosting differs from a random forest.

_8 recall cards in the app._

### Module 21: LLM internals, retrieval (RAG) and tool use

**Goal:** Ground LLM answers in documents with citations, and let models call your own tools safely.  
**Why it matters:** 'Chat with our documents and systems' is the most common enterprise AI deployment. You'll be expected to build it well.

**Core learning**

- [Anthropic · Courses (real-world prompting, tool use)](https://github.com/anthropics/courses): Do the tool-use notebooks end to end.
- [Hugging Face · LLM Course (semantic search with embeddings)](https://huggingface.co/learn/llm-course/chapter1/1): Find the semantic search section in the Datasets chapter.

**Go deeper (optional)**

- [Anthropic · Building effective agents](https://www.anthropic.com/engineering/building-effective-agents): Workflows vs agents. Start simple.
- [Andrej Karpathy · Neural Networks: Zero to Hero (micrograd, then Let's build GPT)](https://karpathy.ai/zero-to-hero.html): Karpathy taught Stanford's CS231n. Type along. Don't copy the repo.
- [Hugging Face · LLM Course, Chapters 1–2](https://huggingface.co/learn/llm-course/chapter1/1): Transformers, tokenizers, pipelines.

**Practice**

- Build retrieval over a few 10-K filings: chunking, embeddings, vector search and cited answers.

**Kata:** 2 cold re-solves plus 1 new medium.

**Decomposition rep:** A manufacturer's engineers spend hours searching 10,000 PDF manuals. 20 minutes: the users and their questions, what a retrieval assistant must get right, how you'd build an eval set, the failure modes (outdated manuals, made-up torque values), and a pilot plan.

**Explain it:** RAG vs fine-tuning: when is each the right call? Consider freshness, citations, cost and changing behaviour.

**Project 7 opens:** Grounded Copilot

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Chunk documents with overlap and justify your chunk size with retrieval results.
- Return answers with citations, and say 'not found' when retrieval is weak.
- Implement one tool-call loop: the model requests a tool, your code runs it and returns the result.

_11 recall cards in the app._

### Module 22: Evals, guardrails, security and agents, and Project 7

**Goal:** Measure LLM application quality systematically and defend against prompt injection and data leakage. Then make it safe to roll out: least privilege, logging and a kill switch.  
**Why it matters:** A customer will only scale an AI tool that's measured and safe. Evals are how you earn that trust.

**Core learning**

- [Hamel Husain · Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/): A practical framework from a practitioner.
- [OWASP · Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/): Map each risk to your Project 7.

**Go deeper (optional)**

- [Anthropic · Courses (prompt evaluations)](https://github.com/anthropics/courses): Build an eval harness while you go through it.
- [Anthropic · Building effective agents (re-read the patterns section)](https://www.anthropic.com/engineering/building-effective-agents): Map Project 7 onto one of the patterns.
- [Full Stack Deep Learning · LLM Bootcamp (deployment, UX, LLMOps lectures)](https://fullstackdeeplearning.com/llm-bootcamp/): Founded by UC Berkeley PhD alumni. Some tooling is dated; the principles still hold.
- [Eugene Yan · Patterns for building LLM-based systems](https://eugeneyan.com/writing/llm-patterns/): Evals, RAG, guardrails and caching, with examples.

**Practice**

- Measure retrieval recall@k, answer correctness and refusal behaviour, and run the evals on every prompt change.
- Draw your architecture diagram and mark every trust boundary.

**Kata:** Mock interview plus 2 cold re-solves. Then a 45-minute debugging drill in an unfamiliar codebase, AI off.

**Decomposition rep:** A government agency wants an AI agent to draft replies to citizens' benefit questions. 20 minutes: the workflow, what the agent may and may not do, guardrails, the eval set and pass bar before launch, and who approves the outputs.

**Explain it:** Explain prompt injection to a security officer, along with three layered defences.

**Project 7 due:** Grounded Copilot (the module can't pass until it ships)

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Build an eval harness that runs on every change and reports pass rates.
- Demonstrate a prompt injection against your app, then show the mitigation working.
- Explain how you would roll out an AI assistant to 50 analysts safely: pilot, training, feedback, kill switch.

_12 recall cards in the app._

### Module 23: System design

**Goal:** Design scalable, reliable systems out loud, including ML systems, and ship your decision model.  
**Why it matters:** Junior FDE loops often include a light system-design round, and real deployments need these trade-offs.

**Core learning**

- [System Design Primer · How to approach a system design interview, plus the core topics](https://github.com/donnemartin/system-design-primer): Do the worked examples by hand before reading the answers.
- [Stanford CS329S · Machine Learning Systems Design (lecture notes)](https://stanford-cs329s.github.io/): Stanford's ML systems course. Read the deployment and monitoring notes.

**Go deeper (optional)**

- [Designing Data-Intensive Applications · Replication and partitioning overview](https://dataintensive.net/): Concepts only.

**Practice**

- Write up two system designs: a URL shortener, and a daily ML scoring pipeline for 10,000 assets.
- Mock coding interview #2: 45 minutes, timed, with a peer.
- Decomposition rep #2 (see below).

**Kata:** Mock interview plus 3 cold re-solves.

**Decomposition rep:** A logistics firm loses 3% of shipments to delays. What would you build first? 20 minutes, recorded.

**Explain it:** Explain caching, queues and replication with one real example each, and the failure mode each one introduces.

**Checkpoint exam** (10 rated items in the bank, 80%). Can-do objectives:

- Run a 35-minute system design out loud: requirements, API, data model, scale estimate, bottlenecks.
- Explain horizontal vs vertical scaling, and where state lives.
- Explain the CAP trade-off in practical terms.

_8 recall cards in the app._


## Phase 5: Capstone and interviews (Modules 24–26)

_A real deployment, then the interview loop_

### Module 24: Capstone build

**Goal:** Build a thin, end-to-end slice of a real deployment for a real user.  
**Why it matters:** One real deployment with measured impact beats ten tutorial projects. This is the centrepiece of your story.

**Core learning**

- [Made With ML · Design, develop, deploy, iterate](https://madewithml.com/): Use it as a checklist for production readiness.
- [Stanford CS329S · Deployment and monitoring notes](https://stanford-cs329s.github.io/): Re-read the deployment and monitoring material.

**Go deeper (optional)**

- [Full Stack Deep Learning · LLM Bootcamp](https://fullstackdeeplearning.com/llm-bootcamp/): Deployment, UX and LLMOps lectures.

**Practice**

- Capstone sprint 1: discovery notes, a scope document with non-goals, the data pipeline, and a first end-to-end slice deployed. Ugly is fine; it must be real.
- Put it in front of your user this week and collect their feedback.

**Kata:** Mock coding interview #4 plus 3 cold re-solves.

**Decomposition rep:** Pick the customer for your capstone. 20 minutes: their goal, the users, the decision your build improves, the metric tree, the data and its gaps, the MVP you're shipping and the rollout risks. This becomes the opening of your demo.

**Explain it:** Write a one-paragraph problem statement for your capstone, naming the actor, the decision, the metric and the deadline.

**Project 8 opens:** Capstone: Real Deployment

**Checkpoint exam** (mixed review, 75%). Can-do objectives:

- Your capstone has a real user who has seen it and given feedback.
- The end-to-end slice works, from raw data to a decision the user can act on.
- You can explain every component without notes.

_6 recall cards in the app._

### Module 25: Ship the capstone and run the interview loop

**Goal:** Ship the capstone with measured results, and rehearse the full interview loop.  
**Why it matters:** Your proof and your story have to come together: a live product, a memo, a demo and confident answers.

**Core learning**

- [Tech Interview Handbook · Behavioural interview section](https://www.techinterviewhandbook.org/): Prepare your STAR stories from it.
- [System Design Primer · Practice questions](https://github.com/donnemartin/system-design-primer): Do one per day, out loud.

**Go deeper (optional)**

- [Exponent · Palantir DS guide (revisit)](https://www.tryexponent.com/guides/palantir-deployment-strategist-interview): Final format check.

**Practice**

- A full mock loop: coding, decomposition, system design and behavioural. Ask engineers, FDEs or alumni, and record it.

**Kata:** Two timed medium problems a day, mixing patterns (interleaved).

**Decomposition rep:** Mock decomposition round: a hospital network says its emergency departments are overcrowded. 30 minutes, timed and recorded: clarify the goal, users, metric tree, data inventory (including data two or three steps away), priorities, MVP workflow, rollout and risks. Write the summary afterwards.

**Explain it:** Record a 5-minute demo, watch it back, and write down three things you'd change.

**Project 8 due:** Capstone: Real Deployment (the module can't pass until it ships)

**Checkpoint exam** (mixed review, 75%). Can-do objectives:

- The capstone is live, documented, tested and reviewed by someone else.
- Six STAR stories ready: conflict, failure, ownership, ambiguity, impact, learning fast.
- You can explain your capstone's architecture and trade-offs in 3 minutes.

_5 recall cards in the app._

### Module 26: Interview sprint and final review

**Goal:** Pass a closed-book final exam across all skills, polish the portfolio and run applications at volume.  
**Why it matters:** Readiness is demonstrated under time pressure and confirmed by external review, not by finishing a course.

**Core learning**

- [NeetCode · Roadmap (review by pattern)](https://neetcode.io/roadmap): Re-solve one problem from each pattern cold.

**Practice**

- Final exam, closed book and timed: 2 medium coding problems in 60 minutes, 1 SQL set, 1 decomposition, 1 system design and 1 ML/LLM evaluation question. Grade it against the rubric.
- Apply to roles every week and follow up. Ask each person who reviewed your work for a referral or an introduction.

**Kata:** A daily timed mixed set (interleaved patterns).

**Decomposition rep:** Final mock decomposition round: a national wildfire service wants to position crews and equipment before fire season. 30 minutes, timed and recorded, using the full structure. Write the summary and the one thing you'd do differently.

**Explain it:** Write a letter to yourself in week 1: what worked, what you'd change, and what you still need to learn on the job.

**Checkpoint exam** (mixed review, 75%). Can-do objectives:

- Score at least 80% on every component of the final exam.
- Portfolio: 9 projects (or 5 strong ones) public, with READMEs and demos.
- An external reviewer (an engineer or FDE) has reviewed your capstone and given you a mock interview.

_4 recall cards in the app._


## Projects

Every project ships as a public GitHub repo with an interview story, and the app verifies the repo automatically. The first projects are PE-flavoured, the later ones deliberately broader.

### Project 1: Clean Ledger
_Python · testing · Git · opens Module 3, due Module 4_

A fund's back office gets monthly transaction exports from five portfolio companies, each in a slightly different format. Build a command-line tool that validates, normalises and summarises them.

**Must-haves**

- [ ] Reads at least 2 CSV formats (different column names and date formats) through a config mapping
- [ ] Writes rejected rows to a separate errors file, with a reason for each row
- [ ] Handles duplicates and negative amounts (refunds) explicitly
- [ ] Outputs totals by company and month
- [ ] At least 10 pytest tests, including an empty file, malformed rows and duplicates
- [ ] README with usage, example input and output, and limitations
- [ ] Built up incrementally in Git (at least 15 meaningful commits)

**Stretch goals**

- Installable CLI via a pyproject.toml entry point
- Property-based tests with Hypothesis
- Process 1 million rows in under 10 seconds (profile it)

**Automated check:** 15+ commits, README 1200+ characters, 10+ tests, no committed secrets.  
**Interview story:** A time you turned messy inputs into reliable numbers: which failure modes you found and how tests caught them.

### Project 2: Portfolio KPI Warehouse
_SQL · data modelling · opens Module 5, due Module 6_

Design a database for a PE fund: funds, portfolio companies, sectors, monthly KPIs (revenue, EBITDA, cash, headcount) and covenants. Answer the questions an investment committee actually asks.

**Must-haves**

- [ ] Normalised schema with primary and foreign keys, constraints and an ER diagram
- [ ] Synthetic but realistic data for at least 20 companies × 36 months, generated by a Python script
- [ ] 10 analysis queries: LTM revenue, YoY growth (LAG), top 3 per sector per quarter (window function), covenant breaches, missing reports
- [ ] A reconciliation query proving totals aren't inflated by joins
- [ ] Indexes justified with EXPLAIN QUERY PLAN, before and after
- [ ] README stating the grain of every query's output

**Stretch goals**

- Views that feed an investment-committee dashboard
- Port to PostgreSQL and compare
- Data-quality checks written as SQL tests

**Automated check:** 10+ commits, README 1200+ characters, 3+ tests, no committed secrets.  
**Interview story:** How you'd give an investment committee numbers it can trust, and how you proved the totals reconcile.

### Project 3: Decision Memo
_pandas · statistics · communication · opens Module 7, due Module 8_

Pick a public dataset tied to a real decision (e.g. FRED macro series with SEC financials for a sector, city service-request data, or a public loan dataset). Deliver an analysis an executive would act on.

**Must-haves**

- [ ] One sentence up front stating the decision, its owner and the metric
- [ ] Data audit: grain, missing values, duplicates, biases, and what can't be concluded
- [ ] A baseline and at least one segment comparison, with uncertainty (bootstrap confidence intervals)
- [ ] 3–5 charts, each with a 'so what' headline
- [ ] Reproducible with one command, with a requirements file
- [ ] A one-page memo: recommendation, evidence, risks, next step

**Stretch goals**

- A simple interactive dashboard (e.g. Streamlit)
- Sensitivity analysis on the key assumptions

**Automated check:** 10+ commits, README 1500+ characters, dependency file, no committed secrets.  
**Interview story:** A recommendation you made from imperfect data, and how you communicated the uncertainty.

### Project 4: Integration Service
_APIs · FastAPI · data pipelines · opens Module 9, due Module 12_

Build a service that pulls data from a public API (FRED or SEC EDGAR, or any public API you care about), stores it incrementally and exposes a FastAPI endpoint that answers a decision question, e.g. 'latest leverage and 4-quarter trend for ticker X'.

**Must-haves**

- [ ] API client with timeouts, retries with backoff, rate-limit handling and logging
- [ ] Incremental, idempotent loads: re-running never duplicates data
- [ ] FastAPI endpoints with Pydantic validation, clear error responses and OpenAPI docs
- [ ] Unit tests with mocked HTTP, plus one integration test
- [ ] Secrets in environment variables: commit a .env.example, never real keys
- [ ] README with an architecture diagram, setup steps and example calls

**Stretch goals**

- A scheduled job (cron or a GitHub Actions schedule)
- A caching layer
- A simple front-end page

**Automated check:** 15+ commits, README 1500+ characters, 8+ tests, dependency file, .env.example, no committed secrets.  
**Interview story:** Integrating an unreliable external system: what broke and how you made it robust.

### Project 5: Ship It
_Docker · CI/CD · cloud · observability · opens Module 16, due Module 17_

Make Project 4 production-shaped: containerised, tested in CI, deployed publicly, observable and recoverable.

**Must-haves**

- [ ] A slim Dockerfile running as a non-root user, plus docker compose for the local database
- [ ] GitHub Actions running lint, type checks and tests on every push, with a badge in the README
- [ ] Deployed to a free or cheap host with HTTPS and a /health endpoint
- [ ] Structured logs, and one dashboard or saved query for errors and latency
- [ ] A runbook: deploy, roll back, rotate a secret, and what to do when the upstream API is down
- [ ] A post-mortem of one real bug you hit

**Stretch goals**

- Infrastructure as code (e.g. Terraform)
- Automatic deploy on tag (CD)
- A load test with a p95 latency report

**Automated check:** 15+ commits, README 1500+ characters, 8+ tests, CI workflow, Dockerfile, no committed secrets.  
**Interview story:** How you'd keep a customer's service running, and how you'd recover when it failed.

### Project 6: Decision Model
_ML · evaluation · deployment · opens Module 19, due Module 20_

Predict something that drives a costly decision (which loans default, which customers churn, which machines fail next week) and serve it so an operator can act on it. Pick a domain outside private equity this time (health, energy, retail, logistics, public services) to show range.

**Must-haves**

- [ ] Framed first as a decision with a cost matrix and a baseline (a rule or the majority class)
- [ ] A time-based split, with a documented leakage audit
- [ ] At least 2 models compared against the baseline, with the threshold chosen by expected cost
- [ ] A model card: data, metrics, limitations, fairness and risk considerations
- [ ] Batch or API scoring, served through your Project 5 stack
- [ ] A pilot design: users, success metric, guardrail metric, duration and go/no-go criteria

**Stretch goals**

- A calibration plot and drift monitoring
- SHAP explanations of the top features
- Experiment tracking (e.g. MLflow)

**Automated check:** 15+ commits, README 1500+ characters, 5+ tests, dependency file, no committed secrets.  
**Interview story:** A model you deliberately didn't over-trust: the baseline, the leakage you avoided, and how the threshold fitted the business.

### Project 7: Grounded Copilot
_LLMs · RAG · evals · security · opens Module 21, due Module 22_

An analyst copilot over real documents (e.g. 10-K filings or credit agreements) that answers with citations, extracts structured fields and knows when to say 'not found'. Use a corpus outside finance if you can (public health guidance, building codes, a product manual set) to show range.

**Must-haves**

- [ ] Ingestion, chunking, embeddings and retrieval, with citations
- [ ] Structured extraction into a validated schema (e.g. covenant terms, revenue by segment)
- [ ] An eval set of at least 50 questions, including adversarial, injection and 'not in the documents' cases, with reported metrics
- [ ] Guardrails: injection mitigations, PII redaction in logs, least-privilege tools
- [ ] Cost and latency per query measured, and a fallback when the model fails
- [ ] A short rollout plan for 20 analysts, including training and a feedback loop

**Stretch goals**

- Hybrid search with reranking
- A tool that queries your Project 2 database
- A human review queue for low-confidence answers

**Automated check:** 20+ commits, README 1500+ characters, 8+ tests, CI workflow, .env.example, no committed secrets.  
**Interview story:** How you measured and secured an AI system before putting it in front of users.

### Project 8: Capstone: Real Deployment
_Everything · opens Module 24, due Module 25_

Find a real user with a real workflow problem (a portfolio company, a family business, a student organisation, a former colleague) and deploy something that changes a decision or saves time. Then measure it.

**Must-haves**

- [ ] Discovery notes from at least 3 conversations with users (Mom Test style), plus a workflow map
- [ ] A scope document with non-goals, a success metric and the baseline
- [ ] A working, deployed product (data, then logic/model/LLM, then UI or API) with tests and CI
- [ ] Used by the real user for at least 2 weeks, with adoption and impact measured against the baseline
- [ ] A go/no-go memo and a 5-minute demo video
- [ ] An external technical review (by an engineer or FDE), with their feedback and your response documented

**Stretch goals**

- A rollout to a second user or site
- A cost model and the ROI case for scaling

**Automated check:** 30+ commits, README 2000+ characters, 10+ tests, CI workflow, no committed secrets.  
**Interview story:** Your headline interview story: from discovery to measured impact at a real user.

### Project 9: PE Workflow Pack (n8n)
_n8n · automation · AI nodes · APIs · opens Module 10, due Module 11_

Build three n8n workflows that automate real private-equity chores, export them as JSON to a public repo and publish one as an n8n community template. It is the application artifact for n8n's own Forward Deployed Engineer and Deployment Strategist roles (Lithuania is on their EMEA list), and it shows any FDE employer that you can ship a working automation for a business user in days, not months.

**Must-haves**

- [ ] Three workflows, each solving one PE task end to end. For example: (1) a portfolio company's monthly KPI pack arrives by email, an LLM node extracts the figures, they are validated and appended to a table, and a summary goes to Slack or Teams; (2) a weekly deal-pipeline digest from a CRM or sheet; (3) a news and filings monitor for portfolio companies with LLM triage
- [ ] Failure handling in every workflow: an Error Trigger workflow that alerts you, retries on HTTP nodes, and a dead-letter path for records that fail validation
- [ ] At least one Code node doing real transformation (JavaScript or Python), and one HTTP Request node calling an API that has no built-in n8n node
- [ ] LLM steps return structured JSON that is validated before it is used; record the cost per run and the accuracy on 10 hand-labelled samples
- [ ] Credentials live only in n8n's credential store: the exported workflow JSON holds credential references, never keys (check every export before committing), and a .env.example lists what is needed
- [ ] A README per workflow: the business problem, a screenshot of the canvas, setup steps, sample input and output, and the time it saves per week

**Stretch goals**

- Publish one workflow on the n8n community templates site and link it from the README
- Self-host n8n with Docker Compose and document the setup
- A 2-minute screen recording of one workflow running on sample data
- Use the AI Agent node with a tool, e.g. SQL over your Project 2 warehouse

**Automated check:** 8+ commits, README 1500+ characters, 3+ exported n8n workflows, .env.example, no committed secrets.  
**Interview story:** Automating a recurring analyst chore for non-technical users: what you automated, how you handled bad inputs, and the hours it saves each week.
