# 🔪 ScalpelQuest

A mobile-first, gamified MCQ trainer for **NEET SS (Surgical Group)**: think Duolingo meets the OR.

**Play:** https://risgpta.github.io/scalpelquest/

## Features
- **9 subjects:** Pediatric Surgery, Neurosurgery, CTVS, Plastic Surgery, Urology, Oncology, Gastrosurgery, General Surgery, Trauma & Burns
- **253 clinical-vignette MCQs** (46 each in Pediatric and Plastic Surgery, 40 each in Urology and Gastrosurgery; 16–17 in the other subjects), with options shuffled every attempt
- **Quiz setup:** 10/20/30/40 questions · 20–40 min timer · Grand Mock or chosen subjects
- **NEET SS Simulation (the only mode):** +4 / −1 / 0 marking, strict timer, question palette, mark-for-review, full review at the end with explanations, inline SVG diagrams and Knowledge Brownies
- **Operative Report:** score, accuracy, avg time, XP, specialty breakdown, filterable review, one-tap *Retry wrong answers*
- **Progression:** Intern → Junior Resident → Senior Resident → Fellow → Attending → Chief of Surgery
- **249 diagrams:** anatomical schematics, algorithms, staging tables and timelines (open `#diagrams` to browse them all)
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
