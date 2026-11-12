# UX Flows

## Flow 1 — Inbound Lead Capture (`/start-project` → Leads Inbox)
1. Prospective client opens `/start-project`.
2. Completes Step 1 (Identity & Country/State/District/Postal cascade with phone validation).
3. Completes Step 2 (Selects capabilities such as Website Development, Mobile App Development, AI Agents, UI/UX Design).
4. Completes Step 3 (Enters project title, detailed scope, and target audience).
5. Completes Step 4 (Chooses location-calibrated budget tier and target timeline) and submits.
6. Client sees celebratory confirmation screen; `/api/submit-lead` persists the normalized lead into the shared `leads` store (`status: 'new'`) and forwards to Google Sheets if configured.
7. Admin opens `/admin` → **Leads Inbox**, sees the new lead with its 24h SLA status, and clicks **Create Proposal**.
- **Success:** Lead appears in Leads Inbox with zero duplicates; pre-fills Proposal Builder.
- **Failure:** Field-level validation errors highlight invalid postal code, phone, or empty required fields in `#FF5400`.

## Flow 2 — Client Registration & Authentication (`/signup`, `/login`, `/forgot-password`)
1. Client opens `/signup`, enters Full Name, Work Email, and strong password, and accepts Terms & Privacy Policy.
2. Submits Step 1 → `/api/auth/send-otp` generates a 6-digit verification code.
3. Client enters the 6-digit OTP → `/api/auth/verify-otp` creates the `user` account, sets the `amber_auth_token` HttpOnly cookie, links any existing proposals/projects matching the client's email, and redirects to `/dashboard`.
- **Success:** Authenticated session established; user lands on `/dashboard`.
- **Failure:** Invalid OTP or locked account displays a clear warm-editorial alert or the dedicated Account Locked screen.

## Flow 3 — Proposal Creation to Client Acceptance (`/admin` → `/dashboard`)
1. Admin in `/admin` (**Proposals** tab or from a Lead drawer) adds line items (`title`, `description`, `qty`, `unitPrice`), sets `currency`, `taxPct`, `validUntil`, and `terms[]`.
2. Admin clicks **Send Proposal** → Proposal status transitions to `'sent'`, lead status updates to `'proposal_sent'`, and an in-app notification is created for the client.
3. Client opens `/dashboard` → **Proposals** tab, inspects itemized breakdown and terms, and clicks **Accept Proposal** (or **Decline**).
4. Server marks proposal `'accepted'`, creates a new `Project` (`status: 'discovery'`), generates a binding Master Service Agreement (`Contract` + `Document`), and notifies both parties.
- **Success:** Project workspace and MSA contract immediately appear in the client's `/dashboard`.
- **Failure:** Expired or already-responded proposals return `409 Conflict` and disable action buttons.

## Flow 4 — Client Onboarding & Agreement E-Sign Kickoff (`/dashboard`)
1. Client navigates to `/dashboard` → **Onboarding & Contracts**.
2. Fills the 10-field **Client Onboarding Form** (company legal name, decision maker, brand guidelines status, domain/DNS readiness, hosting/cloud access, analytics access, content readiness, primary communication channel, cadence, additional notes) and saves.
3. Client clicks **Review & Sign** on the awaiting Master Service Agreement.
4. Scrolls through all contract clauses in `SignatureModal`, chooses **Draw** (canvas) or **Type** signature, enters full legal name, checks the binding consent checkbox, and clicks **Sign & Execute Agreement**.
5. Server validates inputs, computes the SHA-256 certificate hash, stamps client signature + studio auto-countersignature, transitions `project.status` to `'kickoff'`, and generates a downloadable signed copy.
- **Success:** Contract badge turns `'signed'`, project status becomes `'kickoff'`, and downloadable audit certificate is unlocked.
- **Failure:** Missing legal name, unchecked consent, or empty signature blocks submission with inline error message.

## Flow 5 — Admin Document Generation & Template Studio (`/admin`)
1. Admin opens `/admin` → **Documents & Templates**.
2. In **Template Studio**, admin can inspect or edit any of the 8 seeded templates (`welcome_email`, `quotation`, `agreement`, `onboarding_form`, `invoice`, `pricing_chart`, `deliverables`, `proposal_doc`), bumping template version on save.
3. In **Generate Document**, admin selects a template, picks a Project or Lead to auto-populate variables, fills any remaining required fields, previews the rendered HTML/certificate, and clicks **Issue & Send Document**.
- **Success:** Sequential document number (`QUO/AGR/ONB/INV/PRC/DLV-YYYY-NNNN`) is assigned and visible in both Admin and Client portals.
- **Failure:** Empty required template variables block sending and list the missing fields.

## Flow 6 — Task Assignment & Employee Workbench (`/admin` → `/work`)
1. Admin opens `/admin` → **Tasks & Team**, creates a task linked to a project, assigns it to an employee (or self), and sets priority (`low` | `normal` | `high` | `urgent`) and `dueDate`.
2. Employee logs in at `/portal/login` and lands on `/work`.
3. Employee switches between **Kanban Board** and **List View**, filters by Today / Overdue / Upcoming, opens a task drawer, updates status (`todo` → `in_progress` → `blocked` → `done`), posts a progress comment, and logs minutes worked.
- **Success:** Task status, comments, and weekly logged minutes update in real time; Admin **Team Workload** reflects updated hours and open task counts.
- **Failure:** Employee attempting to access `/admin` or financial fields is blocked server-side (`403 Forbidden` / stripped payload).

## Flow 7 — Milestone Invoicing & Settlement (`/admin` → `/dashboard`)
1. Admin opens `/admin` → **Projects & Invoices**, creates a milestone invoice (`INV-YYYY-NNNN`) with amount, currency, and due date.
2. Client opens `/dashboard` → **Invoices & Billing**, views UPI and bank transfer instructions (from studio settings), and opens the printable invoice statement (auto-recording `viewed`).
3. Once payment clears, Admin clicks **Mark Paid** in `/admin`.
- **Success:** Invoice status updates to `'paid'` with `paidAt` timestamp; client's outstanding balance metric drops immediately.
