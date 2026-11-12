# AI Coding Agent Instructions

## 1. Project Context
- **Project:** Amber Flow Studio Platform (`website/frontend`, `website/portal`, `packages/core`)
- **Purpose:** Dual-application digital agency showcase, client project/contract/invoice portal, and internal admin/employee operations suite.
- **Primary Users:** Prospective & Active Clients (`user`), Studio Delivery Staff (`employee`), and Studio Principals (`admin`).

## 2. Source of Truth
Before making significant changes, read the relevant documentation inside `/docs`:
- `docs/PRD.md` — Product requirements, user stories, and feature acceptance criteria (`F1`–`F12`).
- `docs/UX_FLOWS.md` — Step-by-step user journeys across public, client, employee, and admin views.
- `docs/DESIGN_SYSTEM.md` — Canonical **Warm Editorial Cream & Orange** visual system (`#F8EEE8`, `#FDF8F5`, `#F9E2E1`, `#333333`, `#FF5400`, `MDNichromeTest`, `NeueMontreal`, `JetBrains Mono`).
- `docs/ARCHITECTURE.md` — Monorepo workspace boundaries, shared `@amberflow/core` engine, and request lifecycle.
- `docs/DATABASE.md` — Firestore + shared `.data/*.json` schemas, sequential counters, and seeded accounts.
- `docs/API.md` — Route contracts, payloads, and role permissions.
- `docs/SECURITY.md` — Per-request lock/role verification, financial redaction for employees, and SHA-256 e-sign audit rules.
- `docs/CODE_STYLE.md` — Naming, modularity, and TypeScript/ESLint conventions.
- `docs/TESTING.md` — Unit test (`node:test`) and browser verification (`playwright-cli`) commands.

## 3. Agent Operating Rules (Single Source of Truth)

### General Rules
- Understand existing code in `@amberflow/core`, `website/frontend`, and `website/portal` before modifying.
- Reuse `@amberflow/core` stores, guards, and types across both Next.js apps; never duplicate domain logic.
- Follow `docs/DESIGN_SYSTEM.md` strictly: never introduce `#09090b` dark-zinc backgrounds or generic default fonts.
- Enforce authorization server-side in every `/api/*` route using `checkViewer()` and `checkRole()`.
- Never expose secrets or raw password hashes (`passwordHash`), and always strip financial fields from employee responses.
- Avoid unnecessary dependencies, dead files, or unrelated rewrites.

### Planning (Before Non-Trivial Tasks)
1. Inspect the relevant `/docs/*.md` specification.
2. Inspect affected modules in `packages/core`, `website/frontend`, and `website/portal`.
3. Identify data store, API contract, and UI state impacts.
4. Identify required unit tests and browser verification flows.

### Validation (After Implementation)
1. Run unit tests: `npx --yes tsx --test packages/core/src/core.test.ts`
2. Run linter across workspaces: `npm run lint` and `npm run lint:portal`
3. Run production builds: `npm run build` and `npm run build:portal`
4. Verify rendered journeys in headless Chromium (`playwright-cli`) and check console logs.

### Conflict Handling
- If a prompt or code path conflicts with `/docs`, identify the conflict explicitly and resolve it in alignment with user-confirmed decisions and update `/docs` when behavior intentionally changes.

## 4. Definition of Done
- [ ] All requirements in `docs/PRD.md` are implemented with working event handlers and persistence.
- [ ] All critical user flows in `docs/UX_FLOWS.md` work end-to-end across `user`, `employee`, and `admin` roles.
- [ ] Visual styling across all pages matches `docs/DESIGN_SYSTEM.md` (Warm Editorial Cream & Orange).
- [ ] Unit tests (`core.test.ts`), ESLint, TypeScript, and builds pass with zero errors.
- [ ] No obsolete prompt files, dead components, or unintended file mutations remain.
- [ ] All security rules in `docs/SECURITY.md` (server-side RBAC, instant lock enforcement, employee financial redaction) are verified.
