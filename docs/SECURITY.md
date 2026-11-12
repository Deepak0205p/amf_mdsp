# Security Guidelines

## 1. Authentication
- **Mechanism:** Stateless HS256 JWT (`amber_auth_token`) stored in an `HttpOnly`, `SameSite=Lax`, `Secure` (in production) cookie with a 7-day expiration.
- **Password Storage:** `bcryptjs` with salt rounds = `10`. Plaintext passwords are never persisted or logged.
- **Password Policy:** Minimum 8 characters, at least 1 uppercase letter, 1 lowercase letter, 1 number, and 1 special character.
- **First-Login Reset:** Employee accounts provisioned by admins have `mustResetPassword: true` and must complete `/api/auth/change-password` before accessing `/work`.

## 2. Authorization (Server-Side RBAC Matrix)
Every API route enforces role and lock checks server-side via `checkViewer()` and `checkRole()` in `@amberflow/core/auth/guards`:

| Capability | `user` (Client) | `employee` (Staff) | `admin` (Principal) | `locked` (Any Role) |
| --- | --- | --- | --- | --- |
| Public Pages & `/start-project` | Allowed | Allowed | Allowed | Allowed |
| Client Dashboard (`/dashboard`) | Own records only | Redirects to `/work` | Full access | `403` Account Locked |
| Employee Workbench (`/work`) | `403` Redirect to `/dashboard` | Assigned tasks only | Full access | `403` Account Locked |
| Admin Control Room (`/admin`) | `403` Forbidden | `403` Forbidden | Full access | `403` Account Locked |
| View Financials (Budgets, Invoices, Contracts) | Own projects only | **Never (Stripped server-side)** | Full access | `403` Account Locked |
| Lock / Unlock Users & Provision Staff | Denied | Denied | Allowed | Denied |

## 3. Instant Account Lock Enforcement
- JWT claims are **not** trusted for `role` or `status`.
- On every API request, `checkViewer()` looks up the user by `userId` in the store. If `user.status === 'locked'`, the guard immediately returns `{ ok: false, reason: 'locked' }` (`HTTP 403`), taking effect on the user's very next request.

## 4. Secrets & Environment Variables
- Never hard-code production credentials or expose private secrets (`AUTH_SECRET`, `FIREBASE_PRIVATE_KEY`, `SMTP_PASS`, `SHEETS_SYNC_TOKEN`) to the client bundle.
- Client-visible variables are strictly prefixed with `NEXT_PUBLIC_`.

## 5. API & Data Protection
- **Input Validation:** Every mutation endpoint validates inputs with `zod` before invoking store operations.
- **HTML Escaping in Templates:** Template interpolation (`{{variable_key}}`) HTML-escapes user values to prevent XSS in generated documents and emails.
- **Cryptographic E-Signature Audit:** Contract and agreement signatures compute a SHA-256 digest of the canonical contract content, signer name, timestamp, and method, recording client IP and User-Agent alongside the studio countersignature.
- **Firestore Security Rules:** `website/frontend/firestore.rules` denies all direct client SDK reads/writes (`allow read, write: if false;`); all database operations run through server-side Admin SDK / core stores.
