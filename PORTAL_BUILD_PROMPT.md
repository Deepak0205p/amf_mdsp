# PORTAL BUILD PROMPT — Amber Flow Admin & Employee Portal

> **Purpose of this document:** This is a directive, phase-by-phase execution spec for an AI coding agent (or dev team). It builds the new **Admin + Employee Portal** for Amber Flow Studio as a **new app inside a new folder** of the existing monorepo, integrated with the existing user-facing website (`amberflow.space`) and the existing Google Sheets lead pipeline.
>
> **How to use:** Give this file to the agent and say: *"Read PORTAL_BUILD_PROMPT.md fully. Execute Phase 0, then proceed phase by phase. Follow the AGENT EXECUTION CONTRACT in Section 0 exactly."*

---

## 0. AGENT EXECUTION CONTRACT (read this first, follow always)

You are a senior full-stack engineer executing a multi-phase build. Non-negotiable rules:

### 0.1 Phase-by-phase loop
For **each phase**, run this exact loop and do not skip steps:
1. **READ** the phase spec completely (Goal, Research-First, Build, Gates, DoD, Acceptance).
2. **RESEARCH** — complete every item in the phase's *Research-First* list. If any API, library version, or platform behavior is uncertain, verify it (official docs, release notes) before writing code. Record findings + links in `docs/PORTAL_RESEARCH.md` under the current phase heading.
3. **PLAN** — write the phase's file change list into `PROGRESS.md` before coding.
4. **BUILD** — implement only what the phase specifies. Do not gold-plate. Do not touch unrelated files.
5. **CHECK** — run the phase gates: `tsc --noEmit`, production build of **both** apps, unit tests for new pure logic, lint. For UI phases, run the app and exercise the flow manually (or with Playwright).
6. **ERROR LOOP** — for every error: capture the full error output → root-cause it → fix → **re-run the entire gate set**. Repeat up to 3 fix iterations per issue. If still failing, write a `BLOCKER:` entry in `PROGRESS.md` with the exact error, what you tried, and stop. Do not proceed with a broken build.
7. **RECORD** — update `PROGRESS.md`: phase status, files changed, errors found/fixed, decisions made.
8. **COMMIT** — one commit per phase: `phase-N: <summary>`. Never commit secrets, `.env.local`, or `.data/`.
9. **STOP CONDITION** — only start the next phase when the current phase's Definition of Done is fully green.

### 0.2 Quality rules
- **Never break the existing user website.** After any shared-code refactor, both apps must build and the public pages must render identically.
- **Server-side RBAC always.** Every role check happens in the API layer, never only in UI. UI hiding is cosmetic; the API is the law.
- **Zod-validate every request body** (match the existing repo pattern in `src/app/api/**`).
- **No `console.log` of secrets/OTPs/tokens.** Follow the existing `otpSender.ts` policy.
- **All timestamps ISO 8601 UTC. All money in minor units or {amount, currency} pairs — never bare floats.**
- **Match the existing design system**: zinc monochrome tokens (`#08090b`, `#141519`, `#24262d`, `#fafafa`, muted `#a1a1aa`), Geist/Inter tight tracking, hairline borders, `metadata-label` eyebrows, Framer Motion reveals, focus-visible rings, prefers-reduced-motion support. Read `DESIGN_PROMPT.md` and copy visual patterns from `src/components/dashboard/*`.
- **Accessibility**: every interactive element keyboard-reachable, `aria-modal` on dialogs, escape-to-close, focus trap in modals.
- **Error UX**: every async surface has loading, empty, and error states (with retry). No blank screens.

### 0.3 Research policy
"Research where required" means: before using any library/service integration, check the **current** documented API (e.g., `@react-pdf/renderer` version, Firebase Admin Storage v14, Apps Script quotas, nodemailer attachment API). Cite the exact doc URL + version you verified. If a decision changes, update `docs/PORTAL_RESEARCH.md` and note it in `PROGRESS.md`.

### 0.4 Final obligation (end of ALL phases)
After Phase 9's DoD is green, execute **Phase 10 — Full End-to-End Audit** as specified. Produce `docs/AUDIT_REPORT.md`. The project is not "done" until that report shows all pass (or explicit, justified exceptions).

---

## 1. CONTEXT — What exists today (verified research)

