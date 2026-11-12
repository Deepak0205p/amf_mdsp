# API Documentation

## Conventions
- **Base URL:** Same-origin `/api/*` on both `website/frontend` (port 3000) and `website/portal` (port 3001).
- **Authentication:** `amber_auth_token` HttpOnly JWT cookie. Every protected endpoint calls `checkViewer()` or `checkRole(...)` which re-verifies the user's current `role` and `status` in the database.
- **Error Format:** `{ "error": "Human-readable message", "locked"?: boolean }`
- **Validation:** Server-side Zod schemas on all `POST`/`PATCH` request bodies.

---

## 1. Authentication Endpoints

### `POST /api/auth/login`
- **Purpose:** Authenticate client or staff user and set `amber_auth_token` cookie.
- **Request Body:** `{ email: string, password: string }`
- **Success Response (`200`):** `{ user: SafeUser, staff?: boolean, clientAccount?: boolean, redirectTo?: string, mustResetPassword?: boolean }`
- **Error Responses:** `400` invalid input, `401` invalid credentials, `403` `{ error, locked: true }` if account is locked.

### `POST /api/auth/send-otp` & `POST /api/auth/verify-otp`
- **Purpose:** Send 6-digit email verification / password-reset OTP and verify it to complete registration or password reset.
- **Success Response (`200`):** `{ success: true, user?: SafeUser }`

### `POST /api/auth/change-password`
- **Purpose:** Change password for authenticated user (clears `mustResetPassword`).
- **Required Permission:** Authenticated (`user`, `employee`, `admin`).

### `GET /api/auth/me` & `POST /api/auth/logout`
- **Purpose:** Retrieve current session viewer (`{ user: Viewer | null }`) or clear session cookie.

---

## 2. Lead & Sheet Sync Endpoints

### `POST /api/submit-lead`
- **Purpose:** Public endpoint for `/start-project` and `/contact` forms; persists lead to `leads` store and forwards to Google Sheets Web App if configured.
- **Required Permission:** Public.
- **Success Response (`200`):** `{ status: "ok", leadId: string }`

### `GET /api/leads` & `PATCH /api/leads`
- **Purpose:** List leads with SLA metadata (`GET`) or update lead status / append triage note (`PATCH`).
- **Required Permission:** `admin`.
- **PATCH Body:** `{ id: string, status?: LeadStatus, note?: string }`

### `POST /api/sync/sheet`
- **Purpose:** Trigger idempotent Google Sheets lead synchronization (`doGet` fetch + SHA-256 `dedupeKey` upsert).
- **Required Permission:** `admin`.
- **Success Response (`200`):** `{ status: "ok", fetched: number, created: number, updated: number, leads: Lead[] }`

---

## 3. Proposal Endpoints

### `GET /api/proposals` & `POST /api/proposals`
- **Purpose:** List proposals (`admin` sees all; `user` sees proposals matching their `userId` or `email`) or create/send a proposal (`admin` only).
- **POST Body (`admin`):** `{ leadId?: string, clientName: string, clientEmail: string, companyName?: string, title: string, scopeSummary: string, currency: string, taxPct: number, validUntil: string, items: Array<{ title, description, qty, unitPrice }>, terms?: string[], sendNow?: boolean }`

### `PATCH /api/proposals/[id]`
- **Purpose:**
  - `user` or `admin`: Accept or decline a proposal (`{ action: 'accept' | 'decline' }`). Accepting auto-creates a `Project`, an awaiting MSA `Contract`, and a `Document`.
  - `admin`: Update or send a draft proposal (`{ action: 'send' | 'update', ... }`).

---

## 4. Project, Onboarding, Contract E-Sign & Invoice Endpoints

### `GET /api/projects` & `POST /api/projects`
- **Purpose:** List projects for viewer (`user` sees own, `admin` sees all, `employee` sees assigned with financials redacted) or create a project (`admin`).

### `PATCH /api/projects/[id]`
- **Purpose:**
  - `updateMilestone` (`admin`): Toggle milestone status and recalculate project progress.
  - `submitOnboarding` (`user` | `admin`): Save the 10-field Client Onboarding Form on the project and create an `ONB-YYYY-NNNN` document record.
  - `createInvoice` (`admin`): Issue a sequential `INV-YYYY-NNNN` invoice on the project and documents store.
  - `updateInvoiceStatus` (`admin` | `user`): Mark invoice `paid` / `void` (`admin`) or `viewed` (`user`).

### `POST /api/projects/[id]/sign` & `GET /api/projects/[id]/sign`
- **Purpose:** Execute binding e-signature on a project contract (`POST`) with SHA-256 hash, IP, User-Agent, and studio auto-countersignature (transitioning project to `kickoff`), or download printable HTML certificate (`GET`).

---

## 5. Document Engine & Template Studio Endpoints

### `GET /api/templates` & `PATCH /api/templates`
- **Purpose:** List all 8 studio templates or update a template's `subject`, `bodyHtml`, and `fields[]` (bumps `version`).
- **Required Permission:** `admin`.

### `GET /api/documents`, `POST /api/documents`, `PATCH /api/documents`
- **Purpose:**
  - `GET`: List generated documents (`admin` sees all; `user` sees own).
  - `POST` (`admin`): Generate and optionally send a numbered document from a template + data variables.
  - `PATCH` (`user` | `admin`): Mark document viewed, signed, or paid.

---

## 6. Task & Employee Workbench Endpoints

### `GET /api/tasks`, `POST /api/tasks`, `PATCH /api/tasks`
- **Purpose:**
  - `GET`: List tasks (`employee` receives only tasks where `assigneeId === viewer.userId` with zero financial fields; `admin` receives all tasks + workload metrics).
  - `POST` (`admin`): Create and assign a task to an employee or admin.
  - `PATCH` (`employee` on own task | `admin` on any task): Update `status`, `priority`, `assigneeId`, append `comment`, or append `timeLog` (`{ minutes, note }`).

---

## 7. Admin User Governance, Notifications, Audit & Settings Endpoints

### `GET /api/admin/employees` & `POST /api/admin/employees`
- **Purpose:** List all users (`users`, `employees`, `admins`) for admin management or provision a new employee account with `mustResetPassword: true`.
- **Required Permission:** `admin`.

### `POST /api/admin/users/[id]/lock` & `POST /api/admin/users/[id]/unlock`
- **Purpose:** Immediately lock or unlock a user account and record an audit entry + notification.
- **Required Permission:** `admin`.

### `GET /api/notifications` & `PATCH /api/notifications`
- **Purpose:** List notifications for the current viewer and mark individual or all notifications as read.

### `GET /api/admin/audit` & `GET/PATCH /api/admin/settings`
- **Purpose:** Inspect immutable `auditLog` entries and read/update studio-wide `settings` (`admin` only, except public payment instructions subset included in client invoice views).
