# Adding a subject

The site is a Vite multi-page application. The archive home is `index.html`; each subject is a separate HTML entry under `subjects/<slug>/index.html`. Vite discovers these subject pages automatically during build. No client-side router or single-page fallback is used.

## Add a subject

1. Create `subjects/<slug>/index.html` and mount that subject's entry module.
2. Create `src/subjects/<slug>/main.jsx` as its React entry point.
3. Keep the subject's page component, data, and styles inside `src/subjects/<slug>/`.
4. Add one metadata record to `src/subjects.js` with its title, URL, exam mode, and status.
5. Implement the study flow to match its actual exam format. Essay subjects can use structure-led Active Recall; multiple-choice subjects can use answer selection, explanations, scoring, and incorrect-answer review.
6. Add tests for the new page entry and its subject module, then run `npm test` and `npm run build`.

## Current subject

- Philosophy: `/subjects/philosophy/`
- Entry: `src/subjects/philosophy/main.jsx`
- UI: `src/subjects/philosophy/App.jsx`
- Question bank: `src/subjects/philosophy/data.js`
- Styles: `src/subjects/philosophy/style.css`
- Exam mode: essay / Active Recall

Subject modules should own their own question bank, progress namespace, page UI, and study mode. Shared platform-level UI belongs outside the subject folders. Do not add placeholder subjects before the learner needs them.
