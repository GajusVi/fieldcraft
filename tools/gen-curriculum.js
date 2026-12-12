// Generate CURRICULUM.md from curriculum.js (and items/*.json for item counts).
// usage: node tools/gen-curriculum.js   (run from the repo root)
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..'), ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'curriculum.js'), 'utf8') + ';this.D={PHASES,WEEKS,PROJECTS,RUBRIC,METHOD,SESSIONS}', ctx);
const { PHASES, WEEKS, PROJECTS, METHOD, SESSIONS } = ctx.D;
const items = fs.readdirSync(path.join(root, 'items')).filter(f => /^m\d\d\.json$/.test(f)).flatMap(f => JSON.parse(fs.readFileSync(path.join(root, 'items', f), 'utf8')));
const per = {}; items.forEach(i => per[i.m] = (per[i.m] || 0) + 1);
const o = [], L = s => o.push(s), lk = ([l, u, h]) => `- ${u ? `[${l}](${u})` : `**${l}**`}: ${h}`;
L('# FIELDCRAFT: a 12-month path to junior Deployment Strategist / FDE\n');
L('_Generated from `curriculum.js` and `items/`, the same data the app uses. Edit those, not this file._\n');
L('**About 6 focused hours a week (~310 hours in total).** There are 26 modules of two weeks each. A module is six sessions of about two hours, three a week, plus about 10 minutes of phone recall on most days. Modules 1–12 make you job-ready for analyst-engineer and junior deployment roles by month 6. Modules 13–26 add CS depth, ML, applied AI, system design and the interview loop. Every area is covered at about half depth; each module lists optional deeper resources.\n');
L('## How progress is measured\n');
L(`- **Auto-graded checkpoint exams.** Each module ends with an exam drawn from a bank of rated items (${items.length} items in total). Python runs against hidden tests in the browser, SQL is compared with a reference query, and other answers are checked exactly. You need 80% to pass (75% on mixed review modules). A failed attempt locks retakes for 8 hours.`);
L('- **Glicko-2 skill ratings.** Every graded answer updates a rating with an uncertainty band for one of eight skills (Python, SQL, data analysis, algorithms, engineering, ML, applied AI, deployment strategy). These blend into Deployment Strategist and FDE readiness scores, measured against a junior bar of 1500.');
L('- **Arena.** Adaptive rated practice that picks items just above your level, weighted toward weak skills. An item only counts toward your rating once every 30 days.');
L('- **Verified projects.** A project ships only when its public GitHub repo passes an automated check: commits, README, test count, CI and Docker where relevant, and no committed secrets.\n');
L('## Method\n'); METHOD.forEach(([t, d]) => L(`- **${t}.** ${d}`));
L('\n## The six sessions of a module\n'); SESSIONS.forEach(([t, d]) => L(`- **${t}:** ${d}`));
PHASES.forEach((ph, pi) => {
  L(`\n## Phase ${pi + 1}: ${ph.t} (Modules ${ph.weeks[0] + 1}–${ph.weeks[1] + 1})\n\n_${ph.sub}_\n`);
  for (let n = ph.weeks[0]; n <= ph.weeks[1]; n++) {
    const w = WEEKS[n]; L(`### Module ${n + 1}: ${w.t}\n`);
    L(`**Goal:** ${w.goal}  \n**Why it matters:** ${w.why}\n`);
    L('**Core learning**\n'); w.learn.forEach(x => L(lk(x)));
    if (w.deep && w.deep.length) { L('\n**Go deeper (optional)**\n'); w.deep.forEach(x => L(lk(x))); }
    L('\n**Practice**\n'); w.practice.forEach(p => L(`- ${p}`)); L(`\n**Kata:** ${w.kata}\n`);
    if (w.dcomp) L(`**Decomposition rep:** ${w.dcomp}\n`); L(`**Explain it:** ${w.explain}\n`);
    const pd = PROJECTS.findIndex(p => p.week === n), po = PROJECTS.findIndex(p => p.open === n);
    if (po >= 0) L(`**Project ${po + 1} opens:** ${PROJECTS[po].t}\n`); if (pd >= 0) L(`**Project ${pd + 1} due:** ${PROJECTS[pd].t} (the module can't pass until it ships)\n`);
    L(`**Checkpoint exam** (${w.mixed ? 'mixed review, 75%' : `${per[n] || 0} rated items in the bank, 80%`}). Can-do objectives:\n`); w.check.forEach(c => L(`- ${c}`)); L(`\n_${w.cards.length} recall cards in the app._\n`);
  }
});
L('\n## Projects\n'); L('Every project ships as a public GitHub repo with an interview story, and the app verifies the repo automatically. The first projects are PE-flavoured, the later ones deliberately broader.\n');
PROJECTS.forEach((p, i) => {
  const v = p.verify || {}; L(`### Project ${i + 1}: ${p.t}`); L(`_${p.skills} · opens Module ${p.open + 1}, due Module ${p.week + 1}_\n`); L(p.brief + '\n');
  L('**Must-haves**\n'); p.must.forEach(m => L(`- [ ] ${m}`)); L('\n**Stretch goals**\n'); p.stretch.forEach(m => L(`- ${m}`));
  L(`\n**Automated check:** ${[v.commits && `${v.commits}+ commits`, v.readme && `README ${v.readme}+ characters`, v.tests && `${v.tests}+ tests`, v.workflows && `${v.workflows}+ exported n8n workflows`, v.ci && 'CI workflow', v.docker && 'Dockerfile', v.deps && 'dependency file', v.envExample && '.env.example', 'no committed secrets'].filter(Boolean).join(', ')}.  \n**Interview story:** ${p.story}\n`);
});
fs.writeFileSync(path.join(root, 'CURRICULUM.md'), o.join('\n')); console.log('CURRICULUM.md lines', o.length);
