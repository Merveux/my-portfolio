# Repository Guidelines

## Project Structure & Module Organization
This repository is a Vite + React application. Main source files live in `src/`: `main.jsx` bootstraps React, `App.jsx` contains the current single-page UI, and `index.css` / `App.css` hold global and component styling. Static assets belong in `public/` for direct serving or `src/assets/` when imported by components. A separate `myproject/` folder also exists with a TypeScript Vite scaffold; treat it as unrelated unless the task explicitly targets it.

## Build, Test, and Development Commands
- `npm install`: install dependencies.
- `npm run dev`: start the Vite dev server with hot reload.
- `npm run build`: create a production bundle in `dist/`.
- `npm run preview`: serve the built app locally for a final check.
- `npm run lint`: run ESLint on all `js` and `jsx` files.

Run commands from the repository root: `C:\Users\user\Desktop\new_react`.

## Coding Style & Naming Conventions
Use functional React components and ES modules. Follow the existing codebase style: 2-space indentation is acceptable, but keep formatting consistent within a file; prefer single quotes to match the Vite scaffold unless editing an area that already uses double quotes. Name components in `PascalCase`, hooks and variables in `camelCase`, and asset files in lowercase hyphenated form when practical. Keep components focused; move repeated UI data into arrays or helper modules before `App.jsx` grows further.

Linting is configured in `eslint.config.js` with `@eslint/js`, `react-hooks`, and `react-refresh`. Run `npm run lint` before opening a PR.

## Testing Guidelines
There is no test framework configured yet. Until one is added, treat `npm run lint` plus a manual browser check through `npm run dev` or `npm run preview` as the minimum verification bar. If you add tests, place them under `src/` alongside the component they cover and use a `*.test.jsx` naming pattern.

## Commit & Pull Request Guidelines
Git history is not available in this workspace snapshot, so no repository-specific commit convention can be verified. Use short, imperative commit messages such as `Add visitor counter error handling`. PRs should include a clear summary, note any UI or behavior changes, list verification steps, and attach screenshots for visible frontend updates.

## Security & Configuration Tips
Do not hardcode secrets in components. Any future API keys or environment-specific values should move to Vite environment variables (`.env`, exposed as `import.meta.env`) and be excluded from version control.
