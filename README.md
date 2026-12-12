# FIELDCRAFT

A mobile-first training app (PWA) for going from finance/PE to a junior **Deployment Strategist** or **Forward Deployed Engineer** role. It's built for about 6 hours a week: three ~2-hour sessions plus ~10 minutes of daily recall on your phone. It takes 12 months and aims to make you job-ready by month 6.

- **Curriculum:** [CURRICULUM.md](CURRICULUM.md) covers 26 two-week modules with university resources, projects and checkpoints.
- **Role research:** [research/](research/) has junior DS and FDE postings, interview loops, how a PE background maps onto them, and prep bars (December 2026).
- **App:** open the GitHub Pages URL, then add it to your home screen.

## What's inside
- **HQ:** today's single next action, your daily line and streak, apply-readiness and your projected ready date. Miss a day and the app shows you exactly what it cost.
- **Path:** 26 mastery-gated modules in 5 phases, each run as 6 sessions:
  - a cold probe, then learning, practice, a kata and field ops;
  - a decomposition rep and an "explain it" write-up;
  - an auto-graded checkpoint exam (80% to pass; 75% in the mixed review modules), with an 8-hour cooldown after a fail.
- **Real ratings, not self-ratings:**
  - 296 auto-graded items (260 in the modules, 36 in the OA Gym): Python runs against hidden tests in the browser (Pyodide), SQL is compared with a reference query (sql.js), and numeric answers and output predictions are checked exactly.
  - Every skill has a Glicko-2 rating with an uncertainty band. Each item counts toward your rating at most once per 30 days.
  - The Arena serves rated practice matched to your level and weighted to your weak spots.
- **Review:** about 200 recall cards on an FSRS spaced-repetition schedule, plus the Arena.
- **Build:** 9 portfolio projects. A project counts as shipped only when its public GitHub repo passes the automatic checks for commits, tests, README length, CI and Docker where required. A module with a project due can't pass until that project ships. Project 9, the **PE Workflow Pack**, is three n8n workflows for private-equity chores (KPI-pack extraction, a deal-pipeline digest, a portfolio news monitor): the application artifact for n8n's own FDE and Deployment Strategist roles. It opens in Module 10 and is due in Module 11.
- **Jobs:**
  - **Live roles:** a daily scan of FDE, Deployment Strategist and adjacent roles open to someone in Lithuania (see below), with filters for Vilnius, remote, finance AI and junior-friendly roles, "new since last visit" badges, and one tap to track a role in the pipeline.
  - **OA Gym:** timed practice for online coding assessments like Palantir's FDSE one (reported as ~90 minutes: a coding problem, a SQL query and a REST API task, no AI). 36 auto-graded tasks, drills by type with feedback, and a full 90-minute mock with no verdicts until the end. Target: two mocks at 70%+ before applying. Modules 3–12 set weekly gym targets.
  - **Events & networking:** a personal assistant for meetups and conferences, off until you switch it on ("I'm ready to network"). A daily scan flags events in Vilnius and Kaunas, the best online ones and a few worth travelling for, and highlights any that mention your starred employers, applications or contacts. Each event gets a gameplan: goal, prep checklist, a 20-second intro built from your projects, questions, openers, what to do in the room (including what to do if your own firm is there) and the 24-hour follow-up with a LinkedIn note. Going events can be added to your calendar with reminders. Home reminds you before the event and, the day after, asks who you met: each person goes into Network with a follow-up date. With an API key, "Sharpen with Claude" tailors the plan to the event's speakers and topics.
  - **Role intel and readiness:** 17 researched roles, each with readiness against your ratings, plus target employers (Lithuania, EU, London).
  - **Pipeline and outreach:** an application pipeline with follow-ups, networking templates, and a CV and LinkedIn builder.
  - **Interview prep:** decomposition cases, a story bank, learning rounds and mock interviews.
- **Phone reminders:** notifications that know whether you've studied. They nag only on days the daily line is still open, get louder towards midnight and stop the moment you hit the line. Optional partner alerts and an app gate make skipping cost something (see below).
- **Ready to apply?:** one honest readiness score per track, the hard gates (from the research), the levers that bring your date forward, and an apply plan that starts with the roles you're closest to.

## Lecture videos
53 lectures play inside the app, listed under the resources they belong to in 13 modules. The sources are Harvard CS50P and CS50 SQL, MIT 6.006 and 6.100L, Harvard Stat 110, CMU 15-445, MIT Missing Semester 2026 and Karpathy's Zero to Hero.
- **Player:** docks at the bottom and keeps playing while you move around the app (notes, the Lab), and minimises to a corner.
- **Progress:** it remembers where you stopped and resumes there. A lecture counts as watched at 92% (or when you mark it), and the first time earns XP.
- **Sources:** every video ID comes from the official course playlist or channel and plays through YouTube's privacy-enhanced embed (`data/videos.js`, `video.js`).
- **Text resources:** docs, books and articles stay as links, because most of those sites don't allow being shown inside another app.

