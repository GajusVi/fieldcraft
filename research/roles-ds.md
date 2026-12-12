# Junior Deployment Strategist and analogous roles: research report

_Prepared 2026-12-12 to steer FIELDCRAFT's DS track. Companion data: [`roles-ds.json`](roles-ds.json), with 9 role objects and per-role skill weights._

> **Method and limits, up front.** All evidence comes from web-search result summaries made in December 2026. Direct page fetches were blocked in this session (jobs.lever.co and tryexponent.com did not resolve), so posting text, Glassdoor reviews and prep guides were read as search excerpts, not full pages. Aggregator posting dates are often wrong. Anything marked **(unverified)** or **(old)** should be re-checked before acting on it. See the last section for details.

---

## 1. TL;DR

- **The title is now an industry category, not just a Palantir term.** Companies using "Deployment Strategist" or close variants in late 2026 include Palantir (DS, internally "Echo"), Mistral AI ("AI Deployment Strategist", with an Associate level), Databricks, Scale AI ("AI Deployment Strategist"), ElevenLabs, Northslope, and Superlinear. Variants include Sierra ("Strategist, Agent Development"), Helsing ("Forward Strategist"), Hebbia ("AI Strategist" / "Forward Deployed Investor") and Rogo ("Forward Deployed Investor/Banker"). **Anthropic and OpenAI do not use the DS title.** Their business-facing equivalents are the Technical Deployment Lead and the Applied AI Architect / Solutions roles, and they hire experienced people.
- **Palantir is still the main entry point for new grads.** Its London and UK Government DS postings are tagged entry level, New Grad DS postings exist, and **a Vilnius DS posting exists** (on-site, Lithuanian clearance or eligibility, 70–90% travel, Built In estimate €2.4–5.6K/month). Most other analogous roles want 2–5+ years of experience.
- **The interview filter is the decomposition round (DCOMP), followed by a SQL-like "learning" or technical round.** Candidates call DCOMP the "absolute filter". The technical round often teaches an invented SQL-like language and watches how fast you pick it up.
- **AI-native analogs move the bar toward hands-on LLM building.** Mistral wants Python PoCs and an LLM deep dive. Sierra has a live agent-building round. ElevenLabs wants Python and API skills plus agent frameworks.
- **The finance-AI companies (Hebbia, Rogo) want front-office PE/IB experience as the core credential.** They are the closest domain fit, but they ask for 1–5 or 3+ years.

**Recommended FIELDCRAFT DS weights** (anchored on Palantir and blended about 70/30 with the analog market; see §8):
`strat 0.33 · sql 0.17 · data 0.15 · ai 0.11 · py 0.09 · eng 0.07 · algo 0.04 · ml 0.04`
(The current `rating.js` uses strat .20, sql .20, py .15, data .15, ai .10, eng .10, ml .05, algo .05. The main change is more strat and less py/eng.)

---

## 2. Market overview

