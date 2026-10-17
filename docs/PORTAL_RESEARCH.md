# PORTAL RESEARCH — Phase 0 Decisions Log

**Date:** 2026-10-17 · **Environment:** Windows local dev, Node v24.19.0 · **Target:** Render Node web services (2×)

This file is the Phase 0 deliverable for `PORTAL_BUILD_PROMPT.md`. Each decision below is frozen —
phase implementations must follow it unless a new finding forces a change (then update this file + `PROGRESS.md`).

---

## 1. PDF generation library

**DECISION: `@react-pdf/renderer` (pin `^4.9.0`) for ALL 8 document templates.**

| Option | Verdict | Reasoning |
|---|---|---|
| **@react-pdf/renderer** | ✅ **CHOSEN** | v4.9.0 (latest on npm registry, verified). Pure JS (pdfkit-based) — no Chromium. Server-side `renderToBuffer()` API. React component model means the 8 templates are maintainable components with shared style tokens. Peer React `^16.8–^19` → compatible with repo's React 18. |
| Puppeteer | ❌ Rejected | ~300 MB Chromium download at build time on Render, high memory per page render, slow cold renders, fragile font handling on bare Node images. |
| pdf-lib | ❌ Rejected (v1) | Low-level: manual text layout/tables/pagination. Fine for *modifying* PDFs; we may add it later only if PDF stamping becomes necessary — it is not, because signatures render natively in react-pdf (`<Image>` with data-URL / `<Text>` for typed signatures + certificate page). |

**Notes:** signature audit certificate = an extra `<Page>` appended in the same document. Number/currency formatting done in plain JS before rendering.

## 2. Firebase Admin SDK (v14.5.0 installed) & Storage

**DECISION: use `firebase-admin` core + `firebase-admin/storage` with the optional `@google-cloud/storage` peer (already declared by the SDK).**
- **CRITICAL:** firebase-admin v14 declares `engines: { node: ">=22" }` (verified in npm registry metadata). → **Pin Node ≥22 everywhere**: add `"engines": { "node": ">=22" }` to root `package.json` AND `NODE_VERSION=22` in `render.yaml`.
- Storage ops pattern (verify exact typings against the *installed* version at Phase 5 before use, per contract):
  - `const bucket = getStorage(app).bucket(bucketName ?? `${projectId}.firebasestorage.app`)`
  - Upload: `await bucket.file(path).save(buffer, { contentType: 'application/pdf', resumable: false })`
  - Signed URL: `const [url] = await bucket.file(path).getSignedUrl({ action: 'read', expires: Date.now() + 7*24*3600*1000 })`
  - Download (for email attachment): `const [buf] = await bucket.file(path).download()`
- Docs reference: https://firebase.google.com/docs/storage/admin/start (fetched; API details re-verified against installed typings during Phase 5, per contract).

## 3. Email & deliverability

**DECISION: keep nodemailer (installed `^10.1.1`, latest `10.1.2`, engines node ≥20) with SMTP; extract the transport into the shared core so ALL email (OTP + proposals + documents + invoices) uses one path.**
- Attachments: `attachments: [{ filename, content: <Buffer> }]` — standard nodemailer API; attach PDFs < 8 MB, else include signed link only.
- Deliverability checklist (documented for ops, not a code blocker):
  1. Prefer a **domain sender** (e.g. `studio@amberflow.space`) over Gmail SMTP — Gmail SMTP caps ~500/day and dents deliverability for transactional mail.
  2. Configure **SPF** (`v=spf1 include:<provider> ~all`), **DKIM** (provider keys), **DMARC** (`v=DMARC1; p=none; rua=...` → tighten later).
  3. Recommendation if they want a quick upgrade path: Resend or Zoho SMTP; the code stays provider-agnostic (SMTP host/port/user/pass).
  4. Transactional emails must include a plain-text fallback (`text:` field) — add in Phase 5 email module.

## 4. Google Apps Script `doGet` sync endpoint

