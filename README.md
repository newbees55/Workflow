# OP Workspace

Personal project and Operating Procedure (OP) tracker. Local-first: all data lives in your browser's IndexedDB. No backend.

## Status

| Phase | Scope | State |
|---|---|---|
| 1 | Setup, design system, layout, dashboard, projects, platforms, OPs | Written |
| 2 | Per-project workflows, review cycles, progress engine | Mostly written (workflow editor with drag-and-drop, review cycles, progress calc). **Comment tracker and revision history: not yet** |
| 3 | Calendar / work log, tasks, notes | Not started (pages show a notice) |
| 4 | Reports, JSON backup/restore, full settings | Demo data and clear-all done. **Reports and backup/restore: not yet** |
| 5 | Testing and polish | Not started |

The code has **not been compiled or run yet** (the build environment had no network for `npm install`). Expect to fix a few small type errors on first `npm run build`.

## Setup

```bash
npm install
npm run dev        # http://localhost:5173
```

## Commands

```bash
npm run dev        # dev server
npm run typecheck  # TypeScript check only
npm run build      # type-check + production build into dist/
npm run preview    # serve the production build
```

## Deploy (GitHub + Vercel)

```bash
git init && git add . && git commit -m "OP Workspace"
git branch -M main
git remote add origin https://github.com/<you>/op-workspace.git
git push -u origin main
```

In Vercel: **Add New → Project → import the repo**. Framework preset **Vite**, build `npm run build`, output `dist`. `vercel.json` already rewrites all routes to `index.html` so deep links work.

## Local database and backups

- Storage: IndexedDB via Dexie (database `op-workspace`). Data survives refresh and restarts.
- Schema versions live in `src/database/migrations.ts`. To change the schema, add `db.version(2).stores(...)` and keep version 1.
- Data is per browser, per device. **It does not sync between PC and phone**, and clearing site data erases it.
- GitHub/Vercel only host the app code, never your data.
- Do not store confidential company documents or credentials.
- JSON export/import is planned for Phase 4; until then, there is no way to move data between devices.

## Structure

```
src/
  components/ ui, layout, projects, platforms, operating-procedures, workflow, shared
  pages/      Dashboard, Projects, ProjectDetails, PlatformDetails, OPDetails, Settings, ...
  database/   db.ts, schema.ts, migrations.ts
  store/      projectStore, opStore, uiStore (Zustand)
  utils/      progress.ts (progress engine), demoData.ts, constants.ts
```

## Progress rules

OP progress = completed milestones ÷ total milestones. A milestone is complete per its rule (default: its final review cycle is Accepted/Completed). Milestones count strictly in order: a later milestone is never counted while an earlier one is incomplete.
