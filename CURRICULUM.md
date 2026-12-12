# FIELDCRAFT: a 26-week path to junior FDE / Deployment Strategist

_Generated from `curriculum.js`, the same data the app uses. Edit that file, not this one._

**Assumes about 25 focused hours a week (about 650 hours total).** With fewer hours, keep the same order over a longer timeline. Weeks are mastery-gated: a week passes only when you score at least 80% on its closed-book checkpoint, and when its project has shipped, if one is due.

## Honest framing

Six months won't give you four years of CS breadth. This path aims at the job-relevant core (Python, SQL, algorithms to the junior interview bar, APIs, shipping software, ML/LLM engineering, deployment strategy) and makes you prove each part with shipped projects. Your advantages over CS graduates are domain knowledge, structured thinking and communication. External review (engineers, FDEs, mock interviewers) is what confirms readiness.

## Method

- **Retrieval practice.** Recalling an answer strengthens memory more than rereading it. Every day starts with recall cards: type or say the answer before you reveal it. Dunlosky et al. (2013) rated practice testing as a high-utility technique; rereading and highlighting rated low.
- **Spaced repetition.** Reviews are scheduled just before you'd forget, using an FSRS-style scheduler (as used in Anki) aiming for about 90% recall. Grade honestly: Again, Hard, Good or Easy.
- **Interleaving.** Daily reviews and cold kata re-solves mix topics instead of drilling one at a time. This trains you to recognise which tool a problem needs, which is the actual interview skill (Rohrer & Taylor).
- **Pretesting.** Each week opens by attempting the checkpoint cold and predicting your score. Failed attempts before instruction improve later learning, and comparing your prediction with your real score trains calibration.
- **Predict, run, modify (PRIMM).** Before running any example from a lecture, predict its output, then run it, investigate, modify it and finally build your own version. Worked examples come first, then you work more on your own.
- **Deliberate practice.** Timed katas just beyond your current level, with immediate feedback, focused on your weak patterns. When you're stuck: read only the idea, close it, and re-implement from memory the next day.
- **Explain it (Feynman).** Each week you write a plain-language explanation for a non-technical reader. Gaps in your explanation are gaps in your understanding (self-explanation research).
- **Mastery gates.** A week passes only when you score at least 80% on a closed-book checkpoint (and ship the project, if one is due). Moving on with gaps compounds them (Bloom's mastery learning).
- **Building.** Eight projects with rubrics turn knowledge into evidence. Every project needs a public repo, tests, a README and an interview story.
- **AI as a tutor, not a crutch.** Weeks 1–12: no AI code generation for katas or problem sets. Ask for hints and explanations only, after 15 minutes stuck. From week 13 use AI tools as you would on the job, but you must be able to explain and rewrite every line yourself.
- **Sleep and recovery.** Memory consolidates during sleep. Seven or more hours beats a late-night cram, and a rest day each week keeps 26 weeks sustainable.

## Daily session (share of your study time)

- **Recall cards** (~8%): Spaced, interleaved review. Do this first, before anything else.
- **Kata** (~14%): Timed deliberate practice: a new problem or a cold re-solve.
- **Learn** (~36%): Lectures and readings with PRIMM: pause, predict, then run.
- **Build** (~36%): Problem sets and projects. Most of the learning happens here.
- **Log and plan** (~6%): What clicked, what confused you, tomorrow's first task.

## Weekly loop

1. **Pretest:** attempt the checkpoint cold and predict your score.
2. **Learn:** university material, using predict, run, investigate, modify, make.
3. **Practice:** problem sets and building.
4. **Kata:** timed deliberate practice, plus cold re-solves of older problems.
5. **Field ops:** the in-app scenario missions.
6. **Decomposition rep** (some weeks): 20 minutes out loud, recorded.
7. **Explain it:** a plain-language write-up (Feynman technique).
8. **Checkpoint:** closed-book, 80% or higher to pass.
9. **Recall:** the week's cards join your spaced-repetition deck.


## Phase 1: Foundations (Weeks 1–6)

_Python, Git, SQL from zero_

### Week 1: Python from zero: values, functions, control flow

**Goal:** Write and run small Python programs from a terminal, and set up the tools you'll use for 26 weeks.  
**Why it matters:** Every FDE task starts in a terminal and an editor. Being fluent with the basics frees your attention for the client's problem.

**Learn**

- [Harvard CS50P · Lectures 0–2 (Functions, Conditionals, Loops)](https://cs50.harvard.edu/python/): Pause before every demo and predict the output out loud, then run it (PRIMM: predict, run, investigate, modify, make).
- [MIT Missing Semester 2026 · Course overview and the shell](https://missing.csail.mit.edu/2026/): Follow along in your own terminal. Don't just watch.
- [Python tutorial · Chapters 3–4](https://docs.python.org/3/tutorial/): Reference reading. Type every example rather than copying it.

**Practice**

- Install Python 3.12+, VS Code and Git. Create a GitHub repo called learning-log and commit a short note every study day.
- CS50P Problem Sets 0–2. Solve them yourself first. If you're stuck for 20 minutes, read the docs, not a solution.
- Finance warm-ups: a compound-interest function, a loan amortization table and an IRR-by-bisection function.

**Kata:** 10 tiny programs from a blank file, with AI autocomplete off: FizzBuzz, tip calculator, temperature converter, compound interest table, simple budget tracker. 15-minute timebox each.

**Explain it:** Explain to a finance colleague what a function is, using an Excel formula as the analogy. Then describe one way the analogy breaks.

**Checkpoint (closed-book, 80% or higher)**

- [ ] Write a function that returns the future value of principal, rate and years, and call it with three inputs.
- [ ] Write a loop that prints a 12-month amortization schedule.
- [ ] Explain the difference between = and ==, and between print and return.
- [ ] Create a folder, write a .py file and run it from the terminal without a GUI.

_8 recall cards in the app._

### Week 2: Data structures, exceptions and Git

**Goal:** Pick the right container for the job, handle errors deliberately and version every piece of work with Git.  
**Why it matters:** Client data is messy and code changes constantly. Dictionaries, error handling and Git are your daily tools.

**Learn**

- [Harvard CS50P · Lectures 3–4 (Exceptions, Libraries)](https://cs50.harvard.edu/python/): Before each lecture, write down what you think happens when the code fails. Then compare.
- [Python tutorial · Chapter 5 (Data Structures)](https://docs.python.org/3/tutorial/): For each structure, write one finance example in your log.
- [MIT Missing Semester · Version Control (Git)](https://missing.csail.mit.edu/2020/version-control/): This lecture explains Git's data model, which makes the commands make sense.
- [Pro Git · Chapters 1–3](https://git-scm.com/book/en/v2): Free book. Chapter 3 on branching is the essential one.

**Practice**

- CS50P Problem Sets 3–4.
- Commit every exercise with a meaningful message. Create a branch, merge it, then create and resolve a merge conflict on purpose.
- Rebuild a word-frequency counter three ways: a dict, collections.Counter and pure loops. Compare which is clearest.

**Kata:** Start NeetCode 'Arrays & Hashing' with 4 easy problems (e.g. Contains Duplicate, Valid Anagram, Two Sum). 25-minute timebox. If you're stuck, read only the idea, close it and re-implement from memory the next day.

**Explain it:** Explain why looking up a key in a dict is fast but searching a list is slow. Do it without the words 'hash table' first, then with them.

**Checkpoint (closed-book, 80% or higher)**

- [ ] Count word frequencies in a paragraph with a dict and print the top 3.
- [ ] Catch a ValueError when converting user input to a number, and ask again.
- [ ] From memory: initialise a repo, commit, create a branch, merge it and push to GitHub.
- [ ] For four scenarios, choose list, dict, set or tuple and justify each choice.

_9 recall cards in the app._

### Week 3: Abstraction, testing and files

**Goal:** Write functions that are easy to test, test them with pytest, and read and write real files.  
**Why it matters:** FDEs ship code that other people depend on. Tests prove it works and let you change it without fear.

**Learn**

- [Harvard CS50P · Lectures 5–6 (Unit Tests, File I/O)](https://cs50.harvard.edu/python/): Write the test before watching the solution.
- [Berkeley CS61A text · Composing Programs, Chapter 1.6 (Higher-Order Functions)](https://www.composingprograms.com/): Berkeley's intro CS text. Do the examples by hand on paper first.
- [pytest · Getting started](https://docs.pytest.org/en/stable/getting-started.html): Learn assert, fixtures and pytest.raises.

**Practice**

- CS50P Problem Sets 5–6.
- Red, green, refactor: for one function, write 4 failing tests first, then the code, then clean it up.
- Read a messy CSV, filter it and write a clean CSV, with tests for empty files and bad rows.

**Kata:** NeetCode Arrays & Hashing: 4 more (e.g. Group Anagrams, Top K Frequent Elements, Product of Array Except Self). Also re-solve one problem from last week cold. Re-solving old problems is spaced practice.

**Explain it:** Why do tests make you faster, not slower? Use an example from your problem sets.

**Project 1 opens:** Clean Ledger

**Checkpoint (closed-book, 80% or higher)**

- [ ] Write a function and 4 pytest tests, including an edge case and an expected exception.
- [ ] Read a CSV with csv.DictReader, filter the rows and write the result to a new CSV.
- [ ] Pass a function as an argument (e.g. sorted with key=lambda ...) and explain what happens.
- [ ] Explain scope: what happens when a function assigns to a variable with the same name as a global?

_8 recall cards in the app._

### Week 4: Objects, regex, CLIs and Project 1

**Goal:** Model records with classes, validate text with regular expressions, and ship your first real tool.  
**Why it matters:** Your first portfolio piece: a tool that turns messy exports into reliable numbers, which is the core of FDE work.

**Learn**

- [Harvard CS50P · Lectures 7–9 (Regular Expressions, OOP, Et Cetera)](https://cs50.harvard.edu/python/): For OOP, predict what each method call prints before running it.
- [MIT 6.100L (OCW, Fall 2022) · The object-oriented programming lectures](https://ocw.mit.edu/courses/6-100l-introduction-to-cs-and-programming-using-python-fall-2022/): MIT's intro course. Do the finger exercises for those lectures.

**Practice**

- CS50P Problem Sets 7–8.
- Build and ship Project 1, Clean Ledger, in the Build tab.
- Optional: send one solution to an Exercism Python mentor for free human code review (exercism.org/tracks/python).

**Kata:** NeetCode Two Pointers: 3 problems (Valid Palindrome, Two Sum II, 3Sum) plus 1 cold re-solve.

**Explain it:** When should you use a class instead of a dict plus functions? Argue both sides.

**Project 1 due:** Clean Ledger (the week can't pass until it ships)

**Checkpoint (closed-book, 80% or higher)**

- [ ] Define a class with __init__, a method, a property and __str__, then create two instances.
- [ ] Write a regex that validates an ISO date (YYYY-MM-DD) and explain each part.
- [ ] Read a command-line argument with argparse and exit with a non-zero code on bad input.

_8 recall cards in the app._

### Week 5: SQL foundations

**Goal:** Query, join and aggregate relational data, and design a small normalised schema.  
**Why it matters:** SQL is the most-used skill for FDEs and deployment strategists alike, and Palantir's DS technical rounds reportedly test SQL-like reasoning.

**Learn**

- [Harvard CS50 SQL · Weeks 0–2 (Querying, Relating, Designing)](https://cs50.harvard.edu/sql/): Harvard's databases course. After each lecture, re-type the queries from memory the next morning.
- [SQLBolt · Interactive lessons 1–12](https://sqlbolt.com/): Quick reps in the browser. Do them without hints.
- [SQLite · Language reference](https://www.sqlite.org/lang.html): Reference only.

**Practice**

- CS50 SQL Problem Sets 0–2.
- Model a fund, its portfolio companies and their monthly KPIs as 3 tables with keys. Draw the ER diagram by hand.
- Use the in-app Lab (SQL) to answer five questions about the factory dataset.

**Kata:** LeetCode SQL 50: the first 10 problems (Select, Basic Joins). Plus 2 cold NeetCode re-solves.

**Explain it:** Explain the order SQL logically evaluates a query, and use it to explain why you can't use a SELECT alias in WHERE.

**Project 2 opens:** Portfolio KPI Warehouse

**Checkpoint (closed-book, 80% or higher)**

- [ ] Write a query using WHERE, GROUP BY, HAVING and ORDER BY on a given table.
- [ ] Explain primary vs foreign keys and design a 3-table schema for funds, companies and KPIs.
- [ ] Predict COUNT(*) vs COUNT(col) when col contains NULLs.

_8 recall cards in the app._

### Week 6: Advanced SQL and Project 2

**Goal:** Use joins, CTEs, window functions and indexes correctly, and prove your totals reconcile.  
**Why it matters:** Investment-committee questions such as 'top performers by sector, LTM growth, covenant breaches' are window-function problems. Your finance background is an edge here.

**Learn**

- [Harvard CS50 SQL · Weeks 3–5 (Writing, Viewing, Optimizing)](https://cs50.harvard.edu/sql/): Pay attention to indexes and EXPLAIN QUERY PLAN in week 5.
- [SQLite · Window functions](https://www.sqlite.org/windowfunctions.html): Work the examples, changing PARTITION BY each time.
- [CMU 15-445 (Fall 2025) · Lecture on Modern SQL](https://15445.courses.cs.cmu.edu/fall2025/): CMU's database course. Watch the Modern SQL lecture and skim its slides.

**Practice**

- CS50 SQL Problem Sets 3–5.
- Build and ship Project 2, Portfolio KPI Warehouse.
- Write one query that double counts through a join on purpose, then fix it two ways.

**Kata:** LeetCode SQL 50: the next 12 problems (Aggregation, Sorting & Grouping, Subqueries).

**Explain it:** Explain how a LEFT JOIN can silently inflate a SUM, and two ways to prevent it.

**Project 2 due:** Portfolio KPI Warehouse (the week can't pass until it ships)

**Checkpoint (closed-book, 80% or higher)**

- [ ] With a CTE and a window function, return the top 3 companies by revenue growth per quarter, handling ties.
- [ ] Find customers with no orders two ways: LEFT JOIN ... IS NULL, and NOT EXISTS.
- [ ] Explain what an index is, when it helps and what it costs.
- [ ] Explain what a transaction is and what ACID stands for.

_9 recall cards in the app._


## Phase 2: Data and CS core (Weeks 7–12)

_pandas, statistics, algorithms, APIs_

### Week 7: pandas and data wrangling

**Goal:** Clean, reshape, merge and aggregate tabular data in pandas, and reconcile it to the cent.  
**Why it matters:** Most of the time at a new customer goes into getting the data right. This week turns your Excel skill into code.

**Learn**

- [Berkeley Data 100 · Course notes: Pandas I–III, Data Cleaning and EDA](https://ds100.org/course-notes/): Berkeley's data science course. Before each code cell, write down what you expect the output to be.
- [pandas · Comparison with spreadsheets](https://pandas.pydata.org/docs/getting_started/comparison/comparison_with_spreadsheets.html): Map every Excel move you know (VLOOKUP, pivot, SUMIFS) to its pandas equivalent.
- [pandas · Getting started tutorials](https://pandas.pydata.org/docs/getting_started/): Reference.

**Practice**

- Rebuild one of your real Excel models (a KPI pack or simple LBO) in pandas, and reconcile every total to the original.
- Clean a deliberately messy dataset: dtypes, missing values, duplicates, inconsistent categories. Log each decision.
- Check the row count before and after every merge.

**Kata:** NeetCode Sliding Window: 3 problems, plus 2 cold re-solves.

**Explain it:** What is tidy data, and why do merges break when the grain is wrong?

**Checkpoint (closed-book, 80% or higher)**

- [ ] Load a CSV, fix dtypes and handle missing values and duplicates, justifying each choice.
- [ ] Use groupby + agg + merge to build a monthly KPI table, verifying row counts before and after the merge.
- [ ] Explain loc vs iloc and boolean masks.

_8 recall cards in the app._

### Week 8: Probability, statistics and visualisation

**Goal:** Reason about uncertainty, base rates and causality, and make charts that drive a decision.  
**Why it matters:** Clients ask 'is this real?'. Base rates, confidence intervals and confounders keep you from shipping false insights.

**Learn**

- [Brown University · Seeing Theory, Chapters 1–4](https://seeing-theory.brown.edu/): An interactive visual introduction to probability. Play with every widget.
- [Harvard Stat 110 · Lectures 1–6 (counting, conditional probability, Bayes)](https://stat110.hsites.harvard.edu/): Harvard's probability course. Do the strategic practice problems for these topics.
- [Berkeley Data 100 · Course notes: Visualisation and Sampling](https://ds100.org/course-notes/): Focus on choosing the right chart and on sampling bias.

**Practice**

- Simulate the base-rate fraud example in Python and confirm the answer analytically.
- Bootstrap a 95% confidence interval for a mean and for a difference between two groups.
- Make 4 charts from a real dataset, each with a one-sentence 'so what' headline.

**Kata:** NeetCode Stack: 3 problems, plus 5 LeetCode SQL 50 problems.

**Explain it:** Explain base-rate neglect using fraud detection: a 99%-accurate test with a 0.1% fraud rate.

**Project 3 opens:** Decision Memo

**Checkpoint (closed-book, 80% or higher)**

- [ ] Apply Bayes' rule to a 99%-accurate test with 0.1% prevalence and compute the posterior.
- [ ] Bootstrap a 95% confidence interval for a mean in Python.
- [ ] Pick the right chart for a trend, a distribution, a comparison and a relationship.
- [ ] Explain correlation vs causation using a business example with a confounder.

_8 recall cards in the app._

### Week 9: Algorithms I: complexity, hashing, sorting, searching and Project 3

**Goal:** Analyse time and space complexity, and implement binary search and merge sort without bugs.  
**Why it matters:** This is where CS majors have the head start. FDE coding rounds test exactly these fundamentals under time pressure.

**Learn**

- [MIT 6.006 Introduction to Algorithms (Spring 2020) · Lectures 1–4](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/): MIT's core algorithms course: algorithms and computation, data structures, sorting, hashing. Read the lecture notes, then try the recitation problems.
- [Tech Interview Handbook · Algorithm study cheatsheets](https://www.techinterviewhandbook.org/): A per-topic checklist of what interviewers expect.
- [NeetCode · Roadmap](https://neetcode.io/roadmap): Your problem list for the next 18 weeks. Watch an explanation only after a real attempt.

**Practice**

- Write the Big-O of every function you wrote this month in a comment.
- Implement binary search and merge sort from scratch, with tests for empty, single-element and duplicate inputs.
- Build and ship Project 3, Decision Memo.

**Kata:** NeetCode Binary Search: 3 problems plus 2 cold re-solves. Start timing yourself: 30 minutes per medium.

**Explain it:** Explain why a hash map turns an O(n²) 'two sum' into O(n), and what you give up in return.

**Project 3 due:** Decision Memo (the week can't pass until it ships)

**Checkpoint (closed-book, 80% or higher)**

- [ ] Implement binary search correctly on the first run, tested on empty, one-element and not-found cases.
- [ ] State the time and space complexity of 5 code snippets.
- [ ] Implement merge sort and explain why it's O(n log n).

_8 recall cards in the app._

### Week 10: Algorithms II: recursion, linked lists, trees and heaps

**Goal:** Think recursively, and manipulate linked lists, binary trees and heaps.  
**Why it matters:** Trees and recursion appear in a large share of coding interviews, and they train the decomposition habit itself.

**Learn**

- [MIT 6.006 (Spring 2020) · Lectures 5–8 (linear sorting, binary trees I–II, binary heaps)](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/): Draw every tree operation by hand before coding it.
- [Berkeley CS61A text · Composing Programs, Chapter 1.7 (Recursive Functions)](https://www.composingprograms.com/): Trace each example on paper.

**Practice**

- Implement a linked list and a binary search tree (insert, search, in-order traversal) with tests.
- Solve 'top-k' three ways: sort, heapq and a quickselect sketch. Compare their complexities.

**Kata:** NeetCode Linked List: 3 problems. Trees: 3 problems. Plus 1 cold re-solve.

**Explain it:** Explain recursion using the 'trust the recursive call' leap of faith, then trace factorial(4) by hand.

**Checkpoint (closed-book, 80% or higher)**

- [ ] Reverse a linked list both iteratively and recursively.
- [ ] Write a BFS level-order traversal and a DFS in-order traversal of a binary tree.
- [ ] Explain the heap operations and their complexity, and use heapq for top-k.

_8 recall cards in the app._

### Week 11: Algorithms III: graphs and dynamic programming; decomposition begins

**Goal:** Model problems as graphs, solve them with BFS, DFS and Dijkstra, use dynamic programming, and start decomposition practice.  
**Why it matters:** Supply chains, org charts and dependency graphs are real FDE work. Decomposition is the deployment strategist's signature interview.

**Learn**

- [MIT 6.006 (Spring 2020) · Lectures 9–11 (BFS, DFS, weighted shortest paths) and the dynamic programming lectures](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/): For DP, write the recurrence before writing any code.
- [Tech Interview Handbook · Coding interview techniques](https://www.techinterviewhandbook.org/): How to communicate while coding.
- [Exponent · Palantir Deployment Strategist interview guide](https://www.tryexponent.com/guides/palantir-deployment-strategist-interview): Learn the decomposition format before your first rep.

**Practice**

- Model a real network as a graph (suppliers → plants → customers) and compute shortest paths and connected components.
- First timed mock coding interview: 45 minutes, 2 problems, with a peer watching. Record it.
- Decomposition rep #1 (see below). Record yourself, then watch it back.

**Kata:** NeetCode Graphs: 3 problems. 1-D Dynamic Programming: 3 problems.

**Decomposition rep:** A hospital network wants to reduce ER wait times. You have 20 minutes, out loud: users, their decisions, the data (including proxies 2–3 steps removed), the first useful product, and how you'd measure success.

**Explain it:** Explain dynamic programming as 'recursion plus memory' using climbing stairs, then convert it to bottom-up.

**Project 4 opens:** Integration Service

**Checkpoint (closed-book, 80% or higher)**

- [ ] Implement BFS on a grid and return the shortest path length.
- [ ] Solve coin change top-down with memoisation and bottom-up with a table.
- [ ] Detect a cycle in a directed graph (course schedule).

_8 recall cards in the app._

### Week 12: HTTP, APIs and integration, and Project 4

**Goal:** Consume and build HTTP APIs robustly: timeouts, retries, validation, secrets.  
**Why it matters:** FDEs connect customer systems to each other. Integration is the job, and it's where most projects break.

**Learn**

- [MDN · An overview of HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP/Overview): Then trace one request in your browser's network tab.
- [Requests · Quickstart](https://requests.readthedocs.io/en/latest/user/quickstart/): Timeouts, status codes, JSON.
- [FastAPI · Tutorial (First Steps → Request Body → Handling Errors → SQL Databases)](https://fastapi.tiangolo.com/tutorial/): Type it, don't paste it.
- [FRED API (St. Louis Fed) · Documentation](https://fred.stlouisfed.org/docs/api/fred/): Free macro data for your project.
- [SEC EDGAR APIs · Documentation](https://www.sec.gov/search-filings/edgar-application-programming-interfaces): Free company filings and XBRL financials, no key needed. Set a descriptive User-Agent and respect the fair-access rate limits.

**Practice**

- Call two public APIs, handling pagination, rate limits (429), retries with backoff and error responses.
- Build and ship Project 4, Integration Service.

**Kata:** NeetCode Trees: 2 problems. Heap: 2 problems. Plus 5 LeetCode SQL 50 problems.

**Explain it:** What happens, step by step, when your Python script calls an HTTPS API? Cover DNS, the TCP/TLS connection, the request, the status code and the JSON body.

**Project 4 due:** Integration Service (the week can't pass until it ships)

**Checkpoint (closed-book, 80% or higher)**

- [ ] Build a FastAPI endpoint with a typed request body, validation, and 404 and 422 error paths.
- [ ] Write an API client with a timeout and retry with backoff that treats 429 and 5xx differently from 4xx.
- [ ] Explain GET, POST, PUT and DELETE, the status-code classes, and idempotency.

_8 recall cards in the app._


## Phase 3: Engineering and ML (Weeks 13–18)

_Ship software, build models, design systems_

### Week 13: Software engineering craft and OS basics

**Goal:** Package, type, lint, log and debug like a professional, and understand processes, threads and concurrency.  
**Why it matters:** Clean, observable code is what lets a customer trust you with production. OS basics close a gap you have with CS graduates.

**Learn**

- [MIT Missing Semester 2026 · Packaging and shipping code; Code quality](https://missing.csail.mit.edu/2026/): Apply each tool to Project 4 as you watch.
- [Python Packaging User Guide · Packaging projects tutorial](https://packaging.python.org/en/latest/tutorials/packaging-projects/): pyproject.toml from scratch.
- [OSTEP (University of Wisconsin) · Intro, Processes, Concurrency intro chapters](https://pages.cs.wisc.edu/~remzi/OSTEP/): Free OS textbook. Read for concepts, not for the C code.
- [Python · Logging HOWTO](https://docs.python.org/3/howto/logging.html): Replace print() with logging in your projects.

**Practice**

- Refactor Project 4: type hints with mypy, ruff linting, logging, config from environment variables, pyproject.toml, and tests on the core logic.
- Fix one real bug using a debugger breakpoint instead of print statements, and write it up as a short post-mortem.

**Kata:** NeetCode Backtracking: 2 problems, plus 3 cold re-solves from weeks 2–11 (interleaved).

**Explain it:** Teach the scientific method of debugging: reproduce, hypothesise, test one variable, fix, then add a regression test.

**Project 5 opens:** Ship It

**Checkpoint (closed-book, 80% or higher)**

- [ ] Package a module with pyproject.toml and install it in a fresh virtual environment.
- [ ] Find a bug using a breakpoint and step through the code.
- [ ] Explain process vs thread, and why Python async helps I/O-bound but not CPU-bound work.

_8 recall cards in the app._

### Week 14: Containers, CI/CD and cloud, and Project 5

**Goal:** Containerise, test automatically on every push, deploy publicly and observe a running service.  
**Why it matters:** 'It works on my laptop' is worthless to a customer. Shipping and operating is what makes you forward-deployed.

**Learn**

- [Docker · Get started](https://docs.docker.com/get-started/): Build an image for your Project 4 service as you go.
- [GitHub Actions · Documentation (building and testing Python)](https://docs.github.com/en/actions): Make a workflow that runs lint and tests.
- [Google SRE Book · Monitoring Distributed Systems (chapter 6)](https://sre.google/sre-book/monitoring-distributed-systems/): The four golden signals.

**Practice**

- Containerise Project 4 (slim image, non-root user), add docker compose for the database, and add CI that runs lint, type checks and tests.
- Deploy it to a free or cheap host with HTTPS and a /health endpoint, and add structured logs.
- Build and ship Project 5, Ship It.

**Kata:** NeetCode Tries: 1 problem. Intervals: 2 problems. Plus 2 cold re-solves.

**Explain it:** Explain image vs container vs volume to a CFO in three sentences, and why containers prevent 'works on my machine'.

**Project 5 due:** Ship It (the week can't pass until it ships)

**Checkpoint (closed-book, 80% or higher)**

- [ ] Write a Dockerfile for a FastAPI app from memory, and explain how layer order affects caching.
- [ ] Write a CI workflow that installs dependencies, lints and runs the tests.
- [ ] Define two SLIs and one alert for your deployed service.

_8 recall cards in the app._

### Week 15: Machine learning I: supervised learning

**Goal:** Understand regression, classification, gradient descent and overfitting, and always beat a baseline.  
**Why it matters:** FDEs are often asked to build an AI model. The first job is to know whether a model is warranted at all.

**Learn**

- [Stanford / DeepLearning.AI · Machine Learning Specialization, Course 1 (Andrew Ng)](https://www.coursera.org/specializations/machine-learning-introduction): The modern version of Ng's Stanford course. Audit it, or apply for financial aid.
- [Google · Machine Learning Crash Course (linear and logistic regression, classification)](https://developers.google.com/machine-learning/crash-course): Do the interactive exercises.
- [scikit-learn · Getting started](https://scikit-learn.org/stable/getting_started.html): fit, predict, pipelines.
- [Stanford CS229 · Lecture notes (optional, maths depth)](https://cs229.stanford.edu/): Only if you want the derivations.

**Practice**

- Implement linear regression with gradient descent in NumPy once, then do the same with scikit-learn and compare.
- On a classification dataset, compare logistic regression with a majority-class baseline using precision, recall and ROC-AUC.

**Kata:** 3 cold re-solves (interleaved topics), plus NeetCode 2-D Dynamic Programming: 1 problem.

**Explain it:** Explain overfitting vs underfitting with a diagram you draw. How do training and validation curves reveal each?

**Checkpoint (closed-book, 80% or higher)**

- [ ] Split data into train, validation and test sets, and explain why the test set is used only once.
- [ ] Fit logistic regression and report precision, recall and ROC-AUC against a baseline.
- [ ] Explain gradient descent and the learning rate, in words and in one equation.

_8 recall cards in the app._

### Week 16: Machine learning II: evaluation for real decisions

**Goal:** Avoid leakage, use time-based splits, compare tree ensembles and pick thresholds from business costs.  
**Why it matters:** Offline accuracy means nothing if it leaks or optimises the wrong cost. This is what separates a deployer from a Kaggler.

**Learn**

- [Stanford / DeepLearning.AI · ML Specialization, Course 2 (advice for applying ML, decision trees, ensembles)](https://www.coursera.org/specializations/machine-learning-introduction): The 'advice for applying ML' week is the most important.
- [Google · Rules of Machine Learning](https://developers.google.com/machine-learning/guides/rules-of-ml): Read rules 1–20 slowly. They're deployment wisdom.
- [scikit-learn · Model evaluation and Cross-validation](https://scikit-learn.org/stable/modules/model_evaluation.html): Includes TimeSeriesSplit and threshold tuning.

**Practice**

- On temporal data (credit default, churn or failures), use a time-based split, engineer features without leakage and tune gradient boosting.
- Choose a decision threshold from a cost matrix and capacity constraint, and show the expected cost curve.

**Kata:** 3 cold re-solves, plus 2 SQL window-function problems to keep SQL warm.

**Explain it:** Explain data leakage with two finance examples: look-ahead bias, and features derived from the target.

**Project 6 opens:** Decision Model

**Checkpoint (closed-book, 80% or higher)**

- [ ] Do a time-based split, and explain why random splits leak on time series.
- [ ] Pick the threshold that minimises expected cost, given false-positive and false-negative costs.
- [ ] Explain how gradient boosting differs from a random forest.

_8 recall cards in the app._

### Week 17: Data engineering and data modelling

**Goal:** Design analytical schemas, build idempotent pipelines and understand how databases store and index data.  
**Why it matters:** Palantir-style FDE work is mostly pipelines and an ontology over messy source systems.

**Learn**

- [CMU 15-445 (Fall 2025) · Lectures on the relational model, storage and indexes (selected)](https://15445.courses.cs.cmu.edu/fall2025/): CMU's database course. Watch for intuition, skip the implementation projects.
- [Designing Data-Intensive Applications (2nd ed., 2026) · Chapters on data models and storage](https://dataintensive.net/): The standard book. Your library or O'Reilly access may have it.

**Practice**

- Design a star schema (facts and dimensions) for portfolio KPIs and state the fact grain.
- Write an idempotent ETL job (extract, validate, load) with incremental loads and a data-quality report.
- Model an ontology for your Project 2 domain: objects, properties, links and the actions users take on them.

**Kata:** 3 cold re-solves, plus NeetCode Greedy: 2 problems.

**Explain it:** Explain OLTP vs OLAP, and why analytics warehouses store data by column.

**Checkpoint (closed-book, 80% or higher)**

- [ ] Design fact and dimension tables for a business process and state the grain.
- [ ] Make an ETL job idempotent (safe to re-run) and explain how.
- [ ] Explain how a B-tree index speeds up lookups.

_8 recall cards in the app._

### Week 18: System design and Project 6

**Goal:** Design scalable, reliable systems out loud, including ML systems, and ship your decision model.  
**Why it matters:** Junior FDE loops often include a light system-design round, and real deployments need these trade-offs.

**Learn**

- [System Design Primer · How to approach a system design interview, plus the core topics](https://github.com/donnemartin/system-design-primer): Do the worked examples by hand before reading the answers.
- [Stanford CS329S · Machine Learning Systems Design (lecture notes)](https://stanford-cs329s.github.io/): Stanford's ML systems course. Read the deployment and monitoring notes.
- [Designing Data-Intensive Applications · Replication and partitioning overview](https://dataintensive.net/): Concepts only.

**Practice**

- Write up two system designs: a URL shortener, and a daily ML scoring pipeline for 10,000 assets.
- Mock coding interview #2: 45 minutes, timed, with a peer.
- Decomposition rep #2 (see below).
- Build and ship Project 6, Decision Model.

**Kata:** Mock interview plus 3 cold re-solves.

**Decomposition rep:** A logistics firm loses 3% of shipments to delays. What would you build first? 20 minutes, recorded.

**Explain it:** Explain caching, queues and replication with one real example each, and the failure mode each one introduces.

**Project 6 due:** Decision Model (the week can't pass until it ships)

**Checkpoint (closed-book, 80% or higher)**

- [ ] Run a 35-minute system design out loud: requirements, API, data model, scale estimate, bottlenecks.
- [ ] Explain horizontal vs vertical scaling, and where state lives.
- [ ] Explain the CAP trade-off in practical terms.

_8 recall cards in the app._


## Phase 4: Applied AI and deployment (Weeks 19–23)

_LLM apps, evals, security, strategy_

### Week 19: LLM foundations and the API

**Goal:** Understand how neural nets and transformers work at an intuitive level, and call LLM APIs reliably with structured output.  
**Why it matters:** Most FDE and DS roles in 2027 involve deploying LLM applications. Understanding the mechanism makes your judgement trustworthy.

**Learn**

- [Andrej Karpathy · Neural Networks: Zero to Hero (micrograd, then Let's build GPT)](https://karpathy.ai/zero-to-hero.html): Karpathy taught Stanford's CS231n. Type along. Don't copy the repo.
- [Hugging Face · LLM Course, Chapters 1–2](https://huggingface.co/learn/llm-course/chapter1/1): Transformers, tokenizers, pipelines.
- [Anthropic · Courses (API fundamentals, prompt engineering)](https://github.com/anthropics/courses): Free notebooks. Swap in a current model name where older ones are used.

**Practice**

- Build micrograd alongside the video, then extend it with one new operation and a test.
- Call an LLM API, force JSON output, validate it with Pydantic, and retry when it doesn't match the schema.
- Work out the token cost of processing 10,000 documents of 3,000 tokens each at a given price per million tokens.

**Kata:** 3 cold re-solves to keep pattern memory alive.

**Explain it:** Explain tokens, the context window, temperature and why LLMs hallucinate, to a portfolio-company CEO.

**Checkpoint (closed-book, 80% or higher)**

- [ ] Explain backpropagation on a tiny expression graph, by hand.
- [ ] Call an LLM API, force JSON output, validate it and retry on schema failure.
- [ ] Estimate the cost of processing 10,000 documents from token counts and prices.

_8 recall cards in the app._

### Week 20: Retrieval (RAG) and tool use

**Goal:** Ground LLM answers in documents with citations, and let models call your own tools safely.  
**Why it matters:** 'Chat with our documents and systems' is the most common enterprise AI deployment. You'll be expected to build it well.

**Learn**

- [Anthropic · Courses (real-world prompting, tool use)](https://github.com/anthropics/courses): Do the tool-use notebooks end to end.
- [Hugging Face · LLM Course (semantic search with embeddings)](https://huggingface.co/learn/llm-course/chapter1/1): Find the semantic search section in the Datasets chapter.
- [Anthropic · Building effective agents](https://www.anthropic.com/engineering/building-effective-agents): Workflows vs agents. Start simple.

**Practice**

- Build retrieval over a few 10-K filings: chunking, embeddings, vector search and cited answers.
- Add one tool, such as a read-only SQL query tool over your Project 2 database, with input validation.
- Start Project 7, Grounded Copilot.

**Kata:** 2 cold re-solves plus 1 new medium.

**Explain it:** RAG vs fine-tuning: when is each the right call? Consider freshness, citations, cost and changing behaviour.

**Project 7 opens:** Grounded Copilot

**Checkpoint (closed-book, 80% or higher)**

- [ ] Chunk documents with overlap and justify your chunk size with retrieval results.
- [ ] Return answers with citations, and say 'not found' when retrieval is weak.
- [ ] Implement one tool-call loop: the model requests a tool, your code runs it and returns the result.

_8 recall cards in the app._

### Week 21: Evals, guardrails and LLM security

**Goal:** Measure LLM application quality systematically and defend against prompt injection and data leakage.  
**Why it matters:** A customer will only scale an AI tool that's measured and safe. Evals are how you earn that trust.

**Learn**

- [Anthropic · Courses (prompt evaluations)](https://github.com/anthropics/courses): Build an eval harness while you go through it.
- [Hamel Husain · Your AI Product Needs Evals](https://hamel.dev/blog/posts/evals/): A practical framework from a practitioner.
- [OWASP · Top 10 for LLM Applications](https://genai.owasp.org/llm-top-10/): Map each risk to your Project 7.

**Practice**

- Write 50 or more labelled eval questions for Project 7, including adversarial, prompt-injection and 'not in the documents' cases.
- Measure retrieval recall@k, answer correctness and refusal behaviour, and run the evals on every prompt change.
- Mock coding interview #3.

**Kata:** Mock interview plus 2 cold re-solves.

**Explain it:** Explain prompt injection to a security officer, along with three layered defences.

**Checkpoint (closed-book, 80% or higher)**

- [ ] Build an eval harness that runs on every change and reports pass rates.
- [ ] Demonstrate a prompt injection against your app, then show the mitigation working.
- [ ] Explain LLM-as-judge and how you would validate the judge.

_8 recall cards in the app._

### Week 22: Agents, workflows, privacy and Project 7

**Goal:** Choose between workflows and agents, design for least privilege and human oversight, and ship the copilot.  
**Why it matters:** Rolling out AI to real analysts means trust boundaries, fallbacks and a kill switch, which is exactly what deployment interviews probe.

**Learn**

- [Anthropic · Building effective agents (re-read the patterns section)](https://www.anthropic.com/engineering/building-effective-agents): Map Project 7 onto one of the patterns.
- [Full Stack Deep Learning · LLM Bootcamp (deployment, UX, LLMOps lectures)](https://fullstackdeeplearning.com/llm-bootcamp/): Founded by UC Berkeley PhD alumni. Some tooling is dated; the principles still hold.
- [OWASP · Top 10 for LLM Applications (sensitive information disclosure, excessive agency)](https://genai.owasp.org/llm-top-10/): Check your design against these risks.

**Practice**

- Ship Project 7: authentication, rate limiting, redacted prompt and output logs, a cost dashboard, and a fallback when the model fails.
- Draw your architecture diagram and mark every trust boundary.

**Kata:** 3 cold re-solves (interleaved).

**Explain it:** Workflow vs agent: when is a fixed pipeline better than an autonomous agent?

**Project 7 due:** Grounded Copilot (the week can't pass until it ships)

**Checkpoint (closed-book, 80% or higher)**

- [ ] Draw the Project 7 architecture and identify every trust boundary.
- [ ] Explain how you would roll out an AI assistant to 50 analysts safely: pilot, training, feedback, kill switch.
- [ ] Define least privilege for your app's tools and data.

_8 recall cards in the app._

### Week 23: Deployment strategy and decomposition

**Goal:** Run discovery, structure ambiguous problems, design pilots and drive adoption. Start your capstone with a real user.  
**Why it matters:** This is the deployment strategist's core job, and your finance and PE background is a genuine advantage here.

**Learn**

- [The Mom Test (Rob Fitzpatrick) · How to run discovery conversations](https://www.momtestbook.com/): Short book. Its rules make customer interviews useful.
- [Exponent · Palantir Deployment Strategist interview guide](https://www.tryexponent.com/guides/palantir-deployment-strategist-interview): Rehearse the decomposition format.
- [Palantir · Students and early talent](https://www.palantir.com/careers/students-and-early-talent/): Check the current roles, dates and requirements.

**Practice**

- Three recorded decomposition reps of 20 minutes each, plus two written one-page deployment plans.
- Interview a real operator (e.g. a portfolio-company manager) about a workflow pain, following Mom Test rules. This starts your capstone.
- Learn an unfamiliar query language in 15 minutes (e.g. DuckDB's SQL extensions or PRQL), then solve 3 problems in it. DS technical rounds reportedly test exactly this.

**Kata:** Timed SQL: 5 medium problems in 60 minutes.

**Decomposition rep:** A PE firm wants to know which portfolio companies will miss covenant thresholds next quarter. Decompose it: users, decisions, data, MVP, metrics, risks, rollout.

**Explain it:** How would you measure whether a deployed tool actually changed decisions? Adoption is not the same as impact.

**Project 8 opens:** Capstone: Real Deployment

**Checkpoint (closed-book, 80% or higher)**

- [ ] Run a full decomposition in 20 minutes: users, decisions, data, MVP, metrics, risks, rollout.
- [ ] Write a pilot plan with a baseline, success metric, guardrail metric, duration and go/no-go criteria.
- [ ] Handle three skeptical stakeholder objections without notes.

_8 recall cards in the app._


## Phase 5: Capstone and interviews (Weeks 24–26)

_A real deployment, then the interview loop_

### Week 24: Capstone build

**Goal:** Build a thin, end-to-end slice of a real deployment for a real user.  
**Why it matters:** One real deployment with measured impact beats ten tutorial projects. This is the centrepiece of your story.

**Learn**

- [Made With ML · Design, develop, deploy, iterate](https://madewithml.com/): Use it as a checklist for production readiness.
- [Stanford CS329S · Deployment and monitoring notes](https://stanford-cs329s.github.io/): Re-read the deployment and monitoring material.
- **Your own Review stats**: Re-study your 3 weakest topics, using the flagged cards in Review.

**Practice**

- Capstone sprint 1: discovery notes, a scope document with non-goals, the data pipeline, and a first end-to-end slice deployed. Ugly is fine; it must be real.
- Put it in front of your user this week and collect their feedback.

**Kata:** Mock coding interview #4 plus 3 cold re-solves.

**Explain it:** Write a one-paragraph problem statement for your capstone, naming the actor, the decision, the metric and the deadline.

**Checkpoint (closed-book, 80% or higher)**

- [ ] Your capstone has a real user who has seen it and given feedback.
- [ ] The end-to-end slice works, from raw data to a decision the user can act on.
- [ ] You can explain every component without notes.

_6 recall cards in the app._

### Week 25: Ship the capstone and practise the full interview loop

**Goal:** Ship the capstone with measured results, and rehearse the full interview loop.  
**Why it matters:** Your proof and your story have to come together: a live product, a memo, a demo and confident answers.

**Learn**

- [Tech Interview Handbook · Behavioural interview section](https://www.techinterviewhandbook.org/): Prepare your STAR stories from it.
- [System Design Primer · Practice questions](https://github.com/donnemartin/system-design-primer): Do one per day, out loud.
- [Exponent · Palantir DS guide (revisit)](https://www.tryexponent.com/guides/palantir-deployment-strategist-interview): Final format check.

**Practice**

- Ship the capstone (Project 8): tests, CI, deployment, monitoring, a demo video and a go/no-go memo.
- A full mock loop: coding, decomposition, system design and behavioural. Ask engineers, FDEs or alumni, and record it.

**Kata:** Two timed medium problems a day, mixing patterns (interleaved).

**Explain it:** Record a 5-minute demo, watch it back, and write down three things you'd change.

**Project 8 due:** Capstone: Real Deployment (the week can't pass until it ships)

**Checkpoint (closed-book, 80% or higher)**

- [ ] The capstone is live, documented, tested and reviewed by someone else.
- [ ] Six STAR stories ready: conflict, failure, ownership, ambiguity, impact, learning fast.
- [ ] You can explain your capstone's architecture and trade-offs in 3 minutes.

_5 recall cards in the app._

### Week 26: Interview sprint and final review

**Goal:** Pass a closed-book final exam across all skills, polish the portfolio and run applications at volume.  
**Why it matters:** Readiness is demonstrated under time pressure and confirmed by external review, not by finishing a course.

**Learn**

- **Your review data**: Redo every checkpoint item you rated below 2, and every card marked 'flagged' in Review.
- [NeetCode · Roadmap (review by pattern)](https://neetcode.io/roadmap): Re-solve one problem from each pattern cold.

**Practice**

- Final exam, closed book and timed: 2 medium coding problems in 60 minutes, 1 SQL set, 1 decomposition, 1 system design and 1 ML/LLM evaluation question. Grade it against the rubric.
- Apply to roles every week and follow up. Ask each person who reviewed your work for a referral or an introduction.

**Kata:** A daily timed mixed set (interleaved patterns).

**Explain it:** Write a letter to yourself in week 1: what worked, what you'd change, and what you still need to learn on the job.

**Checkpoint (closed-book, 80% or higher)**

- [ ] Score at least 80% on every component of the final exam.
- [ ] Portfolio: 8 projects (or 5 strong ones) public, with READMEs and demos.
- [ ] An external reviewer (an engineer or FDE) has reviewed your capstone and given you a mock interview.

_4 recall cards in the app._


## Projects

Every project needs a public repo, tests, a README and an interview story. Self-review rubric: **Correctness and tests** (Works on new inputs; edge cases are tested; nothing is copied blindly.); **Engineering quality** (Clear structure, README, reproducible setup, no secrets committed.); **Decision impact** (Clear framing: owner, decision, metric, baseline and limitations.); **Communication** (A memo, demo or README that a busy stakeholder understands in 2 minutes.). Each is scored Not yet, Meets or Strong, and every dimension must reach Meets.

### Project 1: Clean Ledger
_Python · testing · Git · opens Week 3, due Week 4_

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

**Interview story:** A time you turned messy inputs into reliable numbers: which failure modes you found and how tests caught them.

### Project 2: Portfolio KPI Warehouse
_SQL · data modelling · opens Week 5, due Week 6_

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

**Interview story:** How you'd give an investment committee numbers it can trust, and how you proved the totals reconcile.

### Project 3: Decision Memo
_pandas · statistics · communication · opens Week 8, due Week 9_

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

**Interview story:** A recommendation you made from imperfect data, and how you communicated the uncertainty.

### Project 4: Integration Service
_APIs · FastAPI · data pipelines · opens Week 11, due Week 12_

Build a service that pulls data from a public API (FRED or SEC EDGAR), stores it incrementally and exposes a FastAPI endpoint that answers a decision question, e.g. 'latest leverage and 4-quarter trend for ticker X'.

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

**Interview story:** Integrating an unreliable external system: what broke and how you made it robust.

### Project 5: Ship It
_Docker · CI/CD · cloud · observability · opens Week 13, due Week 14_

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

**Interview story:** How you'd keep a customer's service running, and how you'd recover when it failed.

### Project 6: Decision Model
_ML · evaluation · deployment · opens Week 16, due Week 18_

Predict something that drives a costly decision (which loans default, which customers churn, which machines fail next week) and serve it so an operator can act on it.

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

**Interview story:** A model you deliberately didn't over-trust: the baseline, the leakage you avoided, and how the threshold fitted the business.

### Project 7: Grounded Copilot
_LLMs · RAG · evals · security · opens Week 20, due Week 22_

An analyst copilot over real documents (e.g. 10-K filings or credit agreements) that answers with citations, extracts structured fields and knows when to say 'not found'.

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

**Interview story:** How you measured and secured an AI system before putting it in front of users.

### Project 8: Capstone: Real Deployment
_Everything · opens Week 23, due Week 25_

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

**Interview story:** Your headline interview story: from discovery to measured impact at a real user.