### 1.1 The repository (`D:\amf_dsp`)
- npm-workspaces monorepo. Workspace today: `website/frontend` (Next.js 14 App Router, TypeScript strict, Tailwind v3, Framer Motion, R3F, GSAP/Lenis).
- **Existing user-site features (working locally):** marketing pages, 4-step `start-project` lead form (country/state/district/postal cascades, dynamic pricing), OTP-verified signup + login (JWT httpOnly cookie `amber_auth_token`, bcrypt, 7-day expiry), client dashboard (projects, milestones, activity, contract e-sign with canvas signature + audit fields), privacy/terms, sitemap/robots, security headers.
- **Data layer:** Firestore via Firebase Admin (server-side), with local `.data/*.json` fallback stores. Firestore rules are locked to deny all client access (correct — keep it).
- **Leads:** `start-project` submissions POST to a Google Apps Script Web App (`NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL`, `no-cors` client-side, plus a server proxy at `/api/submit-lead`). Sheets: `project` and `call` tabs.
- **Deploy config:** `render.yaml` defines a Node web service (build `npm install && npm run build`, start `npm run start`, healthcheck `/login`). `STATIC_EXPORT=1` produces a static `out/` instead.
- **Known tooling debt:** `npm run lint` is broken repo-wide (ESLint 8 installed vs. flat-config API expecting ESLint 9). **Fix this in Phase 1.**

### 1.2 The live site — amberflow.space (verified via direct fetch)
- `https://www.amberflow.space/` — **LIVE**, it is this repo's marketing site (static export). Home/services/about/process render; `START A PROJECT →` CTAs live; contact `amberflow2026@gmail.com`; footer "© 2026 AMBER FLOW STUDIO".
- **`/login`, `/signup`, `/api/auth/me` return 404 on the live domain** → the deployed build is **static-only**; the auth/API/dashboard code is **not yet deployed** anywhere. The site promises "**proposal within 24 hours**" — the portal workflow must make that promise operationally real (SLA indicator in the leads inbox).
- **Implication:** Amber Flow needs **two Node services** on Render:
  1. `website/frontend` as a Node web service → makes `amberflow.space/login`, `/signup`, `/dashboard`, `/api/*` actually work for **users**.
  2. `website/portal` (NEW) → admin + employee portal, e.g. `portal.amberflow.space`.

### 1.3 Product intent (from the founder, translated & frozen)
Three roles — **user**, **employee**, **admin**:
- **User** logs in on `amberflow.space` (existing site): sees their proposal, documents, agreement to e-sign, onboarding form, invoices, project progress, notifications.
- **Employee** logs into the new portal: sees only the work assigned to them (tasks, statuses, comments, time logs). No financials.
- **Admin** logs into the new portal: runs everything — leads from the sheet, proposals, locking users, document generation, agreement flow, invoices, task assignment (can also assign work to self), activity/audit.

---

## 2. TARGET ARCHITECTURE (frozen decision)

```
D:\amf_dsp
├── website/
│   ├── frontend/        # EXISTING — public site + USER portal (dashboard)
│   └── portal/          # NEW — ADMIN + EMPLOYEE portal  (this build)
├── packages/
│   └── core/            # NEW — shared package @amberflow/core
│       ├── auth/        #    jwt, userStore, otpStore, otpSender (moved from frontend)
│       ├── firebase/    #    admin SDK init + storage helpers
│       ├── projects/    #    types, projectStore, viewer/requireViewer (role+lock aware)
│       ├── documents/   #    template engine, PDF renderers, numbering counters
│       ├── templates/   #    seed content for all document/email templates
│       └── utils/       #    ids, money, dates, notification helpers
├── docs/
│   ├── PORTAL_RESEARCH.md   # created in Phase 0
│   └── AUDIT_REPORT.md      # created in Phase 10
├── PROGRESS.md              # created in Phase 0 — phase tracker
├── render.yaml              # extended: 3 services (frontend node, portal node, optional static)
└── PORTAL_BUILD_PROMPT.md   # this file
```

- Root `package.json` workspaces → `["website/frontend", "website/portal", "packages/*"]`.
- Both apps import shared logic from `@amberflow/core` (Next.js `transpilePackages: ['@amberflow/core']`).
- **One Firebase project** for both apps (same users, projects, documents). One Firestore DB.
- Portal deploys as a separate Render Node web service; custom domain `portal.amberflow.space`.
- Auth: same JWT cookie mechanism (`AUTH_SECRET` shared), portal login accepts **only** `admin` and `employee` roles (users hitting portal login get a friendly redirect message to `amberflow.space/login`, and vice-versa: admins on the main site get pointed to the portal).

---

## 3. ROLES & PERMISSION MATRIX (enforce server-side)

