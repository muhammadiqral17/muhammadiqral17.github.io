## Quick overview

- **Stack**: Laravel backend + Inertia + React (v19) + TypeScript + Vite + TailwindCSS.
- **UI libraries**: `shadcn/ui`, `radix-ui`, `lucide-react`. See `package.json` for exact deps.

## What an AI coding agent should know first

- The app uses server-side Laravel controllers to return Inertia pages. Frontend pages live under `resources/js/pages/` and are rendered by Inertia controllers in `app/Http/Controllers/`.
- Models and data structures live in `app/Models/` (e.g. `Balita.php`, `RiwayatKesehatan.php`). Database migrations are in `database/migrations/`.
- Vite is the dev server/build tool; scripts are in `package.json` (`dev`, `build`, `build:ssr`).

## Important files & directories (quick reference)

- `resources/js/pages/` — Inertia React pages (primary place to change UI/UX).
- `resources/js/components/` — shared React components (buttons, tables, modals, forms).
- `app/Http/Controllers/` — Laravel controllers that return Inertia pages.
- `app/Models/` — Eloquent models representing domain data.
- `routes/web.php` — web routes (map controllers to URLs).
- `vite.config.ts`, `tsconfig.json` — build & TS configuration.
- `phpunit.xml` and `tests/` — backend test config and tests.

## Build / run / test commands

- Install deps: `npm install`.
- Dev frontend: `npm run dev` (starts Vite dev server).
- Build frontend: `npm run build` (Vite build).
- Format: `npm run format`; lint: `npm run lint`; typecheck: `npm run types`.
- Run PHP tests: use your local PHP/Composer/phpunit setup; tests are in `tests/` and `phpunit.xml` is configured.

## Project-specific conventions & patterns

- Inertia prop flow: controllers populate data and pass to React pages via Inertia, so prefer reading the controller that renders a page to understand props and actions.
- Keep Inertia pages focused on composition (layout, table, lists) and move form logic into small components under `components/`.
- Styling: Tailwind utility classes are used; the project also uses `shadcn/ui` patterns (variants + `class-variance-authority`). Match existing utility patterns.
- Use `resources/js/pages/<Resource>/Index.tsx` for list pages, and create sibling files for forms/details (see concrete example below).

## Concrete example: splitting `Balita-index.tsx` (where to extract create/edit/show)

- Keep `Balita-index.tsx` as the list view and table of records only (data table, filters, pagination).
- Extract a reusable form component for both create and edit into `resources/js/pages/Balita/BalitaForm.tsx`.
  - Props: `initialValues`, `onSubmit`, `mode: 'create'|'edit'`.
  - Use existing shadcn/radix form fields and Tailwind styling.
- Extract a read-only detail view into `resources/js/pages/Balita/BalitaShow.tsx` (used for modal or route `/balita/:id`).
  - Props: `record` or fetch internally using `Inertia.visit`/`usePage().props` as needed.
- Keep modal and button wiring in `Balita-index.tsx` only (open modal -> render `BalitaForm` or `BalitaShow`), so index controls visibility but not the form internals.

Example minimal shape:

```tsx
// resources/js/pages/Balita/Balita-index.tsx  (list + modal control)
// resources/js/pages/Balita/BalitaForm.tsx   (create/edit form)
// resources/js/pages/Balita/BalitaShow.tsx   (read-only details)
```

## Notes on integration points

- When implementing edits, preserve backend routes and controller actions; controllers often accept `request->validate` and return `redirect` or `Inertia::render`.
- Use Inertia actions (e.g. `Inertia.post`, `Inertia.put`, or form submits via `@inertiajs/react`) to keep navigation consistent.

## UX suggestions (without changing routes/structure)

- Improve visual hierarchy by wrapping lists in a centered `container` with `max-w-7xl mx-auto` and using `grid` or cards for each record.
- Use `shadcn` button variants and `lucide-react` icons for consistent look.
- Keep accessibility: ensure forms have proper labels (`radix`/`shadcn` components help).

## If you modify files

- Do not change server route names or controller method signatures unless you update all callers. Frontend expects specific Inertia props.
- Run `npm run types` and `npm run lint` before submitting larger changes.

## When you need more info

- To understand a page, open the Laravel controller in `app/Http/Controllers/` that returns the Inertia page — it shows exactly which props the React page receives.
- If a page fetches additional data client-side, search `resources/js/**` for `Inertia` or `axios` usage.

---
If you want, I can now:

- (A) Create this file in the repo (I will add it),
- (B) Open `resources/js/pages/Balita/Balita-index.tsx` and annotate the exact lines to extract to `BalitaForm.tsx` and `BalitaShow.tsx`, or
- (C) Implement a small UI refresh for `Balita-index.tsx` (styling only) keeping structure.

Tell me which option you prefer.
