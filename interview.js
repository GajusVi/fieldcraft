/* FIELDCRAFT interview prep (skeleton; full module being written). */
function ivInit() { S.iv = S.iv || { cases: {}, stories: [], learn: {}, mocks: [], reps: 0 }; return S.iv; }
function ivSummary() { ivInit(); return { title: 'Interview prep', sub: 'Decomposition, stories, mocks, learning rounds' }; }
VIEWS.interview = function () { ivInit(); app.innerHTML = '<section class="panel hero"><div class="eyebrow">Interview prep</div><h1>Interview</h1><p class="muted">Loading…</p></section>'; };
VIEW_NAV.interview = 'jobs';
