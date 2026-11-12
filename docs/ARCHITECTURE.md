# Architecture

## 1. System Overview
Amber Flow Studio is built as an npm-workspaces monorepo containing two Next.js 16 App Router applications (`website/frontend` and `website/portal`) that share a single server-side domain and persistence engine (`packages/core` / `@amberflow/core`).

## 2. Architecture Pattern
- **Pattern:** Dual-App Modular Monorepo with Shared Domain Core (`@amberflow/core`).
- **Reason:** Isolates the public marketing site and client portal (`amberflow.space`) from internal staff operations (`portal.amberflow.space`) while sharing 100% of authentication, RBAC guards, data stores, template rendering, and validation logic without code duplication. Furthermore, `website/frontend` also mounts the `/admin`, `/work`, and `/portal/login` routes so that single-port preview environments (port 3000) can exercise every client, employee, and admin workflow seamlessly.

## 3. Technology Stack
- **Frontend:** Next.js 16 (App Router), React 19, TypeScript 5.9 (strict), Tailwind CSS 3.4, Framer Motion 11, GSAP 3, Lenis, Lucide React.
- **Backend:** Next.js Route Handlers (`/api/*`) delegating to `@amberflow/core`.
- **Database:** Google Cloud Firestore via `firebase-admin` v14 (primary) + deterministic shared local JSON store (`.data/*.json`) fallback/mirror.
- **Authentication:** Custom stateless JWT (`jose` HS256) in HttpOnly cookies (`amber_auth_token`) + `bcryptjs` password hashing + 6-digit OTP verification + live per-request user status/role verification from the store.
- **Email:** `nodemailer` shared SMTP transport with graceful local fallback logging.
- **External Integrations:** Google Apps Script Web App (`doPost` lead push + token-authenticated `doGet` sheet sync).

## 4. System Components (Responsibilities)
- **`website/frontend` (Port 3000):** Public marketing pages (`/`, `/about`, `/services`, `/process`, `/contact`, `/start-project`), Client Auth (`/login`, `/signup`, `/forgot-password`), Client Portal (`/dashboard`), and mirrored Staff Portal routes (`/portal/login`, `/admin`, `/work`) for unified preview accessibility.
- **`website/portal` (Port 3001):** Dedicated Admin & Employee Portal application (`/portal/login`, `/admin`, `/work`) and staff API routes (`/api/*`).
- **`packages/core` (`@amberflow/core`):**
  - `auth/`: JWT signing/verification, user CRUD, role/lock guards (`checkViewer`, `checkRole`), OTP store.
  - `leads/`: Lead normalization, SHA-256 deduplication, 24h SLA calculation, Google Sheets sync client.
  - `proposals/`: Proposal numbering, line-item/tax math, send/accept/decline state transitions.
  - `projects/`: Project workspace lifecycle, onboarding form storage, milestone progress, MSA e-signature verification, and employee financial redaction.
  - `documents/`: 8 seeded studio templates, `{{variable}}` interpolation, sequential numbering (`counters`), SHA-256 signature certificate generation.
  - `tasks/`: Kanban/list task CRUD, employee assignment, comments, time logs, and workload aggregation.
  - `notifications/`, `audit/`, `settings/`: In-app notifications, immutable admin audit trail, and studio defaults.

## 5. Architecture Diagram
```
User / Client / Staff Browser
       │
       ├──► website/frontend (Next.js App Router :3000)
       │      ├─ Public Pages & 4-Step Configurator
       │      ├─ Client Auth & Client Dashboard (/dashboard)
       │      └─ Staff Portal Routes (/portal/login, /admin, /work)
       │
       └──► website/portal (Next.js App Router :3001)
              ├─ Staff Login (/portal/login)
              ├─ Admin Control Room (/admin)
              └─ Employee Workbench (/work)
                       │
                       ▼
            Next.js API Route Handlers (/api/*)
            [checkViewer() / checkRole() + Zod Validation]
                       │
                       ▼
            Shared Core Engine (@amberflow/core)
                       │
         ┌─────────────┴─────────────┐
         ▼                           ▼
Firebase Admin Firestore    Shared Workspace Store (.data/*.json)
```

## 6. Request Lifecycle / Data Flow
1. Browser submits an action (e.g., Create Proposal, Accept Proposal, Sign Agreement, Update Task).
2. Client component validates immediate form state and sends `fetch('/api/...', { method, body })`.
3. Next.js API Route Handler invokes `checkViewer()` or `checkRole('admin' | 'employee')` from `@amberflow/core/auth/guards`.
4. Guard verifies the JWT cookie and re-reads the user's current `role` and `status` (`active` vs `locked`) from the user store.
5. Route handler validates the request payload using a Zod schema.
6. Core domain store executes the business logic, increments sequential counters if needed, writes to Firestore + shared `.data/*.json`, appends to `auditLog` / `notifications`, and returns a typed response (passing through financial redaction if the viewer is an `employee`).
7. Client UI updates local state immediately and renders feedback.

## 7. Project Structure
```
/
├── AGENTS.md
├── docs/
│   ├── PRD.md
│   ├── UX_FLOWS.md
│   ├── DESIGN_SYSTEM.md
│   ├── ARCHITECTURE.md
│   ├── DATABASE.md
│   ├── API.md
│   ├── SECURITY.md
│   ├── CODE_STYLE.md
│   ├── TESTING.md
│   └── AGENTS.md
├── packages/
│   └── core/
│       └── src/
│           ├── audit/
│           ├── auth/
│           ├── documents/
│           ├── email/
│           ├── firebase/
│           ├── leads/
│           ├── notifications/
│           ├── projects/
│           ├── proposals/
│           ├── settings/
│           ├── tasks/
│           └── utils/
└── website/
    ├── frontend/
    └── portal/
```

## 8. Dependency Rules
- UI components (`src/components/**`, `src/app/**/page.tsx`) must **never** import server-only modules (`fs`, `firebase-admin`, `next/headers`, or `@amberflow/core` store modules). Client components may only import pure types and client-safe helpers (e.g. `@amberflow/core/projects/types`).
- `@amberflow/core` uses explicit subpath exports in `package.json` rather than a barrel index so client and server bundles remain strictly separated.
- All local fallback files resolve to a single shared workspace `.data/` directory at the monorepo root so `website/frontend`, `website/portal`, and seed scripts operate on the exact same dataset.

## 9. Key Technical Decisions
- **Decision:** Shared root `.data/` resolution in `@amberflow/core`.
- **Context:** When running two Next.js apps in `website/frontend` and `website/portal`, `process.cwd()` differs per workspace.
- **Reason:** Resolving `.data/` to the monorepo root guarantees that leads submitted on the frontend, users locked by an admin in the portal, or proposals accepted by a client are immediately synchronized across both processes.

## 10. Performance & Scalability
- Client and admin dashboards poll every 20s only when `document.hidden === false`.
- All numeric metrics use `tabular-nums` to avoid layout reflows.
- Static marketing assets and fonts use `font-display: swap`.

## 11. Failure Scenarios
- **Firestore Unconfigured / Unavailable:** `@amberflow/core` logs a single warning per process and seamlessly reads/writes from the shared root `.data/*.json` store.
- **SMTP Unconfigured:** Mailer logs structured email metadata locally without throwing or blocking user workflows.
- **Google Sheets Webhook Unconfigured:** `/api/sync/sheet` returns existing local/Firestore leads cleanly with a descriptive sync summary.
- **Locked Account Mid-Session:** Next API call returns `403 { locked: true }`, immediately redirecting the user to the Account Locked notice.
