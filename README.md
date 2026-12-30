# Amber Flow (`amf_mdsp`)

Monorepo for the Amber Flow digital creative agency website, client portal, and backend API.

## Repository Structure

```text
.
├── website/
│   ├── frontend/   # Main agency website (Next.js 16, React 19, Tailwind CSS, Framer Motion, GSAP)
│   └── portal/     # Client & admin portal (Next.js 16, React 19, Tailwind CSS, port 3001)
└── backend/        # API service (Hono on Cloudflare Workers)
```

## Prerequisites

- Node.js `>= 22`
- npm

## Getting Started

Install dependencies from the repository root:

```bash
npm install
```

### Run locally

```bash
# Main frontend (http://localhost:3000)
npm run dev

# Portal (http://localhost:3001)
npm run dev:portal

# Backend API (Cloudflare Workers local dev)
npm run dev --workspace=backend
```

## Scripts

### Root / Frontend (`website/frontend`)

- `npm run build` — Build the frontend production bundle
- `npm run start` — Start the frontend production server
- `npm run lint` — Lint the frontend workspace

> **Static export:** Set `STATIC_EXPORT=1` when building `website/frontend` to generate a static `out/` export (`trailingSlash: true`).

### Portal (`website/portal`)

- `npm run build:portal` — Build the portal production bundle
- `npm run lint:portal` — Lint the portal workspace

### Backend (`backend`)

- `npm run dev --workspace=backend` — Run locally with Wrangler
- `npm run deploy --workspace=backend` — Deploy to Cloudflare Workers (`amberflow-api`)
- `npm run typecheck --workspace=backend` — Type-check with TypeScript

## Deployment

- **Backend:** Configured via `backend/wrangler.jsonc` (`amberflow-api`). Deploy using `npm run deploy --workspace=backend`.
- **Frontend & Portal:** Standard Next.js builds targeting Node hosting, or static export via `STATIC_EXPORT=1` for `website/frontend`.
