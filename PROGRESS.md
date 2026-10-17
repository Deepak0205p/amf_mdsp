# PROGRESS — Amber Flow Portal Build

> Tracker for `PORTAL_BUILD_PROMPT.md` execution. Update at the end of every phase.
> **Commit policy:** commits are deferred to the repo owner — the working tree had pre-existing
> uncommitted user changes (`package-lock.json`, `website/frontend/src/lib/firebase/client.ts`)
> when this build started, so phases are staged but **not committed** automatically.

| Phase | Name | Status | Notes |
|---|---|---|---|
| 0 | Deep research & decisions | ✅ DONE | `docs/PORTAL_RESEARCH.md` complete, all 9 exit checks green |
| 1 | Foundation: workspaces, core package, portal scaffold, lint fix | ✅ DONE | All gates green: tsc ×2, build ×2, lint ×2 |
| 2 | Roles, locking, seeding, routing | ⬜ TODO | |
| 3 | F1+F2 Sheet sync & Leads inbox | ⬜ TODO | |
| 4 | F3 Proposal workflow | ⬜ TODO | |
| 5 | F5+F6 Document engine & Template Studio | ⬜ TODO | |
| 6 | F7 Onboarding form & agreement e-sign → kickoff | ⬜ TODO | |
| 7 | F9 Employee panel & tasks | ⬜ TODO | |
| 8 | F8 Invoices & pricing chart | ⬜ TODO | |
| 9 | F10+F11+F12 Notifications, audit, settings, polish | ⬜ TODO | |
| 10 | FULL END-TO-END AUDIT | ⬜ TODO | |

---

## Phase 0 — Deep Research & Decisions — ✅ DONE (2026-10-17)

**Deliverables:** `docs/PORTAL_RESEARCH.md` (frozen decisions), `render.yaml` (2 Node services + Node 22 pin).

**Key decisions:**
1. PDF = `@react-pdf/renderer@^4.9.0` (pure JS, no Chromium).
2. firebase-admin v14 needs **Node ≥22** → pin locally + Render (`NODE_VERSION=22` + `engines`).
3. Email = nodemailer shared transport; deliverability checklist documented (SPF/DKIM/DMARC).
4. Sheet sync = token-protected Apps Script `doGet` + idempotent `dedupeKey` upsert.
5. Monorepo = npm workspaces + `@amberflow/core` with per-module subpath exports (no barrel — server-only boundary).
6. Roles/lock model confirmed; employees provisioned by admin w/ `mustResetPassword`.
7. Lint fix = ESLint 8 + legacy `.eslintrc.json` (Next 14 documented path).

**Errors found & fixed:** none (no code shipped).

---

## Phase 1 — Foundation — ✅ DONE (2026-10-17)

**Delivered:**
- Root `package.json`: workspaces += `website/portal`, `packages/*`; `engines.node >=22`; new scripts (`build:portal`, `dev:portal`, `lint:portal`).
- `packages/core` (`@amberflow/core`): moved `auth/{jwt,userStore,otpStore}`, `firebase/admin`, `email/otpSender`, `projects/{types,projectStore,viewer,signedCopy}` via `git mv`; per-module subpath exports → raw TS; internal imports rewritten to relative.
- Frontend: all imports rewired to `@amberflow/core/*`; `transpilePackages: ['@amberflow/core']`; `firebase/client.ts` intentionally kept in frontend (client SDK).
- Portal scaffold (`website/portal`): Next 14 + TS strict + Tailwind (same tokens as frontend), `/portal/login` shell (fully wired to future `/api/auth/login`), `/admin` + `/work` placeholders, role-gate `middleware.ts` (cookie presence → redirect with `?next=`), `.env.example`, `.gitignore`, security headers.
- Lint tooling fixed both apps: broken ESLint-9 flat config removed → legacy `.eslintrc.json` (`next/core-web-vitals`) per Next 14 docs.

**Errors found & fixed during this phase (4):**
1. **PowerShell codemod corrupted 2 files** (`api/projects/[id]/route.ts`, `api/projects/[id]/sign/route.ts`) — wildcard path resolution overwrote them with wrong content. Fixed: restored exact originals (sourced from earlier reads) with new imports; verified via `git diff` (now only import swaps). Lesson: never use wildcard-sensitive `Get-Content`/`WriteAllText` on `[param]` paths — use `-LiteralPath`/.NET only.
2. **cp1252 mojibake** in 8 files written by the codemod (`—` → `â€"` etc.). Fixed: deterministic reverse conversion (UTF-8 → cp1252 bytes → UTF-8); verified zero mojibake remains.
3. **`next build` crash (real bug)**: `jwt.ts` resolved `AUTH_SECRET` at module scope; `next build` imports routes in production mode → "Failed to collect page data for /api/auth/me". Fixed: lazy + cached `getJwtSecret()`; still fails closed at runtime (production without strong secret → auth calls throw).
4. **Lint fix exposed 3 pre-existing errors** (`react/no-unescaped-entities`) in `signup/page.tsx`, `start-project/page.tsx`, `FinalCTA.tsx` → fixed with `&apos;`.

**Gate results:**
| Gate | Frontend | Portal |
|---|---|---|
| `tsc --noEmit` | ✅ 0 errors | ✅ 0 errors |
| `next build` | ✅ PASS (all routes) | ✅ PASS (7 routes + middleware) |
| `next lint` | ✅ 0 errors, 3 warnings (pre-existing img/exhaustive-deps) | ✅ clean |

**Also:** root `npm install` links `@amberflow/core` → `packages/core` (verified); `website/frontend/.gitignore` += `.data/`.

---
