# Product Requirements Document (PRD)

## 1. Product Overview
- **Product Name:** Amber Flow Studio Platform
- **One-Line Description:** An end-to-end digital engineering studio showcase, interactive project configurator, client delivery portal, and internal admin/employee operations suite.
- **Product Type:** B2B Digital Agency Showcase + Multi-Role SaaS Operations Portal
- **Primary Platform:** Web (Responsive Desktop & Mobile across two Next.js applications backed by `@amberflow/core`)

## 2. Problem
- **What problem are we solving?** Digital engineering studios struggle with disconnected workflows between inbound lead capture, proposal generation, contract e-signing, project onboarding, internal task delivery, and milestone invoicing.
- **Why does this problem matter?** Prospective clients expect a proposal within 24 hours and transparent visibility into deliverables, agreements, and invoices. Internally, studio principals need a unified control room to triage leads, issue agreements, and assign tasks to employees without exposing confidential client pricing or financial margins to delivery staff.
- **How are users solving this today?** Scattered spreadsheets, manual PDF attachments, disconnected task boards, and inconsistent visual themes across public and internal pages.

## 3. Goal
- **Primary Goal:** Deliver a unified, production-grade platform under the **Warm Editorial Cream & Orange** aesthetic that connects the public website, client portal (`/dashboard`), admin control room (`/admin`), and employee workbench (`/work`) over a single authoritative core engine (`@amberflow/core`).
- **Secondary Goals:**
  - Enforce a 24-hour lead response SLA via automated lead deduplication and visual SLA indicators.
  - Automate the transition from Proposal Acceptance → Master Service Agreement E-Sign → Project Kickoff.
  - Guarantee strict server-side Role-Based Access Control (RBAC) and financial data stripping for employee accounts.

## 4. Target Users

### User Type 1 — Client (`user`)
- **Description:** Founders, CTOs, and marketing leaders commissioning web engineering, mobile apps, AI automation, or design systems.
- **Needs:**
  - Scope a project quickly with transparent, location-aware budget and timeline estimates.
  - Review itemized proposals and accept or decline online.
  - Complete project onboarding checklists and e-sign Master Service Agreements with downloadable audit certificates.
  - Track milestone progress, deliverables, and pay milestone invoices.
- **Pain Points:** Opaque agency pricing, slow contract turnarounds, and lack of real-time build visibility.

### User Type 2 — Studio Employee (`employee`)
- **Description:** Engineers, designers, and AI specialists executing assigned project tasks.
- **Needs:**
  - View assigned tasks across Kanban and list views filtered by Today, Overdue, and Upcoming.
  - Update task statuses (`todo`, `in_progress`, `blocked`, `done`), post technical comments, and log minutes worked.
- **Pain Points:** Cluttered admin interfaces or accidental exposure to client billing data.

### User Type 3 — Studio Principal / Admin (`admin`)
- **Description:** Agency founders and operations managers overseeing sales, legal, delivery, and billing.
- **Needs:**
  - Sync and triage leads from the website configurator and Google Sheets with 24h SLA tracking.
  - Build and send itemized proposals (`PRP-YYYY-NNNN`) that convert directly into projects and agreements.
  - Generate standardized studio documents from 8 editable templates (`QUO`, `AGR`, `ONB`, `INV`, `PRC`, `DLV`, `PRP`, `WLC`).
  - Assign tasks to employees or self, monitor team workload capacity, issue sequential invoices, lock/unlock user accounts, and audit all platform actions.
- **Pain Points:** Manual copy-pasting between lead forms, proposals, contracts, and invoices.

## 5. User Stories
- As a **prospective client**, I want to configure my project scope, location, budget, and timeline in a 4-step wizard so that I receive an accurate proposal within 24 hours.
- As a **client (`user`)**, I want to review and accept a studio proposal in my dashboard so that my project workspace and Master Service Agreement are automatically provisioned.
- As a **client (`user`)**, I want to submit my 10-field onboarding checklist and e-sign my contract (drawn or typed signature) so that my project transitions to active kickoff.
- As an **admin (`admin`)**, I want to sync inbound leads, add triage notes, and convert a lead into an itemized proposal in one click so that no lead breaches the 24-hour SLA.
- As an **admin (`admin`)**, I want to generate documents from templates, issue milestone invoices, and mark invoices paid so that project financials stay accurate.
- As an **admin (`admin`)**, I want to provision employees, assign tasks, and lock/unlock accounts with instant session enforcement so that studio security is maintained.
- As an **employee (`employee`)**, I want to move my assigned tasks across statuses, add comments, and log work minutes without seeing any financial fields.

