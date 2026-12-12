# Junior Forward Deployed Engineer (FDE / FDSE) roles: research for FIELDCRAFT

_Compiled 2026-12-12. Companion data: [`roles-fde.json`](roles-fde.json) (8 role objects with loops and skill weights). Method and limits are in section 11. In short: every fact comes from web-search result summaries of job postings, prep guides and candidate reports. Full pages could not be fetched from this environment, and the search budget ran out before the last few checks._

---

## 0. TL;DR

- **Demand is real and huge, but mostly not junior.** Postings rose about 1,000% year on year in Jan–Aug 2026 (Lightcast, via [Fortune, Sep 2026](https://fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/)). Only about **12% of postings are entry level (0–2 yrs)** ([Bloomberry, Jan 2026](https://bloomberry.com/blog/i-analyzed-1000-forward-deployed-engineer-jobs/)), and the median stated minimum is **5 years** ([Scoutify, Nov 2026](https://scoutify.com/jobs/forward-deployed-engineer/skills/)).
- **Genuine junior doors (verified 2026):** Palantir FDSE New Grad (London; experienced FDSE postings in **Vilnius**, Munich, Amsterdam, Copenhagen), the Anthropic **Associate, Applied AI rotational program (London)**, Google Cloud **FDE II** (Dublin; 1 yr Python), Palantir-partner new-grad FDE roles (Northslope, London hub), US new-grad FDE roles (Chalk, Applied Intuition, Faros, Roadrunner), and a handful of EU AI startups.
- **Anthropic and OpenAI FDE roles are experienced hires** (4+ and 5+ years). Treat them as goals 2–4 years out. The realistic Anthropic route is the Associate program, or an FDE/solutions job elsewhere first.
- **Junior coding bar: practical LeetCode easy–medium in Python**, easy SQL, a REST/pagination task, and debugging unfamiliar code, **with no AI help** (Palantir reportedly bans it). Hard LeetCode is rare. The non-coding rounds (decomposition, learning, customer case) decide most offers.
- **Recommended FDE skill weights for FIELDCRAFT:** `py 0.20 · sql 0.10 · data 0.08 · algo 0.10 · eng 0.20 · ml 0.05 · ai 0.15 · strat 0.12`.
- **Biggest gap for this learner:** writing and debugging Python and SQL **without AI**. **Biggest edge:** decomposition, customer framing and finance-domain credibility, which the Deployment Strategist track and finance-facing AI deployment roles prize.
- **Time budget warning:** CURRICULUM.md assumes ~25 h/week (~650 h). This learner has ~6 h/week (~300 h in 12 months). Cut breadth to match (see section 9).

---

## 1. Market overview

| Signal | Figure | Source (date) |
|---|---|---|
| Posting growth | +~1,000% YoY Jan–Aug 2026; +4,600% vs 2023 | Lightcast via [Fortune](https://fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/) (Sep 2026) |
| Posting growth (Indeed) | 643 → 5,330 postings, Apr 2025 → Apr 2026 (+729%) | via [LeadDev](https://leaddev.com/hiring/the-rise-of-the-forward-deployed-engineer) (2026) |
| Median advertised pay (US) | ~$188k (vs ~$145k for SWE); Bloomberry median $173,816; Scoutify median posted $175k | Fortune; [Nexus IT summary of Bloomberry](https://nexusitgroup.com/forward-deployed-engineer-jobs/); [Scoutify](https://scoutify.com/jobs/forward-deployed-engineer/skills/) |
| Who has the open reqs | 358 open at 152 tracked AI companies: **Databricks 81, Palantir 65, OpenAI 42** | [FourWeekMBA](https://fourweekmba.com/ai-358-forward-deployed-engineer-jobs-are-open-databricks-has-81/) (8 Dec 2026) |
| Alternative count | 292 open across 11 companies; Palantir 95, Databricks 85, OpenAI 70 | [RungCode on DEV](https://dev.to/tech_t_e23de7b66d4559a055/i-analyzed-292-open-forward-deployed-engineer-jobs-here-is-the-data-5ekl) (Jul 2026) |
| Seniority mix | 12% entry (0–2 yrs), 60% mid, 20% senior, 8% staff+ | [Bloomberry](https://bloomberry.com/blog/i-analyzed-1000-forward-deployed-engineer-jobs/) (Jan 2026) |
| Experience asked | Median minimum 5 yrs; 68% of postings state a minimum | [Scoutify](https://scoutify.com/jobs/forward-deployed-engineer/skills/) (17 Nov 2026) |
| Palantir share of US FDEs | ~50% of all US FDEs (headcount, not openings) | [Findem](https://www.findem.ai/blog/insights-forward-deployed-engineers) (undated; likely 2025) |
| Narrative | "We're basically Palantir, but for X" | [a16z, "The Palantirization of Everything"](https://a16z.com/the-palantirization-of-everything/) (16 Jan 2026); [Pragmatic Engineer](https://newsletter.pragmaticengineer.com/p/forward-deployed-engineers) (≈2025, 4x listings) |

**Europe and the Baltics specifically**

- **Vilnius:** Palantir has 2026 postings for **FDSE** and **Deployment Strategist** (DS posting dated Aug 11, 2026) ([Seedtable FDSE](https://seedtable.com/jobs/51393), [Lever DS](https://jobs.lever.co/palantir/4e99e055-96c7-497e-8099-3318e1ce0626)). The hub was announced in 2023 alongside a Lithuanian MoD partnership ([Invest Lithuania](https://investlithuania.com/news/us-based-palantir-technologies-plans-to-establish-a-regional-hub-of-big-data-competencies-in-vilnius), [LRT](https://www.lrt.lt/en/news-in-english/19/1970306/us-palantir-technologies-to-set-up-regional-hub-in-vilnius)). Volume is small (one tracker counted ~1–2 open roles in Nov 2026). EPAM lists FDE roles in Lithuania/Latvia, but they are 7+ yr "Chief/Principal" level ([EPAM](https://careers.epam.com/en/vacancy/forward-deployed-engineer-chief-role-bltjgsnasgg42nfftvp_en)).
- **Rest of EU:** Most activity is in Berlin, Munich, Paris, Amsterdam, Dublin and London. Mistral, Cohere, Databricks, Google Cloud, Anthropic (London/Munich/Paris), OpenAI (London/Munich/Paris), Parloa, n8n and Helsing ("Deployed AI Engineer") all hire. Graduate-level EU openings are rare. Juna.ai (Berlin) and Beam AI (Berlin, "junior" tag) were the clearest exceptions found.
- **Pay reality vs the learner's target (€3.6–5k/month gross):** posted junior SWE pay in Vilnius is about **€2.5–4.0k/month** (Danske Bank €2,680–4,020; Adform €2,470–3,090) ([cvonline.lt](https://cvonline.lt/en/vacancy/1287622/danske-bank-lithuania/junior-it-software-engineer-in-finance-tribe)). EU startup FDE postings are mostly **€50–80k/yr ≈ €4.2–6.7k/month**. Google Dublin GCC FDE II is €76–78k. Any FDE-titled job therefore clears the target. A generic junior dev job in Vilnius often does not.

---

## 2. The roles (summary; full detail in JSON)

| Role | Level | EU locations | Pay (public) | Realistic for this learner? |
|---|---|---|---|---|
| **Palantir FDSE, New Grad** ([Lever](https://jobs.lever.co/palantir/e500bcf3-19d8-4d3c-b340-4d76e4a55b40)) | New grad (graduation window, e.g. Dec 2026 / Spring 2027) | London; experienced FDSE in Vilnius, Munich, Amsterdam, Copenhagen | US NG base $135–145k ([Built In](https://builtin.com/job/forward-deployed-software-engineer-new-grad-commercial/9738465)); London/Vilnius not public | **Stretch, 12–18 mo.** Coding is the gate. DS in Vilnius is the better first shot |
| **Anthropic FDE, Applied AI** ([Greenhouse](https://job-boards.greenhouse.io/anthropic/jobs/5012991008)) | 4+ yrs customer-facing technical (some 6–8+) | London, Munich, Paris | London £225–255k (posted under Sales; may be OTE); Munich €205–220k (closed) | **No (2–4 yrs out)** |
| **Anthropic Associate, Applied AI (rotational)** ([Index](https://www.indexventures.com/startup-jobs/anthropic/associate-applied-ai-rotational-program-london/)) | Early career, 6-month rotation | London | Not public (aggregator "£115k", unverified) | **Yes, best Anthropic door** if a cohort opens |
| **OpenAI FDE** ([London](https://openai.com/careers/forward-deployed-engineer-london-london-uk/)) | 5+ yrs (London Spanish variant 6+; FDSE 7+) | London, Munich, Paris | SF $162–280k + equity; EU not public | **No (3+ yrs out)** |
| **Databricks (AI) FDE** ([NL](https://www.databricks.com/company/careers/professional-services-operations/ai-forward-deployed-engineer---netherlands-8930378002?gh_jid=8930378002)) | 4+ yrs | London, NL, Germany | Not public | After a first data role |
| **Google Cloud FDE II** ([Google](https://google.com/about/careers/applications/jobs/results/77331446980584134-forward-deployed-engineer-ii)) | 1+ yr Python (Dublin) | Dublin; DE/CH (French/German) | Dublin €150–153k; GCC €76–78k ([repost](https://jobs.anitab.org/companies/google-24698/jobs/85241084-forward-deployed-engineer-ii-gcc-french-german)) | Plausible after ~1 yr of real coding at work |
| **Northslope FDSE New Grad** (Palantir partner) ([Built In London](https://builtinlondon.uk/job/forward-deployed-software-engineer-new-grad/8697606)) | New grad | London hub | $135–155k (US) | **Yes, stepping stone** |
| **EU AI-startup FDE** (Mistral, Cohere, Beam, Juna, Lleverage, n8n…) | Junior–mid (0–3 yrs at the junior end) | Berlin, Munich, Paris, Amsterdam, London, Remote-EU | €50–80k typical | **Most realistic first FDE job** |

Other companies verified as hiring FDE-titled roles in 2026 (mostly US / experienced): Scale AI (FDE GenAI; 2+ yrs preferred; $179–224k), Salesforce (Agentforce FDE; consulting background; some need a CS degree), Cohere, Mistral, Applied Intuition (new grad; $130–158k; Sunnyvale/Tokyo/Seoul), Chalk (new grad; $170–180k), Faros (new grad; $100–150k), Stripe, Sierra, Cognition, Labelbox, ElevenLabs (Exponent interview pages exist). **Defence:** Palantir (NATO, UK/US Gov), Helsing ("Deployed AI/Software Engineer"; German needed in Germany), Anduril ("Technical/Mission Operations Engineer"; UK DV clearance or military background; **no "FDE" title found in Europe**), Mistral (Defence FDE).

---

## 3. Requirement frequency

### 3a. From large posting analyses (US-heavy)

| Requirement | Share of postings | Source |
|---|---|---|
| "Artificial Intelligence" | 71% | Scoutify, 2,000 postings, Nov 2026 |
| Python | 55–66% (Scoutify 55%, Findem 61%, Bloomberry 66%) | as linked above |
| Software development | 46% | Scoutify |
| AI agents / LLM experience | 35% / 31% | Bloomberry |
| TypeScript | 35% | Bloomberry |
| CS (degree/field mentioned) | 33% | Scoutify |
| AWS | 32% | Bloomberry |
| C++ / Java (as profile skills of current FDEs) | 44% / 43% | Findem (skills of FDEs, not postings) |
| Equity mentioned / quota-carrying | 70% / 0% | Bloomberry |
| SQL | **No aggregate figure found.** Appears in Palantir's OA, Databricks, Northslope and Helsing postings | — |

### 3b. My tally of ~20 postings reviewed for this report (approximate)

_Postings: Palantir FDSE NG (Commercial, Gov) and experienced FDSE; Anthropic FDE, Associate and Applied AI (Germany); OpenAI FDE (SF, London/Paris) and AI Deployment Engineer; Databricks (NL/DE, London); Scale AI; Cohere; Mistral; Google FDE II; Northslope NG; Chalk/Applied Intuition NG; Salesforce Agentforce; EPAM Lithuania; Helsing. Counts come from snippet-level text, so treat them as rough._

| Requirement | ≈ of 20 | Notes |
|---|---|---|
| Customer-facing work described | 20 | Defines the role |
| Python named | ~14 | Salesforce (Apex/JS) is the main exception |
| Prior customer-facing / consulting experience **required** | ~11 | Not required for new-grad tracks |
| LLM/GenAI building (RAG, agents, MCP, evals) | ~11 | Universal at AI labs and AI startups |
| Minimum ≥4 years stated | ~9 | Anthropic, OpenAI, Databricks, EPAM, senior Mistral/Google |
| Travel 20–50%+ | ~8 | Palantir 25–50%, Anthropic 25–50%, OpenAI ≤50%, NATO 70–90% |
| SQL / data engineering (Spark, relational DBs) | ~7 | Strongest at Palantir, Databricks, Northslope |
| Cloud / Docker / CI/CD | ~7 | Scale, Databricks, Google, Northslope |
| TypeScript/JavaScript | ~6 | Palantir, Anthropic, OpenAI, Northslope, Salesforce |
| Enterprise integration and security (SSO/OAuth, compliance) | ~6 | OpenAI enterprise, Scale, Google, EPAM |
| Degree **required** (vs "or equivalent") | ~3 | Most say "preferred" or "or equivalent experience" |
| Clearance / citizenship | ~4 | Palantir Gov, Anduril, Mistral defence, Helsing |
| Extra language (DE/FR/ES) | ~3 | Google EU, OpenAI London-Spanish, Helsing DE |
| Founder / startup experience as a plus | ~3 | Anthropic, OpenAI FDSE |
| 0–2 yrs / new grad accepted | ~5 | Palantir NG, Northslope NG, Chalk, Applied Intuition, Anthropic Associate (+Google FDE II at 1 yr) |

**Takeaway for the curriculum:** Python, customer-facing problem framing and LLM application engineering are near-universal. SQL/data is essential for the Palantir/Databricks family. Algorithms matter mainly as a screen-passing gate, not as day-to-day work.

---

## 4. Interview loops, stage by stage

### Palantir FDSE (best documented)
Sources: [Exponent guide](https://www.tryexponent.com/guides/palantir-forward-deployed-engineer-interview), [Exponent jobs page](https://www.tryexponent.com/jobs/fde/palantir), [Educative](https://www.educative.io/courses/palantir-forward-deployed-engineer-interview/a-systematic-debugging-method-for-unfamiliar-code), Glassdoor ([NY Jan 2026](https://www.glassdoor.ca/Interview/Palantir-Technologies-Interview-E236375-RVW102846528.htm), [London Dec 2024](https://www.glassdoor.ca/Interview/Palantir-Technologies-Interview-E236375-RVW101156014.htm)), Blind ([re-engineering](https://www.teamblind.com/post/palantir-re-engineering-round-dczjynds)), [1point3acres](https://www.1point3acres.com/interview/thread/1026693).

1. **Recruiter call**: background, projects, *why Palantir, why FDE*. Reportedly a harder filter than at most firms. Generic motivation gets strong engineers rejected.
2. **Technical screen**: *either* live CodePair/Karat coding *or* a HackerRank OA. The OA is reportedly 3 tasks in ~90 min: **a coding problem, an SQL query (rated easy), and a REST API task (rated medium; e.g. paginated API aggregation)**. Reports range from "barely DSA, a for loop and a hash table" to "LeetCode-medium-like" (London).
3. **Onsite**: ~3 rounds drawn from a pool of five (2–4 seen). About 20 min of behavioural questions reportedly comes in every round.
   - **Decomposition (60 min):** a vague real problem (hospital records and resources, a supply-chain tracker whose data source flips from live API to daily batch mid-interview, a parking garage, disease spread). Little or no code. Focus on users, outcome, data and workflow. Interviewers steer away from load balancers and sharding.
   - **Learning (60 min):** learn an unfamiliar API or concept from thin docs and apply or extend it. The interviewer acts as a resource.
   - **Re-engineering (debugging):** 200–500 to ~1,000 lines of unseen code (Python common; Java seen). Comprehension questions, then fix logic and performance bugs, narrating your process.
   - **Coding** and **system design** (new-grad depth).
4. **Hiring manager**: motivation and ownership. Some candidates report being cut here.
- **AI policy:** several 2026 guides say **no AI use at any stage**. Palantir hasn't confirmed this publicly ([Educative](https://www.educative.io/courses/forward-deployed-engineer/the-hiring-process-stages-timeline-and-no-ai-rule); [DataInterview disputes it](https://www.datainterview.com/blog/palantir-software-engineer-interview)). Ask the recruiter.
- **Timeline:** ~4 weeks on average (user-submitted), with outliers from 1 week to 3 months.

### Anthropic FDE / Applied AI
Sources: [Exponent](https://www.tryexponent.com/guides/anthropic-forward-deployed-engineer-interview), [Educative](https://www.educative.io/courses/anthropic-forward-deployed-engineer-interview/the-interview-loop-overview), [DesignGurus](https://www.designgurus.io/answers/detail/what-is-the-anthropic-forward-deployed-engineer-interview-like-round-by-round), [Blind](https://www.teamblind.com/post/anthropicopenai-fde-interview-loop-same-as-swe-b4zmzk4n). **No official loop is published. Guides disagree (6 vs 7–8 stages; 4–6 weeks).**
1. Recruiter / motivation screen.
2. **Technical use-case screen:** design a Claude workflow for a customer problem, reportedly with live Claude access and an MCP scenario.
3. **Progressive coding:** one practical problem that grows over levels (CodeSignal-style reported).
4. **Solution design:** customer-grounded (support-ticket agent with escalation, batch API optimisation, regulated-customer security).
5. Project deep dive. 6. **Values interview.**
- **AI policy (official):** write your own first drafts, then you may refine them with Claude. Using Claude to research and practise is fine. Having it write a cover letter is not ([Anthropic candidate guidance](https://www.anthropic.com/candidate-ai-guidance)). The 2025 blanket ban was replaced.

### OpenAI FDE
Sources: [Exponent](https://www.tryexponent.com/guides/openai-forward-deployed-engineer-interview), [candidate report](https://www.tryexponent.com/experiences/openai-forward-deployed-engineer-interview-0b9c09), [Educative](https://www.educative.io/courses/openai-forward-deployed-engineer-interview/the-case-study-and-presentation), [igotanoffer](https://igotanoffer.com/en/advice/openai-forward-deployed-engineer-interview).
1. Recruiter + hiring-manager screen. 2. Early technical screen (one report: easy LeetCode-style, AI-enabled, with complexity follow-ups).
3. **Take-home case study (~1 week):** working app + code + recorded walkthrough. Reported rubric: clean code, tests and docs over feature count.
4. **Virtual onsite (4–6 interviews):** 60-min practical coding with changing requirements, system design, take-home defence, customer and behavioural rounds. 2–8 weeks overall.

### Databricks FDE
([Exponent](https://www.tryexponent.com/guides/databricks-forward-deployed-engineer-interview)): fully remote over 4–6 weeks. A 45–60 min technical screen (SQL, data manipulation, AI concepts), a **60-min notebook coding round at easy–medium** (dicts, strings, lists), a decomposition round and behavioural rounds. A candidate called the coding "not absurd LeetCode" ([report](https://www.tryexponent.com/experiences/databricks-forward-deployed-engineer-interview-51f23a)).

### Google Cloud FDE
([Exponent](https://www.tryexponent.com/guides/google-forward-deployed-engineer-interview)): blends standard Google coding evaluation with deployment judgment. Round names and count vary. Expect more algorithmic coding than at Palantir or startups (inference).

### Startups (Stripe, Scale, Sierra, Anduril, Labelbox reports on [Exponent](https://www.tryexponent.com/guides/scale-ai-forward-deployed-engineer-interview/experiences))
Recruiter screen → practical technical round or take-home → customer case/presentation → team fit. Stripe tested "engineer / PM / client-support mode switching". Scale: "prepare like a real SWE loop". Anduril: "think of yourself as a PM". Labelbox: ego gets people cut late.

---

## 5. The junior coding bar (realistic)

| Dimension | Bar | Evidence |
|---|---|---|
| Algorithms | **LeetCode easy → medium**, mostly arrays/strings/hash maps, some graphs/BFS and binary search. Hard is rare (a few Glassdoor reports) | [Glassdoor FDE question pages](https://clear.glassdoor.nl/Interview/forward-deployed-engineer-interview-questions-SRCH_KO0,25_IP47.htm), Palantir reports above |
| Practical implementation | Clean, structured (OOP-ish) code for a realistic task. Extending code as requirements change | Exponent Palantir/OpenAI/Anthropic guides |
| SQL | Easy–medium: joins, GROUP BY, HAVING, window functions, CTEs | Palantir OA reports ([1point3acres](https://www.1point3acres.com/interview/thread/1014005)); Databricks screen |
| APIs | Call a REST API, handle pagination, errors and retries; parse JSON; aggregate | Palantir OA "paginated REST API aggregation" |
| Debugging | Find logic and performance bugs in 200–1,000 lines of unfamiliar code, narrating a method | Palantir re-engineering |
| Language | **Python** is the default almost everywhere (Palantir allows choice; Java/TS/C++ accepted) | Prepfully, postings |
| AI assistance | **Assume none in live rounds** (Palantir reportedly bans it). Take-homes vary; Anthropic allows refinement of your own work | see section 4 |
| Speed | ~30 min per medium problem in an OA; talk while coding in live rounds | candidate reports |

**Translation for FIELDCRAFT:** target ~100–150 problems (Blind 75/NeetCode-style easy/medium in Python, written cold), 40–60 SQL problems, 6–10 debugging katas on real repos, and 3–4 "API aggregator" builds, all **AI-off**. Self-assessed C++ 3 / Python-with-AI-only means this is the critical path.

---

## 6. What differentiates successful candidates

1. **A specific motivation story.** "Why forward deployed, not product SWE?" comes up at Palantir, Stripe and elsewhere. Generic answers fail even strong coders ([Exponent](https://www.tryexponent.com/guides/palantir-forward-deployed-engineer-interview)).
2. **Decomposition discipline:** start from user and outcome, scope an MVP, adapt when the interviewer changes a constraint, and avoid infrastructure-template answers ([Exponent decomposition](https://www.tryexponent.com/blog/decomposition-interview), [DesignGurus](https://www.designgurus.io/answers/detail/what-is-the-palantir-decomposition-interview-how-the-fde-round-works)). Several guides call this the round that eliminates the most otherwise-qualified people.
3. **Customer judgment over raw technical strength.** First Round's Palantir-practitioner traits are grit, technical rigour, prolific building, business curiosity, and problem-solving over pattern-matching. "Strong on paper but lacking customer judgment" is the top first-year failure mode ([summary of First Round Review](https://www.christianandtimbers.com/insights/recruiting-agencies-for-forward-deployed-engineers); [original](https://review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/)).
4. **One deep, deployed project with a written case study** beats many demos. It should have real integrations, messy data, failure handling, evals for LLM work, and a 1–2 page write-up of what broke and why ([fde.academy](https://fde.academy/blog/how-to-build-a-forward-deployed-engineer-portfolio), [AI Codex](https://www.aicodex.to/articles/fde-portfolio-projects)). Vendor or blog sources, but they agree with each other.
5. **First-person ownership in behavioural answers** ("I built X", with numbers). "We decided" reads as hiding your contribution.
6. **Shipped LLM systems with evals and guardrails** for AI-lab roles (Anthropic/OpenAI postings).
7. **Narrated process** in debugging and learning rounds. Interviewers grade method, not just the final fix.

---

## 7. How non-CS career-changers break in

Evidence is thin: no dataset of FDE prior backgrounds was found, and first-person finance → FDE stories were not found. What the evidence supports:

- **Degree is rarely a hard gate.** Most postings say "preferred" or "or equivalent experience" (Palantir, Anthropic, Google). Palantir publicly de-emphasises credentials: its Meritocracy Fellowship hires high-school graduates who skipped college ([Fortune, Nov 2025](https://fortune.com/2025/11/05/palantir-colleges-no-longer-reliable-training-ground-gen-z-hire-22-high-school-students-fellowship/)). This learner is enrolled at university, so they are ineligible, but it shows the culture.
- **Stepping-stone roles that appear repeatedly:**
  1. **Palantir Deployment Strategist ("Echo")**: scoping, workflows, adoption and stakeholder work, with lighter coding. This is the most plausible entry for a non-coder, and it exists in Vilnius ([Paraform](https://www.paraform.com/blog/forward-deployed-engineer-vs-deployment-strategist), [Scaler](https://www.scaler.com/topics/fde-vs-fdse-vs-deployment-strategist/)).
  2. **Palantir partners / consultancies:** Northslope (new grad, London), Infosys Consulting and Accenture "Forward Deployed (Palantir)" roles in London ([itjobswatch](https://www.itjobswatch.co.uk/jv/Infosys-Consulting/Palantir-Forward-Deployed-Engineer-FDE-Job-London-UK-4wo163?jr=ha8-0-0)).
  3. **Solutions / sales / implementation engineer or technical consultant** → FDE. Guides list this as a standard path, noting the remaining gap is production coding ([Scaler](https://www.scaler.com/topics/how-to-transition-from-software-engineer-to-forward-deployed-engineeer/)). Salesforce FDE directors came from consulting ([Salesforce](https://www.salesforce.com/blog/versioning-up-your-career/)).
  4. **Analyst → engineer:** Findem found 28% of promoted engineers previously held "analyst" titles (all engineers, not FDE-specific) ([Findem](https://www.findem.ai/blog/insights-non-traditional-engineers)). Also: "some come from finance… several years building their own automation before moving into engineering" ([jobdescription.org](https://jobdescription.org/jobs/finance/finance-forward-deployed-engineer)).
  5. **Anthropic Associate program / Google FDE II**: early-career entries that rely on demonstrated building more than pedigree.
- **Portfolio evidence that works:** automation built **inside your current job** with measured impact (hours saved, users) is the strongest. Next best: a deployed tool with real integrations and messy data plus a written case study, then a live demo. Palantir's free Learn courses and paid Associate certifications (Data Engineer, App Developer, new **AI Engineer** exam from Aug 3, 2026; open-book multiple choice) are cheap but **weak signals**. Job ads treat them as filters for experienced Foundry contractors ([Palantir community](https://community.palantir.com/t/palantir-certifications-are-getting-a-refresh-with-a-brand-new-ai-engineer-exam-launching-3-august/7022)).

---

## 8. How a PE / finance background maps

**Advantages (lead with these)**
- **Decomposition and structured problem solving (9/10):** this is exactly the Palantir decomposition and customer-case skill, and the hardest round for CS grads.
- **Excel 9/10 → data modelling:** entities, keys, lookups and scenario models map to SQL tables, joins and Palantir's ontology. Financial models are dataflow programs.
- **Customer and executive fluency:** PE people talk ROI, KPIs and value-creation plans, the language FDE buyers use. Public speaking (7) helps in presentations and take-home defences.
- **Domain:** portfolio-company operations (pricing, procurement, supply chain, finance ops, reporting) are common FDE deployment targets. **Finance is now an explicit FDE vertical.** Anthropic co-founded an AI services firm with Blackstone, H&F and Goldman Sachs that embeds engineers in PE portfolio companies ([Goldman Sachs AM, May 2026](https://am.gs.com/en-int/advisors/news/press-release/2026/anthropic-partners-with-blackstone-hf-and-goldman-sachs-ai-services)), and it lists FS technical-deployment and PE-partnership roles ([General Catalyst mirror](https://jobs.generalcatalyst.com/companies/anthropic/jobs/92256471-manager-technical-deployment-financial-services)). OpenAI has vertical FDE teams (legal, healthcare).
- **AI tools (7):** already a heavy LLM user, so the learner has a head start on prompt and agent design.

**Gaps (the critical path)**
- **Coding without AI** (Python/SQL currently AI-dependent): screens and debugging rounds assume unaided fluency.
- **CS fundamentals:** data structures, complexity, recursion and graphs at LeetCode-medium level.
- **Software engineering:** Git workflows (6 → needs PRs and branching), testing, HTTP/APIs, Docker, deployment, reading large unfamiliar codebases.
- **Statistics (4) and ML:** needed for evals and data roles. Lower priority for the Palantir and startup FDE tracks.
- **Credentials and eligibility:** UK roles need visa sponsorship post-Brexit (Palantir UK appears on sponsor-licence lists, not confirmed per role). Avoid UK/US Government variants that need clearance. New-grad roles need a graduation date inside the posting's window.

**Positioning statement (draft)**
> "I come from private equity, where I diagnosed operating problems in portfolio companies and built the models that drove decisions. I now build the software too: here are three deployed tools [pipeline / LLM extraction with evals / ops app] that solve real finance-ops problems, each with a write-up of what broke and how I fixed it. I want to be forward deployed because the hard part of software is the last mile inside a messy organisation, which is where I've worked."

Target order: **(1) Palantir Deployment Strategist, Vilnius/London** (uses strengths now); **(2) EU AI-startup FDE**, especially fintech or finance-workflow AI; **(3) Palantir FDSE New Grad / Northslope** if coding reaches the bar and the graduation window fits; **(4) Anthropic Associate, Applied AI** when a cohort opens; **(5) Anthropic/OpenAI FDE** after 2–4 years in roles 1–4.

---

## 9. Prep recommendations mapped to FIELDCRAFT skills

**Recommended FDE weights (for the app's rating and scheduling):**

| py | sql | data | algo | eng | ml | ai | strat |
|---|---|---|---|---|---|---|---|
| **0.20** | **0.10** | **0.08** | **0.10** | **0.20** | **0.05** | **0.15** | **0.12** |

_Rationale:_ Python and engineering (building, debugging, APIs, shipping) are what every loop tests and every job does. AI is near-universal in postings and central at labs and startups. Strategy (decomposition, customer case) decides offers. SQL/data are needed for the Palantir/Databricks family. Algorithms are a gate, not the job, and ML depth is rarely tested for junior FDE. Per-role weights are in the JSON (Palantir leans strat/algo/sql; Anthropic/startups lean ai/eng).

**Budget: ~6 h/week × 52 ≈ 300 h.** Suggested split, roughly proportional to weights and to the learner's gaps:

| Skill | ~Hours | Concrete targets (all coding AI-off unless stated) |
|---|---|---|
| **py** | 65 | CS50P core; 100–150 easy/medium problems in Python written cold; read and modify other people's code weekly |
| **eng** | 55 | Git branches/PRs; pytest; HTTP + `requests`; a FastAPI service; Docker; deploy one app; **8 debugging katas** on unfamiliar repos (Palantir re-engineering); 3 "paginated API aggregator" builds |
| **ai** | 45 | Claude API: tool use, structured output, an MCP server, a small agent, **an eval harness**, prompt-injection defence; one Claude Skill. AI-assisted coding allowed here, but you must be able to explain every line |
| **algo** | 30 | Hash maps, two pointers, stacks/queues, BFS/DFS, binary search, sorting, Big-O; timed OA simulations (3 tasks / 90 min) |
| **sql** | 30 | 40–60 problems: joins, GROUP BY/HAVING, windows, CTEs; model a PE KPI dataset in SQLite/Postgres |
| **strat** | 35 | **Weekly recorded 20–30 min decomposition reps** (hospital, supply chain, fund ops); 2 mock customer cases; motivation story; STAR bank of 8 PE stories with numbers |
| **data** | 25 | pandas cleaning of messy Excel/CSV; basic stats for evals (distributions, sampling, A/B basics) to lift statistics from 4 |
| **ml** | 15 | Concepts only: train/test split, overfitting, classification metrics, embeddings and retrieval. Enough to discuss RAG and evals |

**Three portfolio projects (finance-flavoured, each deployed, each with a 1–2 page write-up):**
1. **Portfolio KPI pipeline** (py, sql, data, eng): ingest messy monthly Excel/CSV packs from mock portfolio companies plus one paginated API, validate, load to Postgres, serve a small dashboard or API, with tests and Docker.
2. **Data-room / CIM extraction agent** (ai, eng, py): Claude with tools and structured output to extract deal terms from PDFs, an eval set with accuracy metrics, failure analysis and an injection test. An MCP server is optional.
3. **Ops decision app** (strat, eng, sql): a Palantir-style "ontology + workflow" mini-app (e.g. procurement exceptions queue) built from a decomposition write-up. Optionally rebuild it on Palantir's free Foundry Learn environment for Palantir and Northslope applications.

---

## 10. The 5 highest-leverage moves for this learner

1. **Make AI-off Python and SQL the critical path.** 3 of 6 weekly hours in months 1–6 go to cold coding, OA simulations and SQL. Every junior FDE screen gates on this, and it is the learner's weakest area.
2. **Weekly recorded decomposition reps plus a sharp "why forward deployed" story.** This is the cheapest way to turn the learner's 9/10 problem solving into the round that eliminates most candidates, and the core of Palantir Deployment Strategist interviews too.
3. **Ship 2–3 finance-domain projects with write-ups, at least one Claude agent with evals.** Ideally automate something real at the PE job (with permission and no confidential data) and quantify hours saved. This is the strongest evidence a non-CS candidate can show.
4. **Train the Palantir-specific formats:** debugging unfamiliar repos (re-engineering), learning a new API in 45 minutes (learning round), and paginated-API OA tasks. Few prep plans cover these, yet they appear in Palantir, Databricks and partner loops.
5. **Apply in waves, nearest door first.** Palantir Deployment Strategist in Vilnius (months 4–6), then EU AI-startup and Palantir-partner FDE roles plus Palantir FDSE NG if the graduation window fits (months 8–12). Watch for the Anthropic Associate, Applied AI cohort and apply immediately. Use referrals: the Palantir and WSO threads suggest warm LinkedIn outreach works.

---

## 11. Confidence and what I couldn't verify

**Method limits**
- **No full-page reads.** The fetch tool could not resolve external hosts from this environment (fortune.com, jobs.lever.co, fourweekmba.com all failed). Everything comes from **web-search result summaries** of postings, guides and reports. Where a snippet was ambiguous I said so. Reading the linked pages directly would sharpen several details.
- **The search budget ran out** (shared limit of 200 per turn) before a few final checks, e.g. Anthropic's "Applied AI Engineer, Beneficial Deployments" 2+ yr bar, which appears in one summary only.

**High confidence**
- FDE demand growth, company concentration, and the dominance of mid/senior postings.
- Palantir FDSE NG existence in London, US NG base $135–145k, 25–50% travel, the decomposition/learning/re-engineering round types.
- Anthropic and OpenAI FDE roles require 4+ / 5+ years. Anthropic's current candidate AI guidance.
- Palantir has FDSE and Deployment Strategist postings in Vilnius (2026).

**Medium confidence**
- Palantir OA composition (coding + easy SQL + medium API task). Consistent across reports, but mostly from 2023–2025.
- Anthropic and OpenAI loop structures (prep sites disagree on stage counts; no official loop published).
- Google FDE II "1 year Python" (Dublin snippet only). Anthropic London £225–255k (listed under Sales; may be OTE).
- Anthropic Associate, Applied AI program details (requirements and pay not on the official snippet; cohort timing unknown).

**Low confidence / unverified**
- **London and Vilnius FDSE pay**: not published anywhere found. The Blind "£111k + RSU" figure is ~6 years old (**>2 years, flag**). The levels.fyi London DS L2 £88k is a proxy for a different role.
- **Palantir's "no AI" rule**: widely reported by prep sites, disputed by one, unconfirmed by Palantir.
- **Requirement tally in 3b**: my approximate count from snippets, not a systematic dataset.
- **Interview reports older than ~2 years:** a 2018 re-engineering report (IntelliJ project) and 2017/2022 London Glassdoor reviews. They were used only for format colour, and 2024–2026 reports were preferred.
- Findem's "50% of US FDEs work at Palantir" (date unclear, likely ≤2025). Pragmatic Engineer "4x" (≈2025).
- No data was found on the share of FDEs without CS degrees, and no first-person PE → FDE transition story.
- Anduril, Helsing and Mistral defence roles: titles verified, but junior suitability is unclear and clearance/language requirements limit them.
- Northslope London pay and visa sponsorship, and its interview loop, are undocumented.

**Prep-site caveat:** Exponent, Educative, DesignGurus, Prepfully and similar sites sell prep. Their loop descriptions are useful but commercially motivated. Candidate reports (Glassdoor, Blind, 1point3acres) are self-selected and small-sample.
