# Database & Data Model

## 1. Database Engine
- **Primary Database:** Google Cloud Firestore (accessed exclusively server-side via `firebase-admin`).
- **Local / Preview Persistence Mirror:** Deterministic JSON document collections in the monorepo root `.data/` directory (`users.json`, `leads.json`, `proposals.json`, `projects.json`, `documents.json`, `templates.json`, `tasks.json`, `notifications.json`, `counters.json`, `audit.json`, `settings.json`).

## 2. Naming Conventions
- **Collections:** camelCase plural (`users`, `leads`, `proposals`, `projects`, `documents`, `templates`, `tasks`, `notifications`, `counters`, `auditLog`, `settings`).
- **Primary Keys:** Prefixed UUID strings (`usr_`, `lead_`, `prp_`, `prj_`, `doc_`, `tpl_`, `tsk_`, `ntf_`, `aud_`).
- **Sequential Human Numbers:** `<PREFIX>-<YYYY>-<NNNN>` (`PRP-2026-0001`, `QUO-2026-0001`, `AGR-2026-0001`, `ONB-2026-0001`, `INV-2026-0001`, `PRC-2026-0001`, `DLV-2026-0001`).
- **Timestamps:** ISO 8601 UTC strings (`createdAt`, `updatedAt`, `sentAt`, `signedAt`, `paidAt`).

## 3. Collections / Tables

### `users`
- **Purpose:** Stores all platform accounts across clients, employees, and admins.
- **Fields:** `id`, `name`, `email`, `passwordHash`, `role` (`'user' | 'employee' | 'admin'`), `status` (`'active' | 'locked'`), `emailVerified`, `mustResetPassword`, `lockedAt`, `lockedBy`, `employeeMeta` (`{ title, skills[], capacityHoursWeek }`), `createdAt`, `updatedAt`.

### `leads`
- **Purpose:** Inbound project inquiries from `/start-project` and Google Sheets sync.
- **Fields:** `id`, `dedupeKey` (SHA-256 hex), `source` (`'web_form' | 'sheet_project' | 'sheet_call'`), `form` (`{ fullName, email, companyName, phone, country, state, district, postalCode, fullAddress, services[], projectTitle, projectScope, targetAudience, budgetRange, desiredTimeline, referralSource, submittedAt }`), `status` (`'new' | 'triaged' | 'proposal_sent' | 'converted' | 'archived' | 'spam'`), `notes` (`Array<{ id, author, body, at }>`), `linkedUserId`, `linkedProposalId`, `fetchedAt`, `updatedAt`.

### `proposals`
- **Purpose:** Commercial proposals created by admins and reviewed/accepted by clients.
- **Fields:** `id`, `number` (`PRP-YYYY-NNNN`), `leadId`, `userId`, `clientName`, `clientEmail`, `companyName`, `title`, `scopeSummary`, `items` (`Array<{ id, title, description, qty, unitPrice, amount }>`), `currency`, `subtotal`, `taxPct`, `taxAmount`, `total`, `validUntil`, `terms` (`string[]`), `status` (`'draft' | 'sent' | 'accepted' | 'declined' | 'expired'`), `sentAt`, `respondedAt`, `projectId`, `createdBy`, `createdAt`, `updatedAt`.

### `projects`
- **Purpose:** Active client workspaces tracking milestones, deliverables, onboarding, contracts, and invoices.
- **Fields:** `id`, `sourceProposalId`, `clientId`, `clientName`, `clientEmail`, `title`, `service`, `description`, `status` (`'discovery' | 'kickoff' | 'in_progress' | 'review' | 'launched' | 'paused'`), `health` (`'on_track' | 'at_risk' | 'blocked'`), `progress` (`0–100`), `budget`, `currency`, `startDate`, `targetDate`, `stagingUrl`, `repositoryUrl`, `team[]`, `milestones[]`, `deliverables[]`, `contracts[]`, `invoices[]`, `onboarding` (`OnboardingSubmission`), `activity[]`, `createdAt`, `updatedAt`.