## 6. Core Features

### Feature 1 — Leads Inbox & Sheet Sync (F1 & F2)
- **Purpose:** Centralize inbound leads from `/start-project` and Google Sheets with idempotent deduplication and 24-hour SLA tracking.
- **User Flow:** Admin opens Leads Inbox → clicks Sync Sheet (or views live web leads) → filters by status/service/search → opens Lead Detail Drawer → adds triage notes or changes status → clicks "Create Proposal".
- **Inputs:** Lead payload (`fullName`, `email`, `companyName`, `services[]`, `projectTitle`, `projectScope`, `budgetRange`, `desiredTimeline`, `country`, `state`, `district`, `postalCode`, `phone`).
- **Outputs:** Normalized `Lead` record with deterministic `dedupeKey`, SLA badge (`SLA Breached >24h` if `status === 'new'` and older than 24h), and prefilled proposal draft.
- **Acceptance Criteria:**
  - Re-running sync on identical rows creates zero duplicate leads.
  - Submissions from `/api/submit-lead` immediately persist into the shared `leads` store in addition to optional Google Sheets forwarding.
- **Edge Cases:** Malformed rows or missing timestamps default gracefully without failing the batch sync.

### Feature 2 — Proposal Builder & Client Acceptance Loop (F3)
- **Purpose:** Author itemized commercial proposals and allow clients to accept or decline them directly in the Client Portal.
- **User Flow:** Admin builds proposal with line items (`qty * unitPrice`), currency, tax %, validity date, and terms → sends proposal → Client views proposal in `/dashboard` Proposals tab → clicks Accept → Server creates Project + MSA Contract + Kickoff Document + Notifications.
- **Inputs:** `leadId`, `clientEmail`, `clientName`, `title`, `scopeSummary`, `items[]`, `currency`, `taxPct`, `validUntil`, `terms[]`.
- **Outputs:** Sequential `PRP-YYYY-NNNN` proposal, auto-calculated `subtotal`, `taxAmount`, `total`, and converted `Project` on acceptance.
- **Acceptance Criteria:**
  - Line item totals, tax amounts, and grand totals compute deterministically.
  - Accepting a proposal transitions `proposal.status` to `'accepted'`, `lead.status` to `'converted'`, and creates a linked `Project` with a ready-to-sign agreement.
- **Edge Cases:** Declining a proposal records `respondedAt` and notifies the admin without provisioning a project.

### Feature 3 — Document Engine & 8-Template Studio (F5 & F6)
- **Purpose:** Manage 8 versioned studio templates and generate formal numbered documents (`QUO`, `AGR`, `ONB`, `INV`, `PRC`, `DLV`, `PRP`, `WLC`).
- **User Flow:** Admin selects template in Template Studio → edits template HTML/fields or clicks Generate Document → selects Project/Lead context to auto-fill variables → previews rendered document → sends to client.
- **Inputs:** `templateId`, `projectId` / `leadId`, variable key-value `data{}`.
- **Outputs:** Versioned `Template` updates and numbered `Document` records visible to the client and admin.
- **Acceptance Criteria:**
  - All 8 templates are seeded by default with structured `fields[]` definitions.
  - Missing required variables block sending and clearly identify the missing keys.

### Feature 4 — Client Onboarding Form & Agreement E-Sign Kickoff (F7)
- **Purpose:** Capture structured client onboarding assets and execute legally auditable e-signatures that trigger project kickoff.
- **User Flow:** Client fills 10-field Onboarding Form in `/dashboard` → opens awaiting Contract/Agreement → scrolls through clauses → selects Draw or Type signature → enters legal name + checks consent → submits.
- **Inputs:** Onboarding checklist fields + Signature payload (`method`, `signatureValue`, `signedBy`, `consent`).
- **Outputs:** Stored onboarding record, signed contract with SHA-256 content hash, IP, User-Agent, studio auto-countersignature, project status transition to `'kickoff'`, and downloadable HTML/printable signed certificate.
- **Acceptance Criteria:**
  - Cannot sign an already-signed contract (`409 Conflict`).
  - Signing records audit metadata, generates a SHA-256 digest, updates project status to `'kickoff'`, and writes an activity event + notification.

