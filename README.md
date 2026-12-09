# 🔪 ScalpelQuest

A mobile-first, gamified MCQ trainer for **NEET SS (Surgical Group)**: think Duolingo meets the OR.

**Play:** https://risgpta.github.io/scalpelquest/

## Features
- **9 subjects:** Pediatric Surgery, Neurosurgery, CTVS, Plastic Surgery, Urology, Oncology, Gastrosurgery, General Surgery, Trauma & Burns
- **45 clinical-vignette MCQs** (5 per subject), with options shuffled every attempt
- **Quiz setup:** 10/20/30/40 questions · 20–40 min timer · Grand Mock or chosen subjects
- **Arcade / Learning mode:** instant feedback, explanations, inline SVG diagrams, Knowledge Brownies, lifelines (50:50, Consult Attending, Freeze Timer), streak multipliers, XP
- **NEET SS Simulation mode:** +4 / −1 / 0 marking, strict timer, question palette, mark-for-review, full review at the end
- **Operative Report:** score, accuracy, avg time, XP, specialty breakdown, filterable review, one-tap *Retry wrong answers*
- **Progression:** Intern → Junior Resident → Senior Resident → Fellow → Attending → Chief of Surgery
- **45 diagrams:** anatomical schematics, algorithms, staging tables and timelines (open `#diagrams` to browse them all)
- Dark "scrub monitor" theme + light mode · bookmarks · day streak · `localStorage` persistence
- **Custom JSON import** (Settings) for larger question banks

## Tech
Vite · React 18 · TypeScript · Tailwind CSS v4 · Framer Motion · Lucide · Zustand (persisted)

```bash
npm install
npm run dev      # local dev
npm run build    # type-check + production build
```

Deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Importing questions
Settings → *Custom JSON import* accepts an array of objects matching `src/types/quiz.ts` (`Question`).
`diagramType` may be any built-in diagram key; unknown keys render a generic concept card.

> Study aid only. Content is summarised from standard texts and guidelines; verify it against current primary sources. Not for clinical decision-making.
