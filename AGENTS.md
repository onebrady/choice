# Repository Guidelines

## Project Structure & Module Organization
This Next.js Webflow Cloud project keeps app code under `src`. The `src/app` directory hosts the App Router entrypoints (`layout.tsx`, `page.tsx`) and global styles (`globals.css`). Webflow DevLink exports live in `src/devlink` with generated `.js` and `.d.ts` pairs; avoid manual edits and wrap any extensions in adjacent files. Static assets belong in `public/`, and framework configuration sits at the root (e.g., `next.config.ts`, `tsconfig.json`, `eslint.config.mjs`, `open-next.config.ts`). Deploy metadata is tracked in `webflow.json` and `wrangler.json`.

## Build, Test, and Development Commands
Run `npm run dev` for the local Next.js server at http://localhost:3000. Use `npm run build` to produce the production bundle, and `npm run start` to serve that bundle for smoke checks. Lint TypeScript and React code with `npm run lint`. For Webflow Cloud, deploy with `npm run deploy`, or stage a Workers preview via `npm run preview`. Regenerate Cloudflare environment typings after bindings change with `npm run cf-typegen`.

## Coding Style & Naming Conventions
TypeScript and modern React patterns are the default; prefer functional components and server/client boundaries provided by the App Router. Follow Next.js conventions for file-based routing and keep component files PascalCase (e.g., `Header.tsx`) with co-located CSS modules when styling is component-specific. Generated DevLink files should remain untouched; extend behavior in wrapper components under `src/app` or sibling files. Run `npm run lint` before opening a PR to catch formatting and import issues; adhere to ESLint feedback instead of manual overrides.

## Testing Guidelines
This snapshot does not ship automated tests yet. When adding coverage, place React unit tests under `src/__tests__` or close to the component with a `.test.tsx` suffix, and run them through the tool of choice (e.g., Vitest + Testing Library) added to `package.json`. Ensure mock data reflects DevLink-provided props and keep fixtures in `src/devlink/__mocks__`. Document new test commands in `package.json` and include them in PR notes.

## Commit & Pull Request Guidelines
Git history is unavailable in this export—use Conventional Commits (`feat:`, `fix:`, `chore:`) to maintain clarity going forward. Each PR should describe the change, list manual verification (lint/build/deploy), and link the related Webflow issue. Include relevant screenshots or Loom clips when UI changes touch `src/app` routes or DevLink components, and note any Cloudflare bindings updates so reviewers can rerun `npm run cf-typegen`.
