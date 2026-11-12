# Testing Strategy

## 1. Test Types
- **Unit Tests (`packages/core/src/core.test.ts`):** Pure domain logic, proposal line-item & tax math, lead SHA-256 deduplication keys, 24-hour SLA breach detection, template variable interpolation & missing-field validation, SHA-256 contract signature digests, and employee financial redaction.
- **Integration / API Verification:** Exercising Next.js API routes (`/api/auth/*`, `/api/leads`, `/api/proposals`, `/api/projects`, `/api/documents`, `/api/tasks`, `/api/admin/*`) against the shared `.data/` persistence layer.
- **End-to-End Browser Verification (`playwright-cli`):** Real headless Chromium inspection of desktop (`1440x900`) and mobile (`390x844`) viewports across public, client, employee, and admin journeys.

## 2. Tools
- **Unit Runner:** `node:test` and `node:assert/strict` executed via `npx --yes tsx --test packages/core/src/core.test.ts`.
- **Browser Automation:** `playwright-cli` (headless Chromium snapshots and screenshots).

## 3. Critical User Flows to Verify

### Flow 1 — Unified Warm Editorial Visual Identity
1. Open `/`, `/login`, `/signup`, `/forgot-password`, `/privacy`, `/terms`, `/dashboard`, `/portal/login`, `/admin`, and `/work`.
2. **Expected Result:** Every page renders on the `#F8EEE8` / `#FDF8F5` Warm Editorial Cream & Orange palette with zero dark-zinc (`#09090b`) remnants and zero console errors.

### Flow 2 — Client Portal End-to-End (`/login` → `/dashboard`)
1. Sign in as `client@acme.io` (`Client@2026!`).
2. Inspect active project metrics, switch to **Proposals** tab and accept a proposal, switch to **Onboarding & Contracts** tab to submit onboarding details and sign an awaiting contract, and inspect **Invoices & Billing**.
3. **Expected Result:** Proposal acceptance creates a project and agreement; signing transitions the contract to `signed` and project to `kickoff`.

### Flow 3 — Admin Control Room End-to-End (`/portal/login` → `/admin`)
1. Sign in as `admin@amberflow.space` (`Admin@2026!`).
2. Inspect **Leads Inbox** (including >24h SLA badge), create/send a **Proposal**, generate a studio **Document** from the 8 templates, assign a **Task** to an employee, issue/mark-paid an **Invoice**, and test **Lock/Unlock** user status.
3. **Expected Result:** All mutations persist, update counters sequentially, and write entries to the **Audit Log**.

### Flow 4 — Employee Workbench & Financial Redaction (`/work`)
1. Sign in as `dev@amberflow.space` (`Employee@2026!`) and open `/work`.
2. Update an assigned task status, add a comment, and log 45 minutes of work.
3. **Expected Result:** Task status, comment count, and weekly logged minutes update immediately; no project budget, contract value, or invoice data is present in the UI or API payload.

## 4. Commands
- **Unit Tests:** `npx --yes tsx --test packages/core/src/core.test.ts`
- **Lint (Frontend & Portal):** `npm run lint && npm run lint:portal`
- **Build (Frontend & Portal):** `npm run build && npm run build:portal`
