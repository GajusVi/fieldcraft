# Feature modules: integration contract

FIELDCRAFT is a no-build static PWA. Scripts load in this order (index.html):
`curriculum.js` → inline core script → `items.js` → `path.js` → `rating.js` → `data/roles.js` → `career.js` → `interview.js` → `drive.js` → `fx.js`.
All are classic scripts sharing one global scope. `fx.js` runs last and calls `render()`.

## Rules for a module file (career.js, interview.js, …)
- Self-contained. Do not edit other files. Prefix every top-level name with the module's prefix (`job…` for career.js, `iv…` for interview.js) to avoid collisions. Never redeclare an existing global.
- Register views: `VIEWS.name = fn; VIEW_NAV.name = 'jobs';` (VIEW_NAV says which bottom-nav tab lights up). Navigate with `nav('name')`. A view renders by setting `app.innerHTML`.
- State: keep it under your own key on `S` (`S.career`, `S.iv`), initialised lazily (`function jobInit(){ S.career = S.career || {...} }`), JSON-serialisable. Call `save()` after changes and `render()` to redraw. Never touch `S.version`.
- CSS: reuse existing classes first. Add new CSS once by injecting a `<style id="job-css">` (or `iv-css`) into `document.head`, with prefixed class names.
- Inline handlers (`onclick="jobX(3)"`) are the house style. Escape all user text with `esc()`.
- Mobile first: it's mainly used on a phone. Keep screens short, use `<details>` for depth, put one obvious primary action per screen.

## Cross-module hooks (each optional: always guard with `typeof fn === 'function'`)
- `ROLES` (data/roles.js): 17 researched junior roles `{id,title,company,track:'ds'|'fde',level,where[],pay,summary,does[],musts[],signals[],loop[{stage,what,prep}],weights{8 skills},fit,sources[{t,u}]}`.
- career.js → `jobHQCard()` (HTML for HQ), `jobGateItems()` → `[{k,label,ok,detail,go}]` job-search assets for the readiness gate (`go` = view name for `nav()`).
- interview.js → `ivSummary()` → `{title, sub, dcomp:{reps,r,rd}, stories:{n,ready}, mocks:{n,last}, cases:{done}, learn:{done}, gate:[{k,label,ok,detail,go}]}`.
- drive.js → `drHQ()` (status block at the top of HQ), `drReady(target)` (overall apply-readiness), view `ready` ("Ready to apply?").
- home() renders `drHQ()` first, then the next action, then `jobHQCard()`.

## Globals you can use
- Core: `S`, `save()`, `esc(t)`, `render()`, `nav(t)`, `app` (main element), `tab`, `localDay()` ('YYYY-MM-DD'), `download(name, data, type)`.
- Path: `WEEKS` (26 modules: t, goal, check, cards…), `PHASES`, `PROJECTS` (t, brief, must, story…), `curWeek()`, `weekPassed(n)`, `shipped(p)`, `ps(p)` (project state: repo, story, shipped…), `words(t)`, `fmtDate(d)`, `link(label, url)`, `openProject(p)`, `openWeek(n)`.
- Ratings: `SKILLS` {py, sql, data, algo, eng, ml, ai, strat}, `TARGETS` {ds, fde}, `cur(sk)` → {r, rd}, `composite(target)` → {est, cons, unc}, `rank()`, `md(text)` (markdown-lite → HTML), `startArena()`, `startExam(n)`.
- AI (only when the learner has saved a key; check `aiOn()` first and offer a non-AI fallback):
  `aiJSON(system, userTextOrMessages, jsonSchema, {effort, max_tokens})` → parsed object (structured outputs);
  `aiChat(system, messages, {effort, max_tokens})` → reply text (multi-turn, messages = [{role:'user'|'assistant', content}]);
  `aiGrade(task, answer, rubricArray, modelAnswer)` → {s 0–1, criteria:[{met, note}], feedback}.
  Schemas must use `additionalProperties:false` and list `required` fields.
- Feel: `gain(xp, {el})` (awards XP with float and sound), `toast(msg)`, `SFX.tap|check|good(combo)|bad|reveal|fanfare()`, `confetti()`, `icon(name, size)`, `ring(fraction, size, stroke)`.

## Existing CSS classes
panel, hero, eyebrow, muted, small, mono, tag (ok, warn), chip, pill, seg (button group, `.on`), wrap, stack, row, split, grid, stat, mini, meter (`<div class="meter"><i style="width:40%">`), feedback (bad), option (good, bad), primary, wide, danger, code (textarea), res, day/node/label (list rows), clean (ul), scroll (table wrapper), center, big-num, answer-in.
Colours: `--bg #0A0B0D`, `--bg2`, `--line`, `--muted`, `--sig #D4FF4A` (volt: primary action, progress, gains only), `--sig2 #FFB341` (amber: caution, rewards), `--ok` (= volt), `--bad #FF5A5A` (loss, danger). Fonts: `--sans` (Archivo: headings, figures), `--mono` (JetBrains Mono: labels), `--serif` (Source Serif 4: reading text). Overlays: `overlay(html, {tone:'danger', full, button, dismiss, sticky, onclose})` returns the element.

## Testing
`cd /home/user/fieldcraft && python3 -m http.server <your unique port>`, then drive it with Playwright (`require('playwright')`, chromium.launch()). The core app is being refactored at the same time as you work. If a core view throws, test your module through `nav('<your view>')` from `page.evaluate`, or with a small harness page in your scratch directory that loads the same scripts. Check that the console has no errors.