| Capability | user | employee | admin | locked |
|---|---|---|---|---|
| Log in (main site) | ✅ | redirect→portal | redirect→portal | ❌ branded "account locked" page |
| Log in (portal) | redirect→main | ✅ | ✅ | ❌ |
| View own proposals / accept / decline | ✅ | – | ✅ (all) | ❌ |
| View own documents / invoices / download | ✅ | – | ✅ (all) | ❌ |
| Fill onboarding form / e-sign agreement | ✅ | – | – (admin countersign is auto-stamped) | ❌ |
| Leads inbox + sheet sync | – | – | ✅ | ❌ |
| Create/send proposals, lock/unlock users | – | – | ✅ | ❌ |
| Generate/send documents, invoices; mark paid | – | – | ✅ | ❌ |
| View tasks assigned to me; update status/comments/time | – | ✅ | ✅ (all) | ❌ |
| Create/assign/reassign tasks | – | ❌ | ✅ (incl. assign-to-self) | ❌ |
| View financials (amounts, invoices, contracts) | own only | ❌ never | ✅ | ❌ |
| Template Studio, audit log, settings | – | – | ✅ | ❌ |

Implementation: `role: 'user' | 'employee' | 'admin'`, `status: 'active' | 'locked'` on the user record. **Every API route** re-reads role+status from the store (extend the existing `requireViewer()` pattern) so lock/role changes apply immediately without waiting for JWT expiry.

---

## 4. DATA MODEL (Firestore collections; extend, don't break, existing ones)

```
users/{id}            # EXISTING + add: role('user'|'employee'|'admin'), status('active'|'locked'),
                      #   lockedAt, lockedBy, employeeMeta{ title, skills[], capacityHoursWeek }
leads/{id}            # NEW. Sync from Google Sheet + normalized.
                      #   dedupeKey (sha256 of sheetName|email|submittedAt|projectTitle), sheetName,
                      #   rowIndex, raw{}, form{services[],projectTitle,projectScope,targetAudience,
                      #   budgetRange,desiredTimeline,fullName,email,companyName,country,state,district,
                      #   fullAddress,postalCode,phone,referralSource,submittedAt},
                      #   status('new'|'triaged'|'proposal_sent'|'converted'|'archived'|'spam'),
                      #   linkedUserId?, linkedProposalId?, notes[], fetchedAt, updatedAt
proposals/{id}        # NEW. leadId, userId, number(PRP-YYYY-NNNN), title, scopeSummary,
                      #   items[{title,description,qty,unitPrice,amount}], currency, subtotal, taxPct, taxAmount,
                      #   total, validUntil, terms[], status('draft'|'sent'|'accepted'|'declined'|'expired'),
                      #   sentAt, respondedAt, pdfPath?, createdBy
projects/{id}         # EXISTING + add: sourceProposalId?, paymentSchedule[{milestoneId,amount,currency,
                      #   invoiceId?}], assignees[{userId, role}], onboardingFormId?, agreementId?
documents/{id}        # NEW. number(QUO/AGR/ONB/INV/PRC/DLV-YYYY-NNNN), type('welcome_email'|'quotation'|'agreement'|
                      #   'onboarding_form'|'invoice'|'pricing_chart'|'deliverables'), projectId?, userId, templateId,
                      #   data{}, status('draft'|'sent'|'viewed'|'signed'|'paid'|'overdue'|'void'),
                      #   pdfPath?, emailLog[{to,subject,sentAt,messageId,error?}],
                      #   signature?{method,value,signedBy,signedAt,ip,userAgent,consent,pdfSha256},
                      #   countersignedAt?, createdAt, sentAt, viewedAt, paidAt, dueDate?
templates/{id}        # NEW. type, name, version, subject?, bodyHtml, fields[{key,label,type,required,options?,help?}],
                      #   updatedAt, updatedBy      (seeded in Phase 5 from packages/core/templates)
tasks/{id}            # NEW. projectId, title, description, assigneeId('employee or admin id'), createdBy,
                      #   status('todo'|'in_progress'|'blocked'|'done'), priority('low'|'normal'|'high'|'urgent'),
                      #   dueDate?, comments[{authorId,body,at}], timeLogs[{userId,minutes,note,at}],
                      #   completedAt?, createdAt, updatedAt
notifications/{id}    # NEW. userId, type, title, body, link, read(bool), createdAt, meta{}
counters/{id}         # NEW. e.g. id='QUO-2026' {seq:N}, 'PRP-2026', 'AGR-2026', 'INV-2026'  → transactional +1
auditLog/{id}         # NEW. actorId, actorRole, action, entity, entityId, at, ip?, meta{}
settings/defaults     # NEW. studio{name,email,phone,address,gstin?}, invoice{paymentInstructions, taxPct},
                      #   proposal{validityDays:14}, agreement{governingLaw:'India — courts of Jabalpur, MP'}
```

