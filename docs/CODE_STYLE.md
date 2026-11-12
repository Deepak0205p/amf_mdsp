# Code Style & Conventions

## 1. Principles
- **Single Source of Truth:** Business logic, persistence, RBAC guards, and data types live in `packages/core` (`@amberflow/core`). Next.js route handlers in `website/frontend` and `website/portal` are thin HTTP adapters.
- **Unified Visual Vocabulary:** Use the Warm Editorial Cream & Orange tokens (`#F8EEE8`, `#FDF8F5`, `#F9E2E1`, `#333333`, `#FF5400`) and font families (`font-nichrome`, `font-montreal`, `font-mono tabular-nums`) everywhere. Never introduce dark-mode (`#09090b`) screens.
- **Single Responsibility & Modularity:** Keep UI modals, drawers, and domain tabs in dedicated components rather than monolithic files.
- **Zero Dead Code:** Do not leave unused components, orphan scripts, or commented-out blocks in the repository.

## 2. Naming Conventions
- **React Components:** PascalCase filenames and exports (`DashboardHeader.tsx`, `SignatureModal.tsx`).
- **Functions & Variables:** camelCase (`calculateProposalTotals`, `redactProjectForEmployee`).
- **Constants:** UPPER_SNAKE_CASE (`POLL_INTERVAL_MS`, `SERVICE_OPTIONS`).
- **Types & Interfaces:** PascalCase (`Proposal`, `Task`, `StudioDocument`).
- **API Routes:** Next.js App Router convention (`src/app/api/<resource>/route.ts`).

## 3. Folder Structure & Imports
- Import shared server logic via `@amberflow/core/<module>/<file>` (e.g., `import { checkRole } from '@amberflow/core/auth/guards'`).
- Client components must only import client-safe type/utility modules (`@amberflow/core/projects/types`), never server-only store modules that depend on `fs` or `firebase-admin`.
- Use `@/*` path alias for app-local imports within `website/frontend/src/*` and `website/portal/src/*`.

## 4. Error Handling
- API routes wrap handlers in `try / catch`, returning structured JSON (`NextResponse.json({ error: message }, { status })`).
- Client views render explicit inline error banners with a functional retry action; never use `window.alert` or `window.confirm`.

## 5. Comments
- Document *why* non-obvious architectural decisions exist (such as per-request lock verification or monorepo root `.data` resolution).

## 6. Tooling
- **Type Checking:** TypeScript 5.9 (`strict: true`, `tsc --noEmit`).
- **Linter:** ESLint 9 (`eslint.config.mjs` with `eslint-config-next/core-web-vitals` and `eslint-config-next/typescript`).
- **Unit Testing:** Node built-in test runner executed via `npx --yes tsx --test`.
