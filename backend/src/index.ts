import { Hono } from "hono";
import { cors } from "hono/cors";

const app = new Hono();

const ALLOWED_ORIGINS = new Set([
  "https://amberflow-frontend.pages.dev",
  "https://amberflow.space",
  "https://www.amberflow.space",
  "http://localhost:3000",
]);

app.use(
  "*",
  cors({
    origin: (origin) => {
      if (!origin) return "https://amberflow.space";
      return ALLOWED_ORIGINS.has(origin) ? origin : "";
    },
    allowMethods: ["GET", "POST", "OPTIONS"],
    allowHeaders: ["Content-Type", "Authorization"],
    credentials: true,
    maxAge: 86400,
  })
);

interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  summary: string;
  deliverables: string[];
  timeline: string;
}

interface ProjectSummary {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: string;
  year: number;
  summary: string;
  metrics: Record<string, string>;
}

const SERVICES: ServiceItem[] = [
  {
    id: "svc-product-design",
    slug: "product-design",
    title: "Product Design & UX",
    category: "Design",
    summary: "End-to-end digital product design from discovery and wireframes to high-fidelity design systems.",
    deliverables: ["User Research", "UX Architecture", "Design System", "Interactive Prototypes"],
    timeline: "4–8 weeks",
  },
  {
    id: "svc-web-engineering",
    slug: "web-engineering",
    title: "Full-Stack Web Engineering",
    category: "Engineering",
    summary: "Modern web applications built with React, Next.js, TypeScript, and edge-native backends.",
    deliverables: ["Frontend Architecture", "API Development", "Performance Optimization", "CI/CD Setup"],
    timeline: "6–12 weeks",
  },
  {
    id: "svc-brand-identity",
    slug: "brand-identity",
    title: "Brand Identity & Web Presence",
    category: "Brand",
    summary: "Cohesive visual identities, typography systems, and high-converting marketing sites.",
    deliverables: ["Visual Identity", "Brand Guidelines", "Marketing Website", "Motion Direction"],
    timeline: "3–6 weeks",
  },
  {
    id: "svc-ai-automation",
    slug: "ai-automation",
    title: "AI Integration & Automation",
    category: "Engineering",
    summary: "Custom LLM workflows, intelligent search, and automated operational pipelines.",
    deliverables: ["Workflow Audit", "LLM Integration", "Evaluation Suite", "Monitoring Dashboard"],
    timeline: "4–10 weeks",
  },
];

const PROJECTS: ProjectSummary[] = [
  {
    id: "prj-solaris-pay",
    slug: "solaris-pay",
    title: "Solaris Pay Merchant Portal",
    client: "Solaris Fintech",
    category: "Web Engineering",
    year: 2026,
    summary: "Real-time settlement dashboard and API developer portal serving over 12,000 merchants.",
    metrics: { loadTime: "0.9s", conversionLift: "+34%", uptime: "99.98%" },
  },
  {
    id: "prj-verbena-health",
    slug: "verbena-health",
    title: "Verbena Patient Companion",
    client: "Verbena Health",
    category: "Product Design",
    year: 2026,
    summary: "Accessible telehealth booking and care-plan tracking experience designed for mobile-first patients.",
    metrics: { taskCompletion: "96%", nps: "74", bookingTime: "-48%" },
  },
  {
    id: "prj-kestrel-labs",
    slug: "kestrel-labs",
    title: "Kestrel Labs Brand & Site",
    client: "Kestrel Robotics",
    category: "Brand Identity",
    year: 2025,
    summary: "Complete visual rebrand and interactive launch site for an autonomous warehouse robotics startup.",
    metrics: { inboundLeads: "3.1x", avgSession: "3m 42s" },
  },
];

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === "string" && value.trim().length > 0;

const isValidEmail = (value: string): boolean =>
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

app.get("/api/health", (c) => {
  return c.json({
    status: "ok",
    service: "amberflow-api",
    timestamp: new Date().toISOString(),
  });
});

app.get("/api/auth/me", (c) => {
  return c.json({
    user: null,
    authenticated: false,
  });
});

app.get("/api/services", (c) => {
  return c.json({
    services: SERVICES,
    count: SERVICES.length,
  });
});

app.get("/api/projects", (c) => {
  return c.json({
    projects: PROJECTS,
    count: PROJECTS.length,
  });
});

app.post("/api/submit-lead", async (c) => {
  let body: Record<string, unknown>;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ ok: false, error: "Invalid JSON body" }, 400);
  }

  const fullName = body.fullName;
  const email = body.email;
  const projectTitle = body.projectTitle;

  const errors: string[] = [];
  if (!isNonEmptyString(fullName)) errors.push("fullName is required");
  if (!isNonEmptyString(email) || !isValidEmail(email)) {
    errors.push("a valid email is required");
  }
  if (!isNonEmptyString(projectTitle)) errors.push("projectTitle is required");

  if (errors.length > 0) {
    return c.json({ ok: false, error: errors.join(", "), errors }, 400);
  }

  const id = `lead_${crypto.randomUUID().slice(0, 8)}`;
  return c.json(
    {
      ok: true,
      id,
      receivedAt: new Date().toISOString(),
    },
    201
  );
});

app.post("/api/contact", async (c) => {
  let body: Record<string, unknown>;
  try {
    body = await c.req.json();
  } catch {
    return c.json({ ok: false, error: "Invalid JSON body" }, 400);
  }

  const name = body.name;
  const email = body.email;
  const message = body.message;

  const errors: string[] = [];
  if (!isNonEmptyString(name)) errors.push("name is required");
  if (!isNonEmptyString(email) || !isValidEmail(email)) {
    errors.push("a valid email is required");
  }
  if (!isNonEmptyString(message)) errors.push("message is required");

  if (errors.length > 0) {
    return c.json({ ok: false, error: errors.join(", "), errors }, 400);
  }

  return c.json(
    {
      ok: true,
      receivedAt: new Date().toISOString(),
    },
    201
  );
});

app.notFound((c) => {
  return c.json({ ok: false, error: "Not Found" }, 404);
});

app.onError((err, c) => {
  console.error("Unhandled error:", err);
  return c.json({ ok: false, error: "Internal Server Error" }, 500);
});

export default app;