## Answer checking
Every typed answer gets a verdict without any setup:
- **Recall cards:** type your answer, then tap Check. You get Got it / Partly / Missed with a score, the key terms you hit and missed, and the reference answer with your hits marked. The matching grade is preselected (keys 1–4, Enter accepts) and you can override it. The session summary shows your answer score.
- **Written Arena answers:** the same key-term quick check against the model answer (unrated).
- **Decomposition reps:** a structure check for users, decision, today's process, data, MVP, metrics, and risks and rollout.

The offline check matches key terms, not meaning.

## Optional AI grading
Add your own Anthropic API key in Profile (from the Claude Console; a claude.ai subscription doesn't include API access).
- **What it adds:** Claude checks recall answers by meaning. It also grades written answers, explain-it write-ups and decomposition reps, and those grades move your rating. The key also unlocks the AI mock interviewer and drafting help.
- **Explain it properly:** recall cards, quiz answers and field-op briefings have a button that asks Claude for a from-scratch explanation, written for a PE analyst who's new to the topic. It has a worked example, why it matters on the job, the common mistake and a self-test, plus follow-up questions. Explanations are saved on this device (never in exports), so re-reading is free. On Haiku each costs well under a tenth of a cent; "Ask Opus instead" costs about 3¢.
- **Model:** Claude Haiku 5.5 by default. A card check costs roughly a hundredth of a cent. Switch to Opus 5.5 in Profile for stricter grading of written work; card checks stay on Haiku.
- **Privacy:** the key is stored only on this device, never in exported progress.
- **Billing:** requests go straight from your browser to the Anthropic API and are billed to your account.

## Live roles: the daily job watch
`.github/workflows/job-watch.yml` runs `tools/job-watch.mjs` every morning (05:17 UTC) and on demand (Actions → Job and event watch → Run workflow). It reads:
- the public job APIs (Greenhouse, Lever, Ashby, Workable) of the ~190 companies in `tools/job-sources.json`: FDE / AI-deployment employers, finance-AI companies and Lithuanian employers;
- Himalayas, Remotive, RemoteOK, We Work Remotely and Jobicy, plus the latest HN "Who is hiring" thread;
- cvbankas.lt and cvonline.lt.

It keeps a role when it is in Lithuania, remote with Lithuania or the EU / EMEA / worldwide allowed, or a finance-AI role in a European hub, and drops remote roles tied to the US or another single country. The result, `live-jobs.json`, is force-pushed as the only commit on the `jobs-data` branch, so `main` stays clean. The app fetches it from raw.githubusercontent.com and caches the last scan on the device. Hidden roles and the "seen" set stay in their own local storage key, outside progress exports.

To add a company, add its board to `tools/job-sources.json`. To run the scan locally: `node tools/job-watch.mjs [previous.json] [out.json]` (Node 20+, no dependencies; behind a proxy, set `NODE_USE_ENV_PROXY=1`). If no source returns data, it exits without publishing, so a bad day never wipes the list. A source that fails keeps its previous roles for up to 3 days. GitHub pauses scheduled workflows after 60 days without repository activity; the app warns when the scan is more than two days old.

## Events: the daily event watch
The same workflow also runs `tools/event-watch.mjs`, which reads:
- Meetup: a Vilnius search and the iCal feeds of local groups (AWS User Group Vilnius, PyData Vilnius, VilniusPy, PyLadies Lithuania, Danske Tech and others), plus the FDE Amsterdam group;
- Luma: the n8n community calendar and city feeds for Riga, Warsaw, Berlin, Amsterdam and London;
- dev.events (Baltic conferences), Fienta (Lithuanian business and tech events) and Startup Lithuania's event pages;
- a short list of big annual events (PyCon Lithuania, Investor Camp, Big Data Conference Europe, Build Stuff, Latitude59, Slush and more), shown with their usual month until dates are announced.

Each event is scored. Forward-deployed or deployment topics, applied AI and agents, n8n and automation, data and Python, founders and investors, and a Vilnius or Kaunas venue add points. Off-topic industries and spam subtract them. Online and far-away events need a higher score, and big conferences abroad only appear if they are about FDE work. The result, `live-events.json`, is published next to `live-jobs.json` on the `jobs-data` branch. If one of the two scans fails, the previous copy of its file is republished and the run is marked as failed.

Sources live in `tools/event-sources.json`. To run the scan locally: `node tools/event-watch.mjs [out.json]` (Node 20+, no dependencies). The feed cache stays in its own local storage key. Your statuses, gameplans and notes live in the progress data under `net`. Company matching happens on the device.

## Phone reminders and enforcement
Reminders go through [ntfy](https://ntfy.sh), a free, open-source push app for iPhone and Android. FIELDCRAFT has no server of its own: the device you study on schedules its own notifications on the public ntfy.sh server.

**Set-up (the HQ tab → the Phone reminders card):**
1. Install ntfy ([iPhone](https://apps.apple.com/us/app/ntfy/id1625396347), [Android](https://play.google.com/store/apps/details?id=io.heckel.ntfy) or [F-Droid](https://f-droid.org/en/packages/io.heckel.ntfy/)).
2. Subscribe to the private topic the app generates for you.
3. Send a test, then tap "I got it".

**How it decides:**
- Each time you open FIELDCRAFT, it schedules the next 3 days of reminders, each with a fixed ID. Three days is ntfy's limit.
- On a day the line is still open you get:
  - a morning nudge at your recall time;
  - a reminder 3 hours before last call;
  - last call;
  - on Strict (the default), urgent alerts at 23:00 and 23:35;
  - on Relentless, an urgent alert every 30 minutes until midnight;
  - on pact days, a heads-up 10 minutes before each session.
- When you hit the line, FIELDCRAFT cancels the rest of that day's reminders and clears the ones already shown.
- Going events get a reminder the evening before, one 2 hours before, and a "who did you meet?" prompt the next day.
- If you stop opening the app, the reminders already scheduled still fire. A final "you've gone quiet" message follows two days later. That's deliberate: skipping the app doesn't silence it.

**Making skipping cost something:**
- **Partner alerts:** someone you'd hate to disappoint subscribes to a second topic. A "missed yesterday" alert is scheduled for 00:15 every night, and only studying cancels it. If you studied but the cancel didn't get through, they get a correction the next time you open the app. They also hear if you go quiet for three days or switch alerts off, and they get your weekly grade.
- **The gate:** an iPhone Shortcuts automation, or MacroDroid on Android, opens your gate link whenever you open Instagram, TikTok or YouTube. If today's line isn't done, it sends you to do 10 cards. Skipping takes a 20-second wait and is counted. Shortcuts opens links in Safari, which can't see a Home Screen app's progress. So the gate link carries a private status topic: when you hit the line, the app posts "held" plus the date there, and the gate checks it.
- **Tone and calendar:** choose Brutal, Firm or Gentle wording. The `.ics` calendar file is an offline backup: its alarms fire whether or not you've studied.

**Limits and privacy:**
- Reminders follow the device and browser where you study. Open FIELDCRAFT at least every 3 days to keep them scheduled.
- On iPhone, keep using the Home Screen app: everything works from there. Tapping a notification would open Safari, which has separate storage, so those notifications carry no link. Open the app yourself.
- Messages contain only the reminder text: no name, email or progress.
- Topic names, and the gate link, work like passwords. They're kept in their own local storage key, outside progress exports. The status topic only ever says that a given day's line was held.
- ntfy.sh allows about 250 messages a day per device. A normal day uses fewer than 20.

## Files
- `index.html`: app shell, core state and original missions.
- `curriculum.js`: all curriculum data.
- `path.js`: path, sessions, review and projects.
- `rating.js`: rating engine, exams and Arena, the in-browser grader, AI helpers and GitHub verification.
- `items.js`: the item bank, generated from `items/`.
- `data/roles.js`: researched roles, generated from `research/`.
- `career.js`: the Jobs tab. `jobs-live.js`: Live roles. `oa.js`: the OA Gym. `events.js`: Events & networking.
- `interview.js`: interview prep.
- `drive.js`: accountability and apply-readiness. `remind.js`: phone reminders, partner alerts and the gate.
- `fx.js`: sound, motion, levels and streaks.
- `fonts/`, `sw.js` (offline cache), `manifest.webmanifest`, icons.

## Maintaining
- `items/oa.json` is the OA Gym bank: items with an `oa` field (`code`, `sql` or `api`) stay out of module exams and the Arena.
- `python3 tools/validate.py items/*.json` checks every item: each reference solution passes, each starter fails, and every SQL reference matches.
- `node tools/build-items.js` rebuilds `items.js`. `node tools/build-roles.js` rebuilds `data/roles.js`. `node tools/gen-curriculum.js` regenerates `CURRICULUM.md`.
- `tools/ITEMS.md` is the item-authoring guide. `tools/MODULES.md` is the contract for feature modules.

## Design and feel
- **Look:** a training instrument, not a dashboard. Graphite surfaces, with volt green used only for the primary action, progress and gains, red for losses and danger, and amber for caution and rewards.
- **Type:** Archivo for headings and figures, JetBrains Mono for labels, and Source Serif 4 for reading text. All are self-hosted in `fonts/` under the SIL Open Font License.
- **Exams and practice** run in a distraction-free mode, with instant feedback and the rating change shown against the junior bar.
- **Feel:**
  - Synthesised sound (WebAudio, no audio files), haptics on Android, a daily XP target and levels.
  - Streak shields: one is earned per 7-day streak, up to 2 banked.
  - Sound and haptics can be switched off in Profile (the avatar in the top bar). Animations respect the reduced-motion setting.
- **Accountability:**
  - Sign the pact (your reasons, in your own words).
  - Phone reminders that only nag on days you haven't studied, plus partner alerts and the app gate.
  - Download calendar reminders for your sessions and daily recall.
  - Choose a tone: Brutal, Firm or Gentle.
  - After a missed day you get a reckoning screen and a "Pay it back" session.
  - A weekly A–F report card can be sent to an accountability partner.

Progress is stored in your browser only. Use Profile → Export progress for backups and when switching devices. Do not commit progress exports or keys.
