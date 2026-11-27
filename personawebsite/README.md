# Joshua Hanif — Portfolio

Personal portfolio at **https://jhaniff.github.io/Portfolio**, built with React (Create React App),
styled-components, and Framer Motion.

## Highlights

- **Test-runner hero**: an animated `npx playwright test joshua.spec.ts` run whose "tests" are resume highlights.
- **Command palette**: `Ctrl/⌘ + K` or `/` jumps to any section, case study, or action.
- **Interactive terminal**: a tiny shell (`help`, `projects`, `npm test`, `sudo hire-joshua`, and more) with
  history and tab completion.
- **`git log` experience timeline**, an animated **AI test-triage workflow** diagram, and a skill explorer that
  shows where each tool was used.
- Web resume at `/resume` (printable), case studies under `/portfolio/*`, and a custom 404.

## Editing content

All copy comes from `src/data.js`, which mirrors the PDF resume. To update the downloadable resume, replace
`public/HanifResume.pdf` (it downloads as `Joshua-Hanif-Resume.pdf`).

## Scripts

```bash
npm start        # dev server at http://localhost:3000/Portfolio
npm run build    # production build (also copies index.html → 404.html for SPA routing on GitHub Pages)
npm run deploy   # build and publish ./build to the gh-pages branch
```