**Numbering:** `PRP/QUO/AGR/ONB/INV/PRC/DLV-<year>-<zero-padded seq>` via `counters` transactions. Sequential, never reused.

---

## 5. FEATURE SPECS (IDs referenced by phases)

- **F1 Sheet Sync** — Admin-triggered + auto (throttled 60s on inbox open) fetch of both sheets via a **new Apps Script `doGet`** endpoint (token-protected; exact code in Appendix A), returning `{status:'ok', rows:[{sheetName,rowIndex,data{...}}]}`. Portal route `/api/sync/sheet` normalizes rows → `leads` upsert by `dedupeKey` (idempotent: re-running adds zero duplicates). Admin sees "last synced" timestamp. **SLA badge:** leads older than 24h with status `new` are flagged red (the site promises a 24h proposal).
- **F2 Leads Inbox** — Structured table: date, name, email, services, budget, timeline, country/state/district, phone, status, source badge. Filters (status, service, budget, date), search, detail drawer with ALL form fields formatted (address block grouped), notes timeline, actions: triage / archive / spam / **Create Proposal** (prefills from lead).
- **F3 Proposal Builder** — Edit title/scope/line-items (add/remove/reorder rows; qty × unit price = amount auto), currency (INR/USD/etc.), tax %, validity date (default +14d), terms list, live totals. Save draft / Preview / Send. Send → PDF generated + email to lead's email + in-app notification to that user (if account exists; if the lead email has no account, email includes a "create your account with this email to view & accept" CTA and the proposal auto-links when they sign up). `lead.status → proposal_sent`, activity logged.
- **F4 User Lock / Unlock** — Admin button on any user row/detail: **Lock login** / **Unlock**. Locked users: login rejected with branded message; all their APIs 403; UI on main site shows "Account locked — contact studio" screen. Every lock/unlock written to `auditLog` + notification email to the user (unlock email includes next steps).
- **F5 Document Engine** — `templates` seeded with the 8 templates below; **Template Studio** (admin): edit subject/body, live preview with sample data, versioned. Admin **Generate Doc** flow: pick template → dynamic form auto-generated from `fields[]` → save draft → preview PDF → **Send** (email + portal). Backend auto-fills from selected project/lead/user context (dropdown "Generate from: Project X / Lead Y" pre-fills known variables; admin completes the rest).
- **F6 Template Suite (all content seeded, professional, studio-branded)**:
  1. **Welcome Message** (email + portal card) — clientName, companyName, portal URL, next steps.
  2. **Quotation** (PDF + email) — number, date, validUntil, bill-to block, itemized table, subtotal/tax/total (formatted currency lakh/crore-aware for INR), terms, signature area ("For Amber Flow Studio").
  3. **Agreement / MSA** (PDF, e-signable) — parties, scope summary, payment schedule, 8 clauses (extend existing 6-clause set: add IP assignment-on-payment, termination for cause, revision limit) + governing law, effective date; user e-sign block + studio countersign block.
  4. **Client Onboarding Form** (portal form → PDF) — business details, decision-maker, brand assets checklist, domain/hosting/analytics access checklist, content readiness, comms preferences, anything-else notes. Stored on the project; PDF for record.
  5. **Invoice** (PDF + email) — number, issueDate, dueDate (default net-7 for India, net-14 intl), bill-to, milestone-linked line items, totals, **payment instructions** (UPI + bank details from `settings/defaults`), status lifecycle draft→sent→viewed→paid/overdue.
  6. **Pricing Chart** (PDF) — package matrix: tier name, scope bullets, timeline, price (3 tiers + custom row), location-aware optional.
  7. **Deliverables / SOW** (PDF) — numbered deliverable list with acceptance criteria + phase mapping, revision policy, handover items.
  8. **Proposal PDF** — proposal rendered as a formal document (same engine, `type:'quotation'` family).