**DECISION: token-protected `doGet` on the existing Web App (Appendix A of the build prompt), token stored in **Script Properties** (`SHEETS_SYNC_TOKEN`), portal keeps the matching `SHEETS_SYNC_TOKEN` server-side only.**
- Deployment: Web App must be deployed with access = **Anyone** (same deployment as the existing `doPost` form handler — append `doGet` and publish a new version).
- Quotas (Google consumer): 6 min per execution, ~20k URL-fetch/day — our portal fetch executes in seconds, well within limits. (Reference: https://developers.google.com/apps-script/guides/services/quotas — re-check current limits if usage spikes.)
- Response shape: `{ status: 'ok', fetchedAt, rows: [{ sheetName, rowIndex, data }] }`. Sync is **idempotent** via `dedupeKey = sha256(sheetName|email|submittedAt|projectTitle)` upsert into `leads`.
- Headers on the sheet are treated as the field keys — Phase 3 normalization maps known headers to `form{}` and keeps unknown ones in `raw{}` (forward-compatible if the founder adds a column).

## 5. Monorepo: multi-app Next.js + shared TS package

**DECISION: npm workspaces + `packages/core` (`@amberflow/core`) with per-module **subpath exports** pointing directly at raw `.ts` sources; both apps set `transpilePackages: ['@amberflow/core']`.**
- Workspaces: `["website/frontend", "website/portal", "packages/*"]`.
- Exports map exposes individual modules only (e.g. `./auth/jwt`, `./projects/types`) — **no root barrel**. Reason: `auth/jwt` imports `next/headers` (server-only); a barrel import from any client component would drag server-only code into the browser bundle and break the build. Per-module subpaths make the boundary explicit.
- TS resolves raw `.ts` via `moduleResolution: "bundler"` (already used in this repo) — standard for internal workspace packages; Next transpiles them.
- Files MOVED to core (git-aware) in Phase 1: `auth/{jwt,userStore,otpStore}`, `firebase/admin`, `email/otpSender`, `projects/{types,projectStore,viewer,signedCopy}`. `firebase/client.ts` **stays** in frontend (client SDK, frontend-only usage). Form/UI libs (`validations`, `locationValidation`, `dynamicPricing`, `sound`, `utils`, `useScrollDirection`, `submitLead`) stay in frontend.

## 6. Roles / lock model — confirmed against all Section 5 features

No gaps found; additions agreed:
- `role: 'user' | 'employee' | 'admin'`, `status: 'active' | 'locked'` on `users`.
- Added `employeeMeta { title, skills[], capacityHoursWeek }` (Phase 7 workload view).
- Admin-created employees (Phase 2): admin sets an initial password → `mustResetPassword: true` → forced reset on first login (reuses the OTP reset flow from the P0 fixes). Simplest secure path; no invite-email infra needed yet.
- Lock semantics: enforced in login + `requireViewer()` on **every** request (no waiting for JWT expiry); lock/unlock always audited + emailed.

## 7. Live deployment reality check (amberflow.space)

- Verified by direct fetch: `/` renders (marketing site, static export live); `/login`, `/signup`, `/api/auth/me` → **404** ⇒ current deploy is **static-only**.
- Consequence (already reflected in `render.yaml`): **two Render Node services** — (1) main site for `amberflow.space` with working APIs/auth, (2) `amberflow-portal` for the team portal. Healthchecks `/login` and `/portal/login` respectively.

## 8. Lint tooling fix (Phase 1)

**DECISION: align to the Next 14 documented path — ESLint 8 + legacy `.eslintrc.json` (`extends: "next/core-web-vitals"`), delete the broken `eslint.config.mjs` (flat config requires ESLint 9 APIs, but ESLint 8.57 is installed).** Applied to both apps. Upgrade to ESLint 9 + flat config is deferred (not P0/P1; tracked as future work).

## 9. Environment matrix additions

| New variable | Service | Purpose |
|---|---|---|
| `NODE_VERSION=22` | both | firebase-admin v14 engine requirement |
| `SHEETS_SYNC_TOKEN` | portal | Apps Script sync auth (server-side only) |
| `GOOGLE_SHEETS_WEBAPP_URL` | portal | sync endpoint base URL |
| `FIREBASE_STORAGE_BUCKET` | portal | document PDF storage |

---

## Phase 0 exit checklist

- [x] PDF library decided: `@react-pdf/renderer@^4.9.0`
- [x] Firebase Admin v14 constraints verified (Node ≥22 pin) + storage pattern documented
- [x] Email stack confirmed; deliverability checklist documented
- [x] Apps Script sync design + token model frozen
- [x] Monorepo/package strategy frozen (subpath exports, no barrel)
- [x] Role/lock model confirmed (incl. employee provisioning path)
- [x] Live deploy reality (static ⇒ 2 Node services) folded into `render.yaml`
- [x] Lint fix strategy decided
- [x] Zero product code shipped in Phase 0 ✅