### 2.1 What the role is
Paraform describes the split this way: the DS owns the "why" and "what" and the FDE owns the "how". The DS works like a product manager for the customer's problem: discovery, stakeholder management, adoption roadmap and value measurement. The FDE writes production code inside the customer's environment. Palantir calls the two roles **Echo** (DS) and **Delta** (FDE), and its job ads carry the "Echo" label ([Paraform, May 2026](https://www.paraform.com/blog/forward-deployed-engineer-vs-deployment-strategist)). Paraform says the technical bar for a DS is "semi-technical fluency", such as knowing what an API is and how LLMs work at a high level. It lists typical feeder backgrounds as management consulting (MBB preferred), technical implementation, chief of staff and technical PM ([Paraform guide](https://www.paraform.com/blog/what-is-deployment-strategist)).

**Day to day at Palantir**, according to its postings, a DS goes onsite with customer analysts to find their biggest pain points and identifies the relevant datasets, then works with FDEs to build them into pipelines. They build bespoke workflows for new user groups, lead training, present results from analyst to C-suite level, build demos, and feed field learnings back to product. Travel is 25–75% ([Lever, London](https://jobs.lever.co/palantir/79c3f906-622b-4261-8fc6-8af0028caa27); [Lever, UK Gov](https://jobs.lever.co/palantir/2f3a0a57-8f77-44d2-99c3-18aef115374f)). A critical anonymous Blind commenter described the job as "basically a consulting role without a lot of the open-ended problem solving of MBB (but still with the tough hours)". Another commenter said it is more about enabling clients (joining core data, training analysts on Foundry) than solving their business problems **(anecdotal, unverified)** ([Blind threads](https://www.teamblind.com/post/palantir-deployment-strategist-afon4z57)).

### 2.2 Demand
Forward-deployed postings grew about 800% between January and September 2025, per Indeed/FT data reported by eWeek. OpenAI, Anthropic and Cohere are expanding their FDE and applied-AI teams ([eWeek](https://www.eweek.com/news/openai-anthropic-cohere-ai-hiring/)). The DS title has followed. Mistral posts AI DS roles in at least eight EU cities, ElevenLabs in about ten countries, and Databricks describes its FDE team as "a new, strategic initiative sponsored from the CEO and Founders down" ([Databricks](https://www.databricks.com/company/careers/professional-services-operations/deployment-strategist-8463063002)). Junior supply is still thin. One tracker counted **3 entry-level roles out of 658** open at Anthropic on 17 Nov 2026 ([Bridged](https://www.getbridged.co/hiring-tracker/anthropic)).

### 2.3 Who uses which title (verified via postings, Dec 2026)

| Company | Title(s) seen | Junior-accessible? | EU/UK locations | Notes |
|---|---|---|---|---|
| **Palantir** | Deployment Strategist; DS New Grad; DS Internship; DS Build to Apply (US Gov) | **Yes** (London and UK Gov tagged entry level; New Grad postings) | London, Vilnius, Amsterdam, Spain, Paris (intern), Wiesbaden | Country roles often need local language and clearance eligibility |
| **Mistral AI** | (Associate / Senior / Lead) AI Deployment Strategist | **Yes** (Associate, no years stated) | Paris/London, Munich, Amsterdam, Madrid, Stockholm, Luxembourg | Python PoC skills required |
| **ElevenLabs** | Deployment Strategist (Europe, Poland, Belgium, NL…) | Partly (3+ yrs customer-technical) | Remote EU; Dublin/London/Warsaw offices | Owns deals and commercial terms |
| **Databricks** | Deployment Strategist; Sr.; Staff Forward Deployment Strategist | No (2+ yrs DS or 5+ yrs) | London, Amsterdam, Munich, Paris | "PM for the field" |
| **Scale AI** | AI Deployment Strategist (Enterprise, HC&LS, Defense) | No (5+ yrs) | US only seen | Live SQL screen reported |
| **Sierra** | Strategist, Agent Development ("Agent Strategist") | Unclear (MBA-grad variants) | London + language variants | Agent-building round |
| **Hebbia** | AI Strategist (PE, Credit, Advisory); Forward Deployed Investor/Banker (AI Strategist) | Partly (1–5 yrs; internships count for recent grads) | London | Finance domain is the core requirement |
| **Rogo** | Forward Deployed Investor / Banker / Equity Research / S&T (EMEA) | No (2–3+ yrs front office) | London | Ex-bankers and investors |
| **Northslope** | Deployment Strategist | Unclear | London, Dubai, NY | Palantir partner; Foundry/AIP + TS/Python |
| **Helsing** | Forward Strategist | Unclear (mid-level per aggregator) | Munich, London | Defence AI |
| **Superlinear** | Deployment Strategist (+ Senior) | Unclear | Brussels | AI consultancy |
| **Anthropic** | *No DS title.* Technical Deployment Lead; Applied AI Architect; FDE; GTM Strategy & Ops, FDE | No (3–5+ yrs). Early-career associate pipeline is SF-only | London, Dublin, Paris | Dream employer: a 2–3-year path |
| **OpenAI** | *No DS title.* FDE; Technical Deployment Lead | No (5+ yrs) | London, Dublin, Paris | |

Sources: [Mistral Associate](https://jobs.lever.co/mistral/4d689780-4995-4fe5-9b7e-e8c28a180397); [ElevenLabs Europe](https://elevenlabs.io/careers/5d1390e2-a6e8-4f8b-b01f-ad7e286009d2/deployment-strategist-europe); [Scale AI](https://job-boards.greenhouse.io/scaleai/jobs/4699458005); [Sierra](https://jobs.thrivecap.com/companies/sierra-2-90e5d64d-40bb-415e-bbca-4108552c8ee9/jobs/52580191-strategist-agent-development); [Hebbia PE](https://job-boards.greenhouse.io/hebbia/jobs/4443105005); [Rogo FDI EMEA](https://standout.work/jobs/forward-deployed-investor-emea-at-rogo); [Northslope](https://builtinlondon.uk/job/deployment-strategist/8651103); [Helsing](https://jobs.generalcatalyst.com/companies/helsing-2/jobs/90773219-forward-strategist); [Superlinear](https://superlinear.recruitee.com/o/deployment-strategist-1); [Anthropic TDL London](https://builtinlondon.uk/job/technical-deployment-lead/10756938); [OpenAI TDL London](https://openai.com/careers/technical-deployment-lead-forward-deployed-engineering-london-london-uk/).

Other "Forward Deployed Strategist" titles exist, but mostly at US or senior level: phData, Dealops (3–5 yrs), Clera (3–5 yrs in strategy or PE value creation, $160–220K) and Sitreps. They are useful for vocabulary but not for near-term targets ([Clera](https://www.shecodes.io/jobs/ai-forward-deployed-strategist-clera-31efb1); [Dealops](https://jobs.generalcatalyst.com/companies/dealops-2/jobs/66635364-forward-deployed-strategist)). Consulting firms are building the same muscle: BCG X now hires "Forward Deployed AI Engineers" from campus, and the interview is reportedly consulting-style past the screen ([Management Consulted](https://managementconsulted.com/bcg-forward-deployed-ai-engineer/)).

### 2.4 Pay (where public)

| Role | Pay | Source / caveat |
|---|---|---|
| Palantir DS, US | $110–170K base; New Grad $110–120K | Palantir Lever postings, 2026 |
| Palantir DS, London | Not published. Levels.fyi: L2 ~£88K total (£76.2K base + £11.9K stock), undated and possibly mislabelled. Aggregators: £40–80K. Blind: "≥£110K TC" at ~3.5 YOE | [Levels.fyi](https://www.levels.fyi/companies/palantir/salaries/solution-architect), [Blind](https://www.teamblind.com/post/deployment-strategist-salary-palantir-rnmgxf6g) **(unverified)** |
| Palantir DS, Vilnius | €2,400–5,600/month | [Built In estimate](https://builtin.com/job/deployment-strategist/9562594) **(third-party estimate)** |
| Mistral AI DS | Not public | Lever / WTTJ |
| Sierra Agent Strategist, London | £150–245K; £125–240K | itjobswatch / hackajob (likely OTE) |
| Hebbia AI Strategist PE, London | £66–171K / £88–163K | [JobLeads](https://www.jobleads.com/gb/job/ai-strategist-private-equity--london--ef7055a3e8df0bfe454c8bb6344d190e0) (aggregator) |
| Rogo FD Investor, London | €175K TC | aggregator **(unverified)** |
| Databricks DS, US | $182–250K; Sr. SF $220–302K | Databricks postings |
| Anthropic TDL, London | £165–230K | Built In copy of posting, Aug 2026 |
| Paraform DS average (US) | $134–185K base; AI-native $150–190K | [Paraform](https://www.paraform.com/blog/what-is-deployment-strategist) |
| **Vilnius benchmarks** (adjacent roles) | Solutions Consultant €2.4–3.8K/mo (Nexos AI, Adform, NordProtect); EY AI Consultant €2.1–3.3K; EY Exp. AI Eng/DS €3.1–4.6K; EY Senior AI Eng €3.9–5.85K | [Nexos](https://www.indexventures.com/startup-jobs/nexos-ai/solutions-consultant-mid/), [NordProtect](https://jobs.lever.co/nordsec/36d5ced1-994d-4464-b7e9-e627d2baaf6f), [EY](https://careers.ey.com/ey/job/Vilnius-AI-Consultant-LT-11341/1407468033/), [cvbankas](https://www.cvbankas.lt/ai-engineer-senior-vilniuje/1-14129552) |
| Warsaw contract "Deployment Strategist" (AI transformation firm) | PLN 25–30K/month | [TeamTailor](https://whyhirewrong.teamtailor.com/jobs/8215362-deployment-strategist) |

**Read-across to the learner's €3.6–5K/month target:** the Palantir Vilnius estimate overlaps the target. Local solutions-consultant roles mostly sit just below it. London, Mistral and remote-EU AI startups are above it, but they need relocation or more experience.

---

## 3. Requirement frequency across postings

Sample: 12 role families. The rows above (excluding OpenAI) plus Palantir split into commercial, UK Gov and country variants. A count means the requirement is explicit in that family's postings. "Tested" means candidate reports show it is assessed in the loop.

| Requirement | Count /12 | Where explicit | Tested in loop? |
|---|---|---|---|
| Stakeholder communication up to C-suite / non-technical audiences | 12 | All | Yes: behavioural, presentations, live cases |
| Structuring ambiguous / open-ended problems | 12 | All (Palantir: "extraordinary ability…") | **Yes: DCOMP, business acumen, take-homes** |
| Feeding field insight back to product / product sense | 9 | Palantir, Mistral, Sierra, Databricks, Hebbia, ElevenLabs, Anthropic, Helsing, Northslope | Partly (Sierra PM round, Databricks PRD) |
| Building demos / prototypes / workflows | 9 | Palantir, Mistral, Sierra, Hebbia, Rogo, ElevenLabs, Northslope, Anthropic, Superlinear | Yes (Sierra agent build, Hebbia live case, Palantir Build to Apply) |
| LLM / AI-agent familiarity | 9 | Mistral, Sierra, ElevenLabs, Hebbia, Rogo, Scale, Databricks, Anthropic, Palantir (AIP) | Yes at AI-natives (Mistral LLM deep dive) |
| Business case / ROI / value quantification | 7 | Mistral, Databricks ($10M+ problems, TCO/ROI), Anthropic TDL, ElevenLabs (pricing), Sierra (resolution rates), Hebbia, Superlinear | Yes (Mistral 45-min business acumen) |
| Heavy travel / onsite (≥25%) | 7 | Palantir 25–75% (Vilnius 70–90%), Mistral 30–60%, Databricks ≤50%, Anthropic EM 25–50%, Scale, Helsing | No (screened as a yes/no) |
| Programming **required** (Python/TS/SQL) | 4 | Mistral (Python PoCs), ElevenLabs (basic Python + APIs), Databricks (one of Python/Java/SQL), Northslope (TS/Python) | Partly |
| Programming as **a plus** | 3 | Palantir (Python, R, Matlab, SQL "is a plus"), Sierra, Scale | **Palantir tests SQL-like logic anyway** |
| SQL specifically | 3 explicit | Palantir, Databricks, Scale | **Yes: Palantir technical round; Scale live SQL** |
| Training users / driving adoption | 5 | Palantir, Superlinear, Hebbia, Mistral, Databricks | Rarely |
| Finance domain (front-office PE/IB) | 2 (+Databricks FS variant) | Hebbia, Rogo | Yes (live case, technicals) |
| Prior experience ≥2 years | 7 | Hebbia 1–5/2–5, Rogo 2–3+, ElevenLabs 3+, Databricks 2+/5+, Scale 5+, Anthropic 3–5+, Palantir country roles (e.g. Tel Aviv 4+) | n/a |
| No years required / new grad | 3 | Palantir London/UK Gov/New Grad, Mistral Associate, Sierra (MBA grad) | n/a |
| Clearance or local language | 4 | Palantir gov/country roles (UK Gov preferred; Vilnius Lithuanian clearance; Spain/NL/Sweden language), Sierra language variants, Scale defence, Helsing | Screened |
| Degree stated | 2 | Hebbia (bachelor's), Sierra (technical degree or equivalent) | Palantir says it values "excellence regardless of background" |

**Takeaway:** postings under-state the technical bar. Palantir lists programming only as "a plus" but tests SQL-like logic. AI-natives list Python and agent skills explicitly. Every family tests structured problem solving and communication.

---

## 4. Interview loops, stage by stage

### 4.1 Palantir Deployment Strategist
Palantir says the format is "personalized to your skill set and the role", and reports vary by office and by government vs commercial team ([Prepfully](https://prepfully.com/interview-guides/palantir-deployment-strategist); [Exponent](https://www.tryexponent.com/guides/palantir-deployment-strategist-interview)). The composite from 2025–2026 reports:

| # | Stage | What happens | Evidence |
|---|---|---|---|
| 1 | Recruiter screen or ~20-min chat with a current DS | Motivation, "why Palantir", culture fit. Exponent says it "filters harder than comparable rounds at most companies" | Exponent; Glassdoor. "Why Palantir?" was also listed in a 2019 review **(old)** |
| 2 | Technical screen (varies) | Feb 2026: SQL and joins comprehension test. Mar 2026: OA with basic SQL, an API question and a LeetCode-style problem. Aug 2026: live phone interview on SQL and data manipulation | Prep-guide aggregation of 2026 candidates (snippet level) |
| 3 | Learning / technical comprehension (~45 min) | An invented language "that behaves much like SQL"; "more about logic than syntax". Measures how fast you learn while watched | Exponent; Glassdoor ("made-up language that was basically SQL") |
| 4 | Decomposition (DCOMP, 45–90 min) | Broad, vague, real-world prompt to break into solvable pieces. Reported prompts: faster ambulance response from call/traffic/GPS data; halving 911 dispatch time; vaccine distribution with poor infrastructure; "describe a problem you would solve using data". "Any data" can mean data 2–3 steps away from the problem (foot traffic, email volume) | Exponent; [Fonzi](https://fonzi.ai/blog/palantir-decomposition-interview); Glassdoor ("absolute filter") |
| 5 | Hiring manager (30–60 min, 1–2 rounds) | Behavioural; picks a gap earlier interviewers flagged and follows it through your past work. Project deep dives on implementation decisions | Exponent; Glassdoor |

- **London specifics:** one candidate reported three ~45-minute interviews with DSs at the London office. An onsite format of 45 minutes of technical comprehension plus 45 minutes of decomposition is reported elsewhere (location unclear).
- **Timeline:** from about 3 weeks to about 2.5 months. Ghosting and automated rejections are reported ([Glassdoor, May 2026](https://www.glassdoor.com/Interview/Palantir-Technologies-Interview-E236375-RVW103977905.htm)).
- **AI use:** third-party guides say AI is prohibited during Palantir interviews. Another guide says Palantir publishes no rule. Ask the recruiter, and practise without AI regardless ([DataInterview](https://www.datainterview.com/blog/palantir-software-engineer-interview)).
- **Alternative entry, Build to Apply (US Gov postings only so far):** submit a ≤5-minute unlisted video demo of a workflow built on a free **AIP Developer Tier** account using Foundry and AIP ([Lever](https://jobs.lever.co/palantir/3f662628-2877-42fb-8866-a2b709de17ca)). The Developer Tier is free, but a 2025-era forum thread listed only Canada, India, UK and USA as supported, with others on a waitlist. **Check Lithuanian availability** ([Palantir docs](https://palantir.com/docs/foundry/developers); [forum](https://community.palantir.com/t/queries-regarding-free-tier-developer-account/5073)).

### 4.2 Mistral AI (AI Deployment Strategist)
These stages come from the postings themselves, so the evidence is relatively strong.
- **Associate:** Talent Acquisition screen, then a 30-min hiring manager interview, then a 45-min **Business Acumen** interview.
- **Stockholm (mid):** 45-min Business Acumen, then a 60-min **Technical Deep Dive on LLMs**, then a Panel (home prep and presentation back), then a 30-min Value Talk, then references.
([Associate](https://jobs.lever.co/mistral/4d689780-4995-4fe5-9b7e-e8c28a180397); [Stockholm](https://www.welcometothejungle.com/en/companies/mistral-ai/jobs/ai-deployment-strategist_stockholm)). No Glassdoor reports were found.

### 4.3 Sierra (Strategist, Agent Development)
Recruiter screen, then an Agent Strategist phone screen, then a **take-home**, then an SF on-site: PM partnership interview, **agent building**, deck presentation and motivational fit. References and offer follow. A recurring question is "What was the most challenging client?" (Glassdoor, anonymous, 2026). The related Agent PM loop uses a roughly 3-hour take-home on prioritisation and roadmap, then a presentation plus a live metrics case ([Exponent](https://www.tryexponent.com/guides/sierra-agent-product-manager-interview)).

### 4.4 Hebbia (AI Strategist)
HR behavioural screen, then a **live case** with the AI strategy team, then a behavioural round with the vertical lead, over about 4 weeks (Glassdoor, Jan 2026 interview, posted May 2026). In the live case you articulate Hebbia's value to a specific client and walk through a workflow setup, while handling a sceptical buyer "burned by AI demos" ([techinterview.org](https://www.techinterview.org/post/3233477248/hebbia-interview-guide/)).

### 4.5 Scale AI (AI Deployment Strategist, entry-level report)
Recruiter screen, then a phone interview, then a technical round with **live SQL written on a shared screen**. Moderate difficulty, about 1 month ([Exponent experience](https://www.tryexponent.com/experiences/scale-ai-deployment-strategist-interview-576125)). The candidate's advice was to talk through the solution out loud.

### 4.6 ElevenLabs, Databricks, Rogo
No DS-specific candidate reports were found. The ElevenLabs FDE loop (recruiter call, coding assessment, case study, founder interview, no separate behavioural round) is the best proxy ([Exponent](https://www.tryexponent.com/guides/elevenlabs-forward-deployed-engineer-interview)).

### 4.7 Anthropic (Applied AI / FDE / TDL)
The loop is non-standard and newer than Anthropic's SWE process. Guides report six stages over four to six weeks, with heavier weight on **discovery-conversation skill** than other FDE loops (third-party). Candidates report being asked "Why Anthropic" and about its research papers, and complain about opacity ([Exponent](https://www.tryexponent.com/guides/anthropic-forward-deployed-engineer-interview); [Yale SOM/Exponent](https://cdo.som.yale.edu/blog/2026/05/18/get-a-job-at-anthropic-interview-process-and-top-questions/)). The company-wide process often takes 1–4 months.

---

## 5. What differentiates successful candidates

1. **Decomposition under pressure.** The deciding round scores "structured thinking, explicit assumptions, and trade-off reasoning" and steadiness when corrected. It does not score a right answer. Strong candidates frame the goal and the user before solving, build a metric tree, ask what data really exists, prioritise, and land an MVP plus a rollout plan ([Exponent decomposition guide](https://www.tryexponent.com/blog/decomposition-interview)).
2. **Operational data fluency.** They understand how data was generated and what it means for a decision, not just how to query it.
3. **Learning speed on camera.** In the invented-language round, people who verbalise hypotheses, test small examples and recover from errors do better than people who freeze.
4. **Specific stories with "what I changed".** Hiring managers chase flagged gaps through past work, so vague stories fail.
5. **Motivation that survives scrutiny.** "Why Palantir", "Why Anthropic" and "Why voice agents" are screened explicitly. At Palantir this includes being comfortable with government and defence customers.
6. **At AI-natives: proof you can build.** That means a working agent or prototype, an eval mindset, and a polished deck (Sierra on-site, Mistral panel).
7. **At finance-AI companies: domain credibility plus honesty about AI limits.** You must sell to sceptical former peers without overpromising.

---

## 6. How a PE / finance background maps

| PE skill | DS equivalent | Strength |
|---|---|---|
| Due diligence, management interviews | Customer discovery, finding the real pain point | **Strong** |
| Value-creation plan, 100-day plan | Deployment roadmap, pilot → scale | **Strong** |
| LBO/operating model in Excel (9/10) | Data modelling intuition, KPI trees, sensitivity analysis | **Strong**, but must transfer to SQL |
| IC memo, board deck | Executive write-ups, C-suite presentations | **Strong** |
| Portfolio KPI monitoring | Operational dashboards, Foundry/Contour-style workflows | Medium: usually done in Excel, not in pipelines |
| Deal pace and hours | Travel-heavy, high-intensity deployments | Strong |

**Gaps that the loops actually test:**
1. **SQL and Python without AI help.** Palantir's technical and learning rounds and Scale's live SQL screen assume you can write joins and aggregations unaided. This is currently the learner's largest gap.
2. **Spoken decomposition of non-finance operational problems** (emergency services, logistics, hospitals, defence). PE cases are financial, and DCOMP prompts usually are not.
3. **Technical vocabulary and artefacts.** APIs, pipelines, data grain, ontologies, LLM evals, RAG. You need at least one shipped data workflow and one LLM/agent prototype to show.
4. **Statistics (4/10)** for experiment and metric reasoning, such as "did the change reduce dispatch time or was it noise?".
5. **Years of experience** for Hebbia, Rogo, ElevenLabs and Databricks.

**Positioning.** Use the line "I'm an investor who turns messy operating data into decisions, and I've started building the software to do it." Then:
- Recast PE deals as deployments: discovery, then data, then model, then decision, then adoption, each with a number.
- Lead with a portfolio project that uses PE-flavoured data (portfolio KPI monitor, diligence data-room Q&A agent), shown as a 5-minute demo.
- Target **Palantir commercial and finance teams, Hebbia and Rogo** where domain counts, and **Palantir Vilnius** where geography and clearance count.
- Don't oversell coding. Show that you learn fast and can work in SQL.

---

## 7. Preparation recommendations (mapped to FIELDCRAFT skills)

Budget: about 6 h/week × 50 weeks ≈ **300 hours**. The suggested split follows the recommended weights, nudged toward the biggest gaps.

| Skill | Hours | Target bar (12 months) | Concrete practice | Why (loop evidence) |
|---|---|---|---|---|
| **strat** | ~75 | Pass a 45-min DCOMP mock with an ex-DS or consultant; 30+ recorded reps | 2×/week out loud, recorded: public-sector, logistics and health prompts (ambulance dispatch, vaccine distribution, border wait times, hospital beds, ammunition supply). Template: goal → users → metric tree → data inventory (incl. 2–3-steps-away data) → prioritise → MVP workflow → rollout/risks. Monthly peer mock. Plus 1 Mistral-style "AI use case ROI" case a month | DCOMP is the "absolute filter"; business acumen rounds at Mistral, Hebbia, Databricks |
| **sql** | ~55 | Unaided: multi-table joins, GROUP BY/HAVING, CTEs, window functions, NULL traps, fan-out bugs; 3 medium problems in 30 min | Weekly timed SQL sets with AI off (SQLBolt → LeetCode SQL 50 / DataLemur). **"Learn cold" drill** every other week: read docs for an unfamiliar query language (PRQL, KQL, pandas, dplyr) for 10 min, then solve 3 tasks | Palantir learning/technical round; Scale live SQL; Databricks |
| **data** | ~45 | Can explain data grain, keys, joins, cleaning decisions, metric definitions, basic stats (distributions, confidence, A/B pitfalls) | Projects on messy public operational data (EU open data, NYC 311/EMS); write a one-page "what this data can and can't tell you" memo for each. Lift statistics from 4 to 6 | DCOMP data-fluency signal; "how data was generated" |
| **ai** | ~35 | Build and evaluate a small agent (tool calls, RAG over PDFs, simple eval set); explain RAG vs fine-tuning, cost and latency | Build a diligence data-room Q&A agent with an eval set and a 5-minute demo. Read the Claude/Mistral docs on tool use and MCP | Mistral LLM deep dive; Sierra agent build; Hebbia/Rogo demos; Palantir AIP |
| **py** | ~30 | Write 50–100-line scripts unaided: pandas cleaning, API calls (requests/JSON), simple functions and tests | Weekly kata with AI off for the first 6 months; then use AI on the job but rewrite every line | Palantir OA (LeetCode-style + API question); Mistral/ElevenLabs PoCs |
| **eng** | ~25 | Git fluency, a deployed small app (Streamlit or similar), README, basic APIs/JSON, how pipelines and schedulers work | Ship 2 projects publicly with READMEs and demo videos. If AIP Developer Tier is available in LT, rebuild one project in Foundry/AIP (mirrors Build to Apply) | Workflow building; credibility with FDE partners |
| **algo** | ~15 | Easy LeetCode arrays/strings/hashmaps in Python; Big-O vocabulary | 1 easy problem a week from month 3 | Occasional LeetCode-style OA item at Palantir |
| **ml** | ~10 | Concepts only: train/test split, overfitting, classification metrics, when ML beats rules | One small scikit-learn model inside a project; be able to explain precision vs recall to an exec | Low weight in DS loops; vocabulary for AI conversations |

**Phasing for 12 months** (aligned with the existing curriculum, at a slower pace):
- **Months 1–3:** Python and SQL foundations without AI; 1 DCOMP rep a week from week 2; start a PE story bank.
- **Months 4–6:** Project 1 (messy-data workflow plus dashboard); SQL to medium level; 2 DCOMP reps a week; first peer mocks.
- **Months 7–9:** Project 2 (LLM agent with evals plus 5-min demo); Mistral-style business cases; apply to Palantir (Vilnius/London DS or New Grad, timed to the degree) and Mistral Associate.
- **Months 10–12:** Full mock loops (screen, learning round, DCOMP, HM); apply wider (ElevenLabs, Hebbia, local AI consultancies as a bridge); network with Palantir Vilnius and London DSs.

---

## 8. Recommended skill weights (DS target)

| Skill | Palantir DS (from loop) | Mean of 9 roles in JSON | **Recommended for FIELDCRAFT `ds`** | Current `rating.js` |
|---|---|---|---|---|
| strat | 0.32 | 0.38 | **0.33** | 0.20 |
| sql | 0.20 | 0.09 | **0.17** | 0.20 |
| data | 0.17 | 0.11 | **0.15** | 0.15 |
| ai | 0.08 | 0.18 | **0.11** | 0.10 |
| py | 0.08 | 0.08 | **0.09** | 0.15 |
| eng | 0.07 | 0.08 | **0.07** | 0.10 |
| algo | 0.05 | 0.03 | **0.04** | 0.05 |
| ml | 0.03 | 0.05 | **0.04** | 0.05 |

Rationale: the learner's stated first choice is Palantir, so its loop (DCOMP plus a SQL-like learning round) anchors about 70% of the weighting. The AI-native analogs pull `ai` up and the finance-AI roles pull `strat` up. The mean across all 9 roles over-weights strat because Hebbia and Rogo are almost pure domain roles, which is why the recommendation stays closer to Palantir.

---

## 9. Confidence, and what I couldn't verify

**High confidence (multiple consistent sources, 2025–2026):**
- DCOMP is the decisive round at Palantir, and some technical round tests SQL-like logic.
- Palantir DS London and UK Gov roles are entry level; New Grad DS postings exist.
- Mistral's loop stages are published in its postings.
- Mistral, Databricks, Scale AI, ElevenLabs and Northslope use the DS title.
- Anthropic and OpenAI do not use it.

**Medium confidence:**
- **Palantir Vilnius DS:** the posting exists on Lever and Built In, and requires Lithuanian clearance and 70–90% travel. Dates conflict (Aug 2026 on Built In vs "Jan 2022" on an aggregator) and the level tag conflicts (entry vs mid). **Verify it is live.**
- Sierra and Hebbia loops rest on one or two anonymous Glassdoor reports each.
- Pay: Sierra and Hebbia ranges come from aggregators and are probably OTE or total comp.

**Low confidence / unverified:**
- **Palantir London DS pay.** No official figure. The levels.fyi point is undated and on a page labelled "Solution Architect". The Blind figures are anecdotal.
- **Typical backgrounds of hires.** No hard data found. The Paraform claims (MBB, implementation, chief of staff) and Blind anecdotes ("consulting-like") are indicative only. I could not verify the share of hires from consulting, finance, military or STEM.
- **Whether AI tools are banned in Palantir interviews.** Third-party claims only.
- **Palantir AIP Developer Tier availability in Lithuania.** A forum thread of unknown date listed only CA/IN/UK/US. My search budget ran out before I could check for updates.
- **Paris DS internship:** seen only via an aggregator ([Seedtable](https://seedtable.com/jobs/51359)); location not confirmed.
- **Rogo, Databricks and ElevenLabs DS loops:** no candidate reports found.

**Sources older than about 2 years (flagged):**
- The 2019 Glassdoor "why Palantir?" question.
- Palantir's Vilnius hub announcement and MoD memorandum, April 2023 ([LRT](https://www.lrt.lt/en/news-in-english/19/1970306/us-palantir-technologies-to-set-up-regional-hub-in-vilnius)).
- Blind compensation threads from 2021–2023.

**Process limits:**
- Direct fetches of Lever, Exponent and Glassdoor pages failed, so posting quotes are search-engine excerpts.
- Glassdoor review IDs cited are examples from result lists. Specific claims may come from adjacent reviews on the same page.
- No Reddit threads surfaced in search.
- The web-search budget was exhausted at the end of the research. More checks (EU Developer Tier availability, a live check of the Vilnius posting, Mistral pay) need a follow-up session.