- **F7 Agreement E-Sign → Kickoff** — On proposal **accept**: agreement auto-generated from proposal data → sent (email + portal). User opens agreement, reads full text (must scroll-to-end), chooses Draw/Type signature, types full legal name, checks consent, submits. Backend records method/value/signedBy/signedAt/IP/UA/consent + PDF SHA-256, stamps signature into PDF + appends **audit certificate page**, stores signed PDF, auto-countersigns as "Amber Flow Studio — authorized signatory", sets project `status → 'kickoff'`, sends **welcome email**, creates kickoff notification, logs activity. Work "starts" at this exact state transition — this is the workflow's critical checkpoint.
- **F8 Invoices & Payments** — payment schedule editor on project (milestones ↔ amounts). Generate invoice per milestone (numbering, PDF, email). User: view/download, payment instructions shown, status auto→`viewed` on open. Admin: mark paid (records `paidAt`), void, resend, reminder send. Overdue: computed client+server side vs `dueDate`.
- **F9 Employee Panel & Task Assignment** — Task board (Kanban columns + list toggle) scoped to the logged-in employee; create/edit/assign (admin) with assignee picker including **admin self-assignment**; per-task: status, priority, due date, comments, manual time logs; employee dashboard: Today / Overdue / Upcoming + weekly minutes summary; admin **Workload view**: per-person open tasks, overdue count, logged time. Server strips ALL financial fields for employees (test explicitly).
- **F10 Notifications** — `notifications` written on every meaningful event (proposal sent/accepted/declined, doc sent, agreement signed, invoice sent/paid/overdue, task assigned/status changed, account locked/unlocked, welcome). Bell + full page in portal; bell + section on main user dashboard. Read/unread, mark-all-read. Email sent in parallel for: proposal sent, doc sent, invoice sent, welcome, lock/unlock.
- **F11 Activity & Audit** — Admin: global activity feed (per project and per user) + `auditLog` viewer (filter by actor/action/entity). Every admin mutation writes an audit entry.
- **F12 Settings** — studio profile (name/email/phone/address/tax id), payment instructions, default tax %, proposal validity days, agreement governing law. Used by template context automatically.

---

## 6. TEMPLATE ENGINE SPEC

- Placeholder syntax: `{{variable_key}}` (snake_case), HTML-escaped on render. No logic/loops inside templates — repeating structures (invoice items, clauses) render via component code from structured data.
- Missing variable policy: render `—`, log a warning, and **block send** if a `required: true` field is empty (admin sees which).
- Rendering pipeline: `template + data → (a) HTML string for email; (b) structured object → @react-pdf/renderer component → PDF buffer → Firebase Storage path documents/{userId}/{docId}.pdf → 7-day signed URL`.
- Every seed template ships with a `fields[]` schema so the admin form, validation, and preview all derive from one source of truth.
- Versioning: editing a template bumps `version`; documents keep a snapshot of `data` + `templateId` (rendered content stays reproducible).

---

## 7. EMAIL SPEC

- From: `"Amber Flow Studio" <SMTP_FROM>` (existing `otpSender` transport pattern, reuse for all mail).
- Shared dark-brand HTML shell (existing OTP email styling as the base).
- Subjects: Quotation — `Your proposal from Amber Flow Studio ({{number}})`, Agreement — `Action required: sign your agreement with Amber Flow Studio`, Invoice — `Invoice {{number}} from Amber Flow Studio`, Welcome — `Welcome aboard, {{clientName}} — let's build`, Lock — `Your Amber Flow account has been locked`, Unlock — `Your Amber Flow account is active again`.
- Attachments: PDFs attached where < 8 MB, else signed link only.
- Deliverability note (Phase 0 research item): recommend a domain sender (SPF/DKIM/DMARC) — document; keep Gmail SMTP only as fallback.

---

## 8. SECURITY REQUIREMENTS (apply to every phase)

1. Firestore rules stay **deny-all for clients** (already implemented). New collections inherit this automatically.
2. `requireViewer()` extended → returns `{userId, email, name, role, status}`; add `requireRole('admin'|'employee')` helpers. Locked ⇒ 403 everywhere.
3. All admin API routes: admin-only check FIRST, before parsing body.
4. Zod on every route; reject unknown fields where practical.
5. Rate-limit `/api/auth/*` and `/api/sync/sheet` (simple in-memory token bucket is acceptable for v1; document the limitation).
6. Never log OTPs/tokens/secrets. Never store raw passwords (existing bcrypt cost 10 pattern).
7. E-sign audit fields mandatory: method, signedBy, signedAt, IP, UA, consent text, PDF SHA-256.
8. `AUTH_SECRET` shared across services; production has no fallback (already enforced in frontend — portal must copy this behavior).
9. Apps Script sync endpoint: long random token in Script Properties; portal sends it server-side only (never to the browser).
10. Phase 10 includes a security pass against this list.

---

## 9. ENVIRONMENT MATRIX

| Variable | frontend | portal | notes |
|---|---|---|---|
| `AUTH_SECRET` | ✅ | ✅ | same value, ≥32 chars |
| `FIREBASE_PROJECT_ID` / `FIREBASE_CLIENT_EMAIL` / `FIREBASE_PRIVATE_KEY` | ✅ | ✅ | same service account |
| `SMTP_HOST/PORT/USER/PASS/FROM` | ✅ | ✅ | transactional sender |
| `GOOGLE_SHEETS_WEBAPP_URL` | ✅ | ✅ | Apps Script URL (server-side use in portal) |
| `SHEETS_SYNC_TOKEN` | – | ✅ | new; matches Apps Script property |
| `NEXT_PUBLIC_SITE_URL` | ✅ | ✅ | `https://amberflow.space` |
| `FIREBASE_STORAGE_BUCKET` | – | ✅ | documents storage |