### `documents`
- **Purpose:** Generated studio documents (Quotations, Agreements, Onboarding Forms, Invoices, Pricing Charts, Deliverables, Welcome letters).
- **Fields:** `id`, `number`, `type` (`'welcome_email' | 'quotation' | 'agreement' | 'onboarding_form' | 'invoice' | 'pricing_chart' | 'deliverables' | 'proposal_doc'`), `title`, `projectId`, `userId`, `clientName`, `clientEmail`, `templateId`, `data` (`Record<string, string>`), `renderedHtml`, `status` (`'draft' | 'sent' | 'viewed' | 'signed' | 'paid' | 'overdue' | 'void'`), `signature` (`{ method, value, signedBy, signedAt, ip, userAgent, consent, contentSha256, countersignedBy, countersignedAt }`), `createdAt`, `sentAt`, `viewedAt`, `paidAt`, `dueDate`.

### `templates`
- **Purpose:** Versioned HTML/variable templates powering the Document Engine & Template Studio.
- **Fields:** `id`, `type`, `name`, `version`, `subject`, `bodyHtml`, `fields` (`Array<{ key, label, type, required, placeholder?, defaultValue? }>`), `updatedAt`, `updatedBy`.

### `tasks`
- **Purpose:** Delivery tasks assigned to studio employees or admins.
- **Fields:** `id`, `projectId`, `projectTitle`, `title`, `description`, `assigneeId`, `assigneeName`, `assigneeEmail`, `createdBy`, `status` (`'todo' | 'in_progress' | 'blocked' | 'done'`), `priority` (`'low' | 'normal' | 'high' | 'urgent'`), `dueDate`, `comments` (`Array<{ id, authorId, authorName, body, at }>`), `timeLogs` (`Array<{ id, userId, userName, minutes, note, at }>`), `completedAt`, `createdAt`, `updatedAt`.

### `notifications`
- **Purpose:** In-app notification stream for clients, employees, and admins.
- **Fields:** `id`, `userId`, `userEmail`, `type`, `title`, `body`, `link`, `read` (`boolean`), `createdAt`.

### `counters`, `auditLog`, `settings`
- **`counters`:** `{ id: 'PRP-2026', seq: number }` for atomic sequential numbering.
- **`auditLog`:** `{ id, actorId, actorEmail, actorRole, action, targetType, targetId, meta, ip, at }`.
- **`settings`:** `{ studioName, studioEmail, studioPhone, studioAddress, gstin, upiId, bankDetails, defaultTaxPct, proposalValidityDays, governingLaw, updatedAt }`.

## 4. Relationships
- `leads` (1) → (0..N) `proposals` via `leadId`.
- `proposals` (1) → (0..1) `projects` via `sourceProposalId` / `projectId`.
- `users` (1) → (0..N) `projects` via `clientId` or normalized `clientEmail`.
- `projects` (1) → (0..N) `tasks`, `documents`, `milestones`, `contracts`, `invoices`.
- `users` (`employee` | `admin`) (1) → (0..N) `tasks` via `assigneeId`.

## 5. Constraints & Data Validation
- `users.email` is unique (normalized lowercase, trimmed).
- `leads.dedupeKey` is unique (`sha256(source|email|submittedAt|projectTitle)`).
- All monetary calculations (`subtotal`, `taxAmount`, `total`) are rounded to 2 decimal places (`Math.round(n * 100) / 100`) and paired with explicit ISO currency codes (`INR`, `USD`, `EUR`, `GBP`, `AED`).

## 6. Soft Delete & Auditing
- Entities use status transitions (`'archived'`, `'spam'`, `'void'`, `'locked'`) rather than destructive deletion.
- Every admin action (user lock/unlock, employee creation, lead status update, proposal send, document issue, invoice settlement, task assignment, settings update) appends an immutable record to `auditLog`.

## 7. Sensitive Data
- Passwords are never stored in plain text; only `bcrypt` (cost 10) hashes are persisted in `users.passwordHash`, and `toSafeUser()` strips `passwordHash` before returning user objects.
- Employee task endpoints strip all financial fields (`budget`, `contracts`, `invoices`, `paymentSchedule`) before serialization.

## 8. Seed Data
- `packages/core` automatically seeds default studio settings, all 8 document templates, and demo accounts/records when the store is empty:
  - **Admin:** `admin@amberflow.space` / `Admin@2026!`
  - **Employee:** `dev@amberflow.space` / `Employee@2026!`
  - **Client:** `client@acme.io` / `Client@2026!`
  - **Demo Records:** Sample leads (including one >24h SLA breach), an active sent proposal ready for client acceptance, an active project with milestones/deliverables/awaiting MSA contract/invoices, generated documents, and assigned employee tasks.
