# FIELDCRAFT

A mobile-first training app (PWA) for going from finance/PE to a junior **Forward Deployed Engineer** or **Deployment Strategist** role in about 26 weeks.

- **The full curriculum:** [CURRICULUM.md](CURRICULUM.md), with week-by-week university resources, projects and checkpoints.
- **App:** open the GitHub Pages URL, then add it to your home screen.

## What's inside
- **Path:** 26 mastery-gated weeks across 5 phases. Each week runs pretest, learn, practice, kata, field ops, explain it, then a closed-book checkpoint (80% to pass).
- **Review:** about 200 recall cards on an FSRS-style spaced-repetition schedule, interleaved across topics, plus the original scenario drill.
- **Build:** 8 projects with must-haves, stretch goals, a rubric and an interview story. A week with a project due can't pass until that project ships.
- **Lab:** run Python (Pyodide) and SQL (sql.js) in the browser. This needs an internet connection the first time.

## Files
`index.html` (app shell and original missions), `curriculum.js` (all curriculum data), `path.js` (path, review and projects engine), `fx.js` (sound, motion, levels, streaks), `fonts/`, `sw.js` (offline cache), `manifest.webmanifest`, icons.

Progress is stored in your browser only. Use Profile → Export progress for backups and when switching devices.

## Feel
Synthesised sound effects (WebAudio, no audio files), haptics on Android, a daily XP target with a quota ring, levels, combo multipliers and occasional critical hits in recall, streak shields (one is earned per 7-day streak, up to 2 banked; each covers one missed day), and confetti for milestones. Sound and haptics can be switched off in Profile. Animations respect the reduced-motion setting.

Fonts: Archivo and JetBrains Mono (SIL Open Font License), self-hosted in `fonts/`.