Render: 2 Node web services (`digital-creative-agency` frontend, `amberflow-portal`) + optional static marketing deploy. Healthchecks: frontend `/login`, portal `/portal/login`.

---

## 10. PHASES

> Reminder: complete Section 0.1 loop for every phase.

### PHASE 0 — Deep Research & Decisions (no product code)
**Goal:** Eliminate unknowns before building.
**Research-First (record in `docs/PORTAL_RESEARCH.md` with links):**
1. PDF generation: compare `@react-pdf/renderer` vs `pdf-lib` vs Puppeteer on Render Node — pick one, note memory/bundle impact, verify current stable version API.
2. Firebase Admin SDK v14 — Storage upload + signed URL API (exact method names for this version).
3. nodemailer attachments + Gmail/domain SMTP deliverability (SPF/DKIM/DMARC checklist).
4. Apps Script Web App `doGet` behavior + quotas (URL fetch, execution limits) for the sync endpoint.
5. Next.js 14 multi-app monorepo: `transpilePackages`, workspace setup pitfalls.
6. Confirm role/status model here matches all Section 5 features (anything missing?).
**Build:** `PROGRESS.md` (phase tracker table), `docs/PORTAL_RESEARCH.md`. Update root `render.yaml` plan (do not deploy yet).
**DoD:** Decisions table (choice + why + doc link) for each research item. Zero product code. All decisions frozen.

### PHASE 1 — Foundation: workspaces, `@amberflow/core`, portal scaffold, lint fix
**Goal:** New app exists, code is shared, everything still builds.
**Build:**
1. Root `package.json` workspaces += `website/portal`, `packages/*`. Portal `package.json` named `amberflow-portal`.
2. Create `packages/core` and MOVE (git-aware) from `website/frontend/src/lib`: `auth/*`, `firebase/*`, `projects/*`, `email/*`; add `utils/`. Export via package `exports` map. Update ALL frontend imports to `@amberflow/core/...`; add `transpilePackages` to both next configs.
3. Portal scaffold: Next.js 14 App Router + TS strict + Tailwind + Framer Motion + lucide-react; global tokens copied from frontend (`globals.css` palette + typography utilities); base layout (no public marketing chrome); `/portal/login` shell; `middleware.ts` guarding `/admin/*` and `/work/*` by cookie presence (role check still server-side in routes — middleware is only a redirect nicety).
4. Fix lint tooling: upgrade to ESLint 9 + flat config (or align to ESLint 8 legacy config) so `npm run lint` passes in BOTH apps.
5. Extend `render.yaml` with portal service. Write both apps' `.env.example`.
**Gates:** `tsc --noEmit` ×2 apps; `next build` ×2 apps; lint ×2 apps; manually render frontend home/dashboard + portal login.
**DoD:** Both apps build green; frontend pixel-identical; portal login page renders in studio design; no source files duplicated between apps.
**Acceptance:** `git diff` shows frontend only moved imports; running `next start` for frontend serves all previous routes.

### PHASE 2 — Roles, locking, seeding, routing
**Goal:** 3 roles live; locks work instantly.
**Build:**
1. Extend `User` type: `role: 'user'|'employee'|'admin'`, `status`, lock metadata; keep back-compat (defaults: `user`/`active`).
2. `requireViewer` → include status; new `requireRole` helper in core; wire into existing routes.
3. Login route (both apps): reject `locked` with branded payload; redirect logic per role (user→main, admin/employee→portal).
4. Admin APIs: `POST /api/admin/users/:id/lock` / `unlock` (+audit +notification email), `POST /api/admin/employees` (create employee account; same OTP discipline or admin-set temp password → forced reset on first login — research says pick simplest secure: admin-set password + `mustResetPassword` flag).
5. Seed script (`packages/core/scripts/seed.ts`): create first admin (from env `SEED_ADMIN_EMAIL/PASSWORD`), one demo employee, `settings/defaults`, `counters`.
6. Main site: "account locked" screen; portal: role-aware home (`/admin` shell vs `/work` shell).
**Gates + DoD:** matrix tests from Section 3 pass (user↛portal, employee↛admin APIs, locked↛everything); lock takes effect on the user's very next request.
**Acceptance:** lock a test user → their existing session immediately 403s; unlock → restored.