### Feature 5 — Invoices & Milestone Payment Schedule (F8)
- **Purpose:** Track project payment schedules, issue sequential invoices (`INV-YYYY-NNNN`), display UPI/bank instructions, and record settlements.
- **User Flow:** Admin creates invoice linked to a project/milestone → Client opens invoice in `/dashboard` (status auto-updates to `'viewed'` / `'due'`) → Admin marks invoice `'paid'` or `'void'`.
- **Inputs:** `projectId`, `label`, `amount`, `currency`, `dueAt`, `items[]`.
- **Outputs:** Sequential invoice record on both project and documents stores, updated outstanding balance metrics, and notifications.
- **Acceptance Criteria:**
  - Sequential numbering never collides.
  - Marking an invoice paid immediately updates client dashboard metrics and project activity feed.

### Feature 6 — Employee Workbench, Task Board & Financial Isolation (F9)
- **Purpose:** Enable admins to assign project tasks (to employees or self) and allow employees to execute work and log time with zero visibility into financial data.
- **User Flow:** Admin creates task with assignee, priority, and due date → Employee logs into `/work` → views Kanban/List → updates task status, posts comment, or logs minutes → Admin reviews Team Workload summary.
- **Inputs:** Task payload (`projectId`, `title`, `description`, `assigneeId`, `priority`, `dueDate`), status updates, comments, time logs (`minutes`, `note`).
- **Outputs:** Updated `Task` records, aggregated weekly minutes, and workload capacity metrics.
- **Acceptance Criteria:**
  - Employees only see tasks assigned to their `userId`.
  - All employee API responses pass through server-side financial redaction (`budget`, `contracts`, `invoices`, `unitPrice` stripped).

### Feature 7 — Instant User Locking, Notifications, Audit Log & Settings (F4, F10, F11, F12)
- **Purpose:** Provide full operational governance over accounts, system-wide event notifications, immutable audit trails, and studio configuration.
- **Acceptance Criteria:**
  - Locking a user takes effect on their very next API request (`403` with `locked: true`) without waiting for JWT expiration.
  - Every admin mutation writes an entry to `auditLog`.

## 7. Non-Goals
- Third-party payment gateway checkout redirects (invoices use studio bank/UPI wire instructions and admin settlement verification).
- Unauthenticated public access to client or internal workspaces.
- Dark-mode theme toggles (the platform is standardized on the single Warm Editorial Cream & Orange visual identity).

## 8. MVP Scope
- **Must Have:** All 7 Core Features above (`F1`–`F12`), unified Warm Editorial Cream & Orange UI across both apps, seeded demo fixtures for all 3 roles, and unit tests for core business logic.
- **Nice to Have:** Printable signed contract and invoice views directly from the browser.

## 9. Success Metrics
- **Primary Metrics:**
  - 100% of pages across `website/frontend` and `website/portal` adhere to `DESIGN_SYSTEM.md` (Warm Editorial Cream & Orange).
  - 0 TypeScript errors, 0 ESLint errors, and 100% passing unit tests in `@amberflow/core`.
  - < 24h lead response SLA visibility in Admin Leads Inbox.

## 10. Constraints
- **Technical:** Next.js 16 App Router across two workspace apps (`website/frontend` and `website/portal`) sharing `@amberflow/core`. Node >= 22.
- **Design:** Strict adherence to `MDNichromeTest`, `NeueMontreal`, and `JetBrains Mono` (`tabular-nums`) on `#F8EEE8` / `#FDF8F5` / `#F9E2E1` surfaces with `#FF5400` studio orange accents.

## 11. Assumptions
- In local/preview environments where production Firebase Admin or SMTP credentials are not configured, `@amberflow/core` automatically persists all collections to the shared workspace `.data/` directory so both apps share state seamlessly.

## 12. Open Questions
- None. All product, design, architectural, and cleanup questions were resolved and confirmed with the user.

## 13. Definition of Done
- See `docs/AGENTS.md` Section 4 (Single shared Definition of Done).