### PHASE 3 — F1+F2: Sheet sync & Leads Inbox
**Build:**
1. Append `doGet` to the Apps Script project (Appendix A); set token in Script Properties; document deployment steps in `docs/SHEET_SYNC_SETUP.md`.
2. `/api/sync/sheet` (admin): fetch (10s timeout), normalize headers → `form{}` (trim, lowercase email key, parse numbers), `dedupeKey` upsert, per-run report `{fetched, created, updated, skipped}`. Idempotency test: run twice → second run creates 0.
3. Inbox UI per F2 (table, filters, search, drawer, notes, statuses, 24h SLA badge, last-synced chip, manual Refresh + auto-throttled sync).
**DoD:** Real rows from both sheets appear structured; rerun = 0 dupes; actions persist.
**Acceptance:** a fresh `start-project` submission appears in inbox ≤ 60s after refresh.

### PHASE 4 — F3: Proposal workflow
**Build:** Proposal builder UI (Section 5 F3), server routes (`POST/PATCH /api/proposals`, `POST /api/proposals/:id/send`), PDF via engine (basic renderer allowed this phase — full Template Studio is Phase 5), email + notification, lead status transitions, user-side **Proposals tab** on main dashboard (list, detail, Accept/Decline with confirm dialog, status chips). Accept handler stub → creates `projects` doc from proposal (kickoff doc pipeline lands in Phase 6).
**DoD:** Full loop on real email inbox: lead → proposal → user sees it on site → accept → project exists → admin sees `converted`.
**Acceptance:** totals correct (items/qty/tax/currency); proposal PDF matches screen.

### PHASE 5 — F5+F6: Document engine, Template Studio, seeds
**Build:** Everything in Section 5 F5/F6 + Section 6 engine + Section 7 emails; 8 templates seeded; numbering counters; Storage upload/download; documents center (admin): table w/ type/status filters, preview drawer (iframe of signed URL), resend, download; generation form auto-built from `fields[]`; "generate from project/lead" auto-prefill.
**DoD:** Each of the 8 templates: generate from real data → PDF correct (spot-check currency formatting, tables, page breaks) → email delivered with attachment/link.
**Acceptance:** Quotation for lead X matches the live proposal numbers in both PDF and email.

### PHASE 6 — F7: Onboarding form & agreement e-sign → kickoff
**Build:** onboarding form (10 fields, Section 5 F6#4) in user dashboard → stored + PDF; agreement auto-generation on proposal accept (email + portal); e-sign UI (reuse SignatureModal pattern from frontend, upgraded: scroll-to-end gate, typed/drawn, consent checkbox, legal name); backend records audit fields, stamps PDF + audit certificate page, SHA-256; auto-countersign; transitions: `document.signed`, `project.status → kickoff`, welcome email, notifications, activity entries.
**DoD:** Signed agreement PDF opens with signature image/text + certificate (name, email, time, IP, UA, hash); kickoff transition visible in both portals.
**Acceptance:** tamper test — regenerated PDF hash ≠ stored hash is detectable (document the check).

### PHASE 7 — F9: Employee panel & tasks
**Build:** tasks APIs (`/api/tasks` CRUD + assignment + comments + time logs) with Section 3 enforcement; employee Kanban/list; task detail drawer; admin task creation from project context + assignee picker (employees + admin self); workload view; strip financial fields for employees (explicit projection helper + test).
**DoD:** Employee A sees only A's tasks; cannot fetch B's; admin sees all; admin self-assignment works; time logs sum correctly.
**Acceptance:** negative RBAC tests green (direct API calls with employee token → 403 on admin endpoints).

### PHASE 8 — F8: Invoices & pricing chart
**Build:** payment schedule editor; invoice lifecycle (Section 5 F8) with viewed tracking + overdue computation; user invoice view + instructions; admin mark-paid/void/resend; pricing chart template generation; reminder email (manual button).
**DoD:** Numbering sequential; math matches schedule; paid flow complete; user download works from email link and portal.
**Acceptance:** 3 invoices generated → INV-YYYY-0001..0003; mark paid → dashboard reflects instantly.

### PHASE 9 — F10+F11+F12: Notifications, audit, settings, polish
**Build:** notification bell + page (both apps) + event matrix (document every event → recipients in `docs/NOTIFICATIONS.md`); audit log viewer; settings editor (F12) wired into template context; empty/loading/error states audit across ALL screens; modals ARIA + focus trap; mobile pass (≤390px); reduced-motion pass.
**DoD:** Every event matrix row creates exactly one notification per recipient + email where specified; zero screens with missing states.
**Acceptance:** event matrix fully exercised manually.

### PHASE 10 — FULL END-TO-END AUDIT (the "entire website check")
**Goal:** Prove the whole system works end-to-end, then produce the report.
**Build (automated, Playwright):** 4 storage-state fixtures (user, locked, employee, admin). Scenarios:
1. **Golden path:** new lead via sheet-sync → inbox → proposal → send → user accepts → agreement e-sign → kickoff → task assigned to employee → employee marks done → milestone → invoice → paid → welcome/completion notifications.
2. **Auth edge cases:** expired OTP, 5× wrong OTP lockout, locked login (branded screen), role redirects (user↛portal etc.).
3. **RBAC negative matrix:** Section 3 table as executable tests (direct API calls, not just UI).
4. **Sync idempotency:** double-run → 0 dupes. Malformed sheet row → surfaced, not crashed.
5. **Documents:** PDF text-extraction assertions (client name, number, totals, signature block) for quotation/invoice/agreement.
6. **Manual checks:** real email delivery to 2 external inboxes (user + studio) for the 6 email types; spam-folder check; dark-mode email rendering in Gmail web + mobile.
7. **Build/infra:** both apps `tsc`/`build`/`lint` clean; Lighthouse ≥ 90 (perf/a11y/best-practices/SEO) on: main home, user dashboard, portal admin home, portal employee home; security checklist re-run; verify live deploys (Render): `amberflow.space/login` 200, `portal.amberflow.space/portal/login` 200, headers present.
8. **Cross-browser/mobile:** Chromium + WebKit; 390px & 1440px viewports on golden path.
9. **Data integrity:** counters sequential, no orphan documents (documents ↔ projects ↔ users referential check script).
**Deliverable:** `docs/AUDIT_REPORT.md` — table of every scenario: PASS/FAIL, evidence (screenshot path or log excerpt), issues found, fixes applied, re-test result. Any FAIL left open must have a written risk note + workaround.
**DoD:** All P0/P1 issues fixed & re-verified; report complete; `PROGRESS.md` all phases green.

---

## 11. APPENDIX A — Apps Script sync endpoint (append to existing Web App script)

```javascript
// ── Sheet → Portal sync endpoint (GET) ──────────────────────────────
// Setup: Project Settings → Script Properties → SHEETS_SYNC_TOKEN = <64-char random>
// Deploy: Deploy → Manage deployments → Edit → New version (keep "Anyone" access)
const SHEET_NAMES = ['project', 'call'];

function doGet(e) {
  const props = PropertiesService.getScriptProperties();
  const expected = props.getProperty('SHEETS_SYNC_TOKEN');
  const provided = e && e.parameter ? e.parameter.token : '';
  if (!expected || provided !== expected) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: 'Unauthorized' }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const rows = [];
    SHEET_NAMES.forEach(function (name) {
      const sheet = book.getSheetByName(name);
      if (!sheet) return;
      const values = sheet.getDataRange().getValues();
      if (values.length < 2) return;
      const headers = values[0].map(function (h) { return String(h).trim(); });
      for (var r = 1; r < values.length; r++) {
        var record = {};
        headers.forEach(function (h, i) { if (h) record[h] = values[r][i]; });
        rows.push({ sheetName: name, rowIndex: r + 1, data: record });
      }
    });
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok', fetchedAt: new Date().toISOString(), rows: rows }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

## 12. APPENDIX B — Definition of Done checklist template (paste into PROGRESS.md per phase)

```
Phase N — <name>
[ ] Research items answered & documented
[ ] Files changed: ______
[ ] tsc --noEmit (frontend)      PASS/FAIL
[ ] tsc --noEmit (portal)        PASS/FAIL
[ ] next build (frontend)        PASS/FAIL
[ ] next build (portal)          PASS/FAIL
[ ] lint both apps               PASS/FAIL
[ ] unit tests (new logic)       PASS/FAIL  (n tests)
[ ] manual/E2E flow exercised    PASS/FAIL  (evidence: ______)
[ ] Errors found → fixed: (list with root cause)
[ ] BLOCKERS (if any): ______
[ ] PROGRESS.md updated · commit made: `phase-N: ______`
```

## 13. APPENDIX C — Suggested first prompt to the agent (copy-paste)

> Read `PORTAL_BUILD_PROMPT.md` in full. Then execute **Phase 0** exactly as specified: complete all research items, write `docs/PORTAL_RESEARCH.md` and `PROGRESS.md`, and stop. Show me the decisions table when done. Then proceed to Phase 1, and continue phase-by-phase following the AGENT EXECUTION CONTRACT — checking and fixing all errors at every gate, and finishing with the Phase 10 full audit.
