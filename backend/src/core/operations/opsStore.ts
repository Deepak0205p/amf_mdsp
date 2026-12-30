import { createHash, randomUUID } from 'crypto';
import type { Viewer } from '../auth/guards';
import { listAllUsers } from '../auth/userStore';
import { logAudit } from '../audit/auditStore';
import { createProject, readAllProjects } from '../projects/projectStore';
import { nextSequenceNumber, readJsonStore, writeJsonStore } from '../utils/dataDir';
import {
  type AppNotification,
  calculateProposalTotals,
  type DocumentStatus,
  type DocumentType,
  findMissingRequiredFields,
  type Lead,
  type LeadFormPayload,
  type LeadNote,
  type LeadStatus,
  type Proposal,
  type ProposalItem,
  type ProposalStatus,
  renderTemplateString,
  type StudioDocument,
  type StudioSettings,
  type StudioTemplate,
  type Task,
  type TaskComment,
  type TaskPriority,
  type TaskStatus,
  type TemplateField,
  type WorkloadSummaryItem,
} from '../projects/types';

const LEADS_FILE = 'leads.json';
const PROPOSALS_FILE = 'proposals.json';
const TEMPLATES_FILE = 'templates.json';
const DOCUMENTS_FILE = 'documents.json';
const TASKS_FILE = 'tasks.json';
const NOTIFICATIONS_FILE = 'notifications.json';
const SETTINGS_FILE = 'settings.json';

function makeId(prefix: string): string {
  return `${prefix}_${randomUUID()}`;
}

export function computeLeadDedupeKey(input: {
  source: string;
  email: string;
  submittedAt: string;
  projectTitle: string;
}): string {
  const raw = [
    input.source.trim().toLowerCase(),
    input.email.trim().toLowerCase(),
    input.submittedAt.trim(),
    input.projectTitle.trim().toLowerCase(),
  ].join('|');
  return createHash('sha256').update(raw).digest('hex');
}

/* ------------------------------------------------------------------ */
/* Normalization Helpers (Dual-Shape Compatibility)                   */
/* ------------------------------------------------------------------ */

function normalizeLeadNote(n: Partial<LeadNote> & { id: string; author: string }): LeadNote {
  const body = n.body || n.text || '';
  const at = n.at || n.createdAt || new Date().toISOString();
  return {
    id: n.id,
    author: n.author,
    body,
    text: body,
    at,
    createdAt: at,
  };
}

function normalizeLead(raw: Partial<Lead> & { id: string; form: LeadFormPayload }): Lead {
  const form = raw.form;
  const createdAt = raw.createdAt || form.submittedAt || raw.fetchedAt || new Date().toISOString();
  const service =
    raw.service ||
    (Array.isArray(form.services) && form.services.length > 0
      ? form.services.join(', ')
      : 'Website Development');
  return {
    id: raw.id,
    dedupeKey:
      raw.dedupeKey ||
      computeLeadDedupeKey({
        source: raw.source || 'web_form',
        email: form.email,
        submittedAt: createdAt,
        projectTitle: form.projectTitle,
      }),
    source: raw.source || 'web_form',
    sheetRowIndex: raw.sheetRowIndex,
    form,
    name: raw.name || form.fullName,
    email: raw.email || form.email,
    company: raw.company ?? form.companyName ?? '',
    phone: raw.phone ?? form.phone ?? '',
    service,
    summary: raw.summary || form.projectScope || form.projectTitle,
    budgetRange: raw.budgetRange || form.budgetRange || '₹3,00,000 – ₹6,00,000',
    currency: raw.currency || (form.budgetRange?.includes('$') ? 'USD' : 'INR'),
    createdAt,
    status: raw.status || 'new',
    notes: (raw.notes || []).map(normalizeLeadNote),
    linkedUserId: raw.linkedUserId,
    linkedProposalId: raw.linkedProposalId,
    fetchedAt: raw.fetchedAt || createdAt,
    updatedAt: raw.updatedAt || createdAt,
  };
}

function normalizeProposalItem(item: Partial<ProposalItem> & { id: string }): ProposalItem {
  const qty = Math.max(1, Number(item.qty ?? item.quantity) || 1);
  const unitPrice = Math.max(0, Number(item.unitPrice) || 0);
  const title = item.title || item.description || 'Deliverable';
  const description = item.description || item.title || 'Deliverable';
  return {
    id: item.id,
    title,
    description,
    qty,
    quantity: qty,
    unitPrice,
    amount: Number(item.amount ?? Math.round(qty * unitPrice * 100) / 100),
  };
}

function normalizeProposal(raw: Partial<Proposal> & { id: string; number: string }): Proposal {
  const rawItems = raw.items || raw.lineItems || [];
  const items = rawItems.map(normalizeProposalItem);
  const taxPct = Number(raw.taxPct ?? raw.taxRatePercent ?? 18);
  const totals = calculateProposalTotals(items, taxPct);
  const company = raw.companyName || raw.clientCompany || '';
  return {
    id: raw.id,
    number: raw.number,
    leadId: raw.leadId,
    userId: raw.userId,
    clientName: raw.clientName || 'Client',
    clientEmail: raw.clientEmail || 'client@acme.io',
    companyName: company,
    clientCompany: company,
    service: raw.service || 'Full-Stack Web Platform',
    title: raw.title || 'Studio Engagement Proposal',
    scopeSummary: raw.scopeSummary || '',
    items,
    lineItems: items,
    currency: raw.currency || 'INR',
    subtotal: Number(raw.subtotal ?? totals.subtotal),
    taxPct,
    taxRatePercent: taxPct,
    taxAmount: Number(raw.taxAmount ?? totals.taxAmount),
    total: Number(raw.total ?? totals.total),
    validUntil: raw.validUntil || new Date(Date.now() + 14 * 86400000).toISOString(),
    terms: raw.terms || [],
    status: raw.status || 'sent',
    sentAt: raw.sentAt,
    respondedAt: raw.respondedAt,
    projectId: raw.projectId,
    createdBy: raw.createdBy || 'Aarav Mehta',
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || new Date().toISOString(),
  };
}

function normalizeTemplate(raw: Partial<StudioTemplate> & { id: string; type: DocumentType }): StudioTemplate {
  const fields = raw.fields || [];
  return {
    id: raw.id,
    key: raw.key || raw.type,
    type: raw.type,
    name: raw.name || raw.type,
    version: Number(raw.version || 1),
    subject: raw.subject || '',
    bodyHtml: raw.bodyHtml || '',
    fields,
    requiredFields: raw.requiredFields || fields.filter((f) => f.required).map((f) => f.key),
    updatedAt: raw.updatedAt || new Date().toISOString(),
    updatedBy: raw.updatedBy || 'Aarav Mehta',
  };
}

function normalizeDocument(raw: Partial<StudioDocument> & { id: string; number: string; type: DocumentType }): StudioDocument {
  const clientName = raw.clientName || raw.recipientName || 'Client';
  const clientEmail = raw.clientEmail || raw.recipientEmail || 'client@acme.io';
  return {
    id: raw.id,
    number: raw.number,
    type: raw.type,
    category: raw.category || raw.type.replace(/_/g, ' ').toUpperCase(),
    title: raw.title || raw.number,
    projectId: raw.projectId,
    userId: raw.userId,
    clientName,
    clientEmail,
    recipientName: clientName,
    recipientEmail: clientEmail,
    templateId: raw.templateId || `tpl_${raw.type}`,
    templateVersion: Number(raw.templateVersion || 1),
    data: raw.data || {},
    renderedHtml: raw.renderedHtml || '',
    status: raw.status || 'sent',
    signature: raw.signature,
    createdAt: raw.createdAt || new Date().toISOString(),
    sentAt: raw.sentAt,
    viewedAt: raw.viewedAt,
    paidAt: raw.paidAt,
    dueDate: raw.dueDate,
  };
}

function normalizeTaskComment(c: Partial<TaskComment> & { id: string; authorName: string }): TaskComment {
  const body = c.body || c.text || '';
  const at = c.at || c.createdAt || new Date().toISOString();
  return {
    id: c.id,
    authorId: c.authorId || 'usr',
    authorName: c.authorName,
    body,
    text: body,
    at,
    createdAt: at,
  };
}

function normalizeTask(raw: Partial<Task> & { id: string; title: string }): Task {
  const timeLogs = raw.timeLogs || [];
  const computedMinutes = timeLogs.reduce((sum, l) => sum + (Number(l.minutes) || 0), 0);
  const loggedMinutes = Math.max(computedMinutes, Number(raw.loggedMinutes || 0));
  return {
    id: raw.id,
    projectId: raw.projectId || 'prj_seed_1',
    projectTitle: raw.projectTitle || 'Studio Engagement',
    title: raw.title,
    description: raw.description || '',
    assigneeId: raw.assigneeId || 'usr_seed_employee',
    assigneeName: raw.assigneeName || 'Riya Sharma',
    assigneeEmail: raw.assigneeEmail || 'dev@amberflow.space',
    createdBy: raw.createdBy || 'Aarav Mehta',
    status: raw.status || 'todo',
    priority: raw.priority || 'normal',
    dueDate: raw.dueDate,
    loggedMinutes,
    comments: (raw.comments || []).map(normalizeTaskComment),
    timeLogs,
    completedAt: raw.completedAt,
    createdAt: raw.createdAt || new Date().toISOString(),
    updatedAt: raw.updatedAt || new Date().toISOString(),
  };
}

function normalizeSettings(raw?: Partial<StudioSettings> | null): StudioSettings {
  const studioName = raw?.studioName || raw?.legalEntityName || 'Amber Flow Studio';
  const studioEmail = raw?.studioEmail || raw?.email || 'amberflow2026@gmail.com';
  const defaultTaxPct = Number(raw?.defaultTaxPct ?? raw?.defaultTaxPercent ?? 18);
  const bankName = raw?.bankName || 'HDFC Bank';
  const bankAccountNumber = raw?.bankAccountNumber || '50200084910221';
  const bankIfscOrSwift = raw?.bankIfscOrSwift || 'HDFC0001204';
  const bankDetails =
    raw?.bankDetails || `${studioName} · ${bankName} A/C ${bankAccountNumber} · IFSC ${bankIfscOrSwift}`;
  return {
    studioName,
    legalEntityName: studioName,
    studioEmail,
    email: studioEmail,
    studioPhone: raw?.studioPhone || '+91 98260 44210',
    studioAddress: raw?.studioAddress || 'Civil Lines, Jabalpur, Madhya Pradesh 482001, India',
    gstin: raw?.gstin || '23AABCA8921K1Z5',
    upiId: raw?.upiId || 'amberflow@icici',
    bankDetails,
    bankName,
    bankAccountNumber,
    bankIfscOrSwift,
    defaultTaxPct,
    defaultTaxPercent: defaultTaxPct,
    proposalValidityDays: Number(raw?.proposalValidityDays ?? 14),
    governingLaw: raw?.governingLaw || 'India — Courts of Jabalpur, Madhya Pradesh',
    updatedAt: raw?.updatedAt || new Date().toISOString(),
  };
}

/* ------------------------------------------------------------------ */
/* Seed Builders                                                      */
/* ------------------------------------------------------------------ */

function buildSeedSettings(): StudioSettings {
  return normalizeSettings(null);
}

function buildSeedLeads(): Lead[] {
  const now = Date.now();
  const iso = (offsetHours: number) => new Date(now + offsetHours * 3600 * 1000).toISOString();

  const items: Array<{
    id: string;
    source: Lead['source'];
    status: LeadStatus;
    offsetHours: number;
    form: Omit<LeadFormPayload, 'submittedAt'>;
    notes: Array<{ id: string; author: string; body: string; at: string }>;
    linkedProposalId?: string;
  }> = [
    {
      id: 'lead_seed_1',
      source: 'web_form',
      status: 'new',
      offsetHours: -31, // Breached 24h SLA -> highlights SLA badge
      form: {
        fullName: 'Ananya Deshmukh',
        email: 'ananya@kinetixpay.in',
        companyName: 'Kinetix FinTech Labs',
        phone: '+91 98201 77412',
        country: 'IN',
        state: 'Maharashtra',
        district: 'Mumbai',
        postalCode: '400051',
        fullAddress: 'Bandra Kurla Complex, Mumbai',
        services: ['Website Development', 'AI Agents', 'UI/UX Design'],
        projectTitle: 'Kinetix B2B Treasury Portal & Compliance Copilot',
        projectScope:
          'We need a high-trust marketing site plus an authenticated treasury dashboard with an AI compliance copilot for CFOs.',
        targetAudience: 'Mid-market CFOs and enterprise finance teams across India and SEA',
        budgetRange: '₹5,00,000 – ₹10,00,000',
        desiredTimeline: '1 - 2 Months',
        referralSource: 'Founder Referral',
      },
      notes: [
        {
          id: 'note_seed_1',
          author: 'Aarav Mehta',
          body: 'High-intent Series A fintech inquiry. Needs proposal sent today to resolve 24h SLA.',
          at: iso(-6),
        },
      ],
    },
    {
      id: 'lead_seed_2',
      source: 'sheet_project',
      status: 'new',
      offsetHours: -4,
      form: {
        fullName: 'Marcus Vance',
        email: 'marcus@ateliernord.co',
        companyName: 'Atelier Nord Architecture',
        phone: '+44 7700 900412',
        country: 'GB',
        state: 'London',
        district: 'Shoreditch',
        postalCode: 'EC2A 3AY',
        fullAddress: '48 Curtain Road, London',
        services: ['Website Development', 'Branding'],
        projectTitle: 'Editorial Architectural Monograph & Spatial Portfolio',
        projectScope:
          'Interactive web portfolio with GSAP scroll choreography, high-resolution project index, and private press kit room.',
        targetAudience: 'Commercial property developers and cultural institutions',
        budgetRange: '$8,000 – $15,000',
        desiredTimeline: '1 - 2 Months',
        referralSource: 'Awwwards Showcase',
      },
      notes: [],
    },
    {
      id: 'lead_seed_3',
      source: 'web_form',
      status: 'proposal_sent',
      offsetHours: -48,
      linkedProposalId: 'prp_seed_1',
      form: {
        fullName: 'Vikram Singhania',
        email: 'client@acme.io',
        companyName: 'Acme Retail Group',
        phone: '+91 98112 33901',
        country: 'IN',
        state: 'Karnataka',
        district: 'Bengaluru',
        postalCode: '560001',
        fullAddress: 'MG Road, Bengaluru',
        services: ['Mobile App Development', 'AI Automation'],
        projectTitle: 'Acme Omnichannel Loyalty Mobile App (iOS & Android)',
        projectScope:
          'Cross-platform React Native loyalty app with instant QR receipt scanning, tier rewards, and automated WhatsApp retention workflows.',
        targetAudience: '350,000+ repeat retail shoppers across 28 stores',
        budgetRange: '₹5,00,000 – ₹10,00,000',
        desiredTimeline: '3 - 6 Months',
        referralSource: 'Existing Client Expansion',
      },
      notes: [
        {
          id: 'note_seed_2',
          author: 'Aarav Mehta',
          body: 'Phase 2 expansion inquiry from Vikram. Sent itemized proposal PRP-2026-0001.',
          at: iso(-20),
        },
      ],
    },
    {
      id: 'lead_seed_4',
      source: 'sheet_project',
      status: 'converted',
      offsetHours: -24 * 20,
      linkedProposalId: 'prp_seed_2',
      form: {
        fullName: 'Vikram Singhania',
        email: 'client@acme.io',
        companyName: 'Acme Retail Group',
        phone: '+91 98112 33901',
        country: 'IN',
        state: 'Karnataka',
        district: 'Bengaluru',
        postalCode: '560001',
        fullAddress: 'MG Road, Bengaluru',
        services: ['Website Development', 'AI Agents'],
        projectTitle: 'Acme Commerce Platform & AI Concierge',
        projectScope:
          'Headless Next.js 16 storefront with edge caching and autonomous AI support concierge.',
        targetAudience: 'Direct-to-consumer shoppers across India',
        budgetRange: '₹3,00,000 – ₹6,00,000',
        desiredTimeline: '1 - 2 Months',
        referralSource: 'Direct Search',
      },
      notes: [],
    },
  ];

  return items.map((item) => {
    const submittedAt = iso(item.offsetHours);
    return normalizeLead({
      id: item.id,
      source: item.source,
      form: { ...item.form, submittedAt },
      status: item.status,
      notes: item.notes.map(normalizeLeadNote),
      linkedProposalId: item.linkedProposalId,
      fetchedAt: submittedAt,
      updatedAt: submittedAt,
    });
  });
}

function buildSeedProposals(): Proposal[] {
  const now = Date.now();
  const iso = (offsetHours: number) => new Date(now + offsetHours * 3600 * 1000).toISOString();

  return [
    normalizeProposal({
      id: 'prp_seed_1',
      number: 'PRP-2026-0001',
      leadId: 'lead_seed_3',
      userId: 'usr_seed_client',
      clientName: 'Vikram Singhania',
      clientEmail: 'client@acme.io',
      companyName: 'Acme Retail Group',
      title: 'Acme Omnichannel Loyalty Mobile App & WhatsApp AI Retention',
      scopeSummary:
        'Design and engineering of a cross-platform iOS/Android loyalty application integrated with POS QR receipts and automated WhatsApp AI retention journeys.',
      items: [
        normalizeProposalItem({
          id: 'item_1',
          title: '01. Product Architecture & Design System (iOS + Android)',
          description: 'Interactive Figma prototypes, loyalty tier flows, and design tokens.',
          qty: 1,
          unitPrice: 120000,
          amount: 120000,
        }),
        normalizeProposalItem({
          id: 'item_2',
          title: '02. Mobile Application Engineering & POS QR Scanner',
          description: 'React Native build, real-time points ledger, and offline wallet pass.',
          qty: 1,
          unitPrice: 260000,
          amount: 260000,
        }),
        normalizeProposalItem({
          id: 'item_3',
          title: '03. Autonomous WhatsApp AI Retention Workflows',
          description: 'Event-triggered re-engagement agent and personalized reward dispatch.',
          qty: 1,
          unitPrice: 140000,
          amount: 140000,
        }),
      ],
      currency: 'INR',
      subtotal: 520000,
      taxPct: 18,
      taxAmount: 93600,
      total: 613600,
      validUntil: iso(24 * 12),
      terms: [
        '40% kickoff deposit upon agreement execution; 30% on beta build; 30% on App Store / Play Store submission.',
        'Includes 30 days of post-launch production support and telemetry monitoring.',
        '100% of custom source code and design IP transfers to Acme Retail Group upon final settlement.',
      ],
      status: 'sent',
      sentAt: iso(-18),
      createdBy: 'Aarav Mehta',
      createdAt: iso(-20),
      updatedAt: iso(-18),
    }),
    normalizeProposal({
      id: 'prp_seed_2',
      number: 'PRP-2026-0002',
      leadId: 'lead_seed_4',
      userId: 'usr_seed_client',
      clientName: 'Vikram Singhania',
      clientEmail: 'client@acme.io',
      companyName: 'Acme Retail Group',
      title: 'Acme Commerce Platform & AI Concierge',
      scopeSummary:
        'Full-stack Next.js 16 headless storefront with sub-second edge caching and autonomous AI support concierge.',
      items: [
        normalizeProposalItem({
          id: 'item_a',
          title: '01. Editorial UI System & Storefront Architecture',
          description: 'Warm editorial component library and headless commerce schema.',
          qty: 1,
          unitPrice: 180000,
          amount: 180000,
        }),
        normalizeProposalItem({
          id: 'item_b',
          title: '02. Edge Checkout & Autonomous AI Concierge',
          description: 'Next.js 16 App Router build + RAG order-support concierge.',
          qty: 1,
          unitPrice: 300000,
          amount: 300000,
        }),
      ],
      currency: 'INR',
      subtotal: 480000,
      taxPct: 0,
      taxAmount: 0,
      total: 480000,
      validUntil: iso(-24 * 5),
      terms: [
        'Milestone-based settlement per Master Service Agreement AGR-2026-0001.',
        'Sub-second LCP performance target guaranteed across desktop and mobile.',
      ],
      status: 'accepted',
      sentAt: iso(-24 * 19),
      respondedAt: iso(-24 * 18),
      projectId: 'prj_seed_1',
      createdBy: 'Aarav Mehta',
      createdAt: iso(-24 * 19),
      updatedAt: iso(-24 * 18),
    }),
  ];
}

function buildSeedTemplates(): StudioTemplate[] {
  const now = new Date().toISOString();
  const makeFields = (
    items: Array<[string, string, TemplateField['type'], boolean, string?]>
  ): TemplateField[] =>
    items.map(([key, label, type, required, defaultValue]) => ({
      key,
      label,
      type,
      required,
      defaultValue,
    }));

  const raw: Array<Omit<StudioTemplate, 'key' | 'requiredFields'>> = [
    {
      id: 'tpl_welcome_email',
      type: 'welcome_email',
      name: '01. Welcome & Workspace Kickoff Letter',
      version: 1,
      subject: 'Welcome aboard, {{client_name}} — your Amber Flow workspace is live',
      bodyHtml: `<div style="font-family:sans-serif;line-height:1.6;color:#333333;">
  <p style="font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;color:#FF5400;font-size:11px;">AMBER FLOW STUDIO · KICKOFF DISPATCH</p>
  <h2>Welcome aboard, {{client_name}}</h2>
  <p>We are thrilled to kick off <strong>{{project_title}}</strong> for <strong>{{company_name}}</strong>. Your dedicated client portal is active at <code>{{portal_url}}</code>.</p>
  <p><strong>Immediate Next Steps:</strong><br/>1. Complete the 10-point Client Onboarding Checklist.<br/>2. Review and e-sign the Master Service Agreement.<br/>3. Join your Kickoff Architecture Call on {{kickoff_date}}.</p>
</div>`,
      fields: makeFields([
        ['client_name', 'Client Name', 'text', true],
        ['company_name', 'Company Name', 'text', true],
        ['project_title', 'Project Title', 'text', true],
        ['portal_url', 'Portal URL', 'text', true, 'https://amberflow.space/dashboard'],
        ['kickoff_date', 'Kickoff Date', 'date', true],
      ]),
      updatedAt: now,
      updatedBy: 'Aarav Mehta',
    },
    {
      id: 'tpl_quotation',
      type: 'quotation',
      name: '02. Commercial Quotation',
      version: 1,
      subject: 'Your quotation from Amber Flow Studio ({{document_number}})',
      bodyHtml: `<div style="font-family:sans-serif;line-height:1.6;color:#333333;">
  <p style="font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;color:#FF5400;font-size:11px;">COMMERCIAL QUOTATION · {{document_number}}</p>
  <h2>{{project_title}}</h2>
  <p><strong>Prepared For:</strong> {{client_name}} ({{company_name}})<br/><strong>Valid Until:</strong> {{valid_until}}</p>
  <p><strong>Scope Overview:</strong> {{scope_summary}}</p>
  <p style="font-family:monospace;font-size:16px;"><strong>Total Investment: {{currency}} {{total_amount}}</strong> (incl. applicable taxes)</p>
</div>`,
      fields: makeFields([
        ['client_name', 'Client Name', 'text', true],
        ['company_name', 'Company Name', 'text', true],
        ['project_title', 'Project Title', 'text', true],
        ['scope_summary', 'Scope Summary', 'textarea', true],
        ['currency', 'Currency', 'text', true, 'INR'],
        ['total_amount', 'Total Amount', 'text', true],
        ['valid_until', 'Valid Until Date', 'date', true],
      ]),
      updatedAt: now,
      updatedBy: 'Aarav Mehta',
    },
    {
      id: 'tpl_agreement',
      type: 'agreement',
      name: '03. Master Service Agreement (MSA)',
      version: 1,
      subject: 'Action required: sign your Master Service Agreement ({{document_number}})',
      bodyHtml: `<div style="font-family:sans-serif;line-height:1.65;color:#333333;">
  <p style="font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;color:#FF5400;font-size:11px;">MASTER SERVICE AGREEMENT · {{document_number}}</p>
  <h2>{{project_title}} — Binding Agreement</h2>
  <p>Entered into between <strong>Amber Flow Studio</strong> and <strong>{{client_name}} ({{company_name}})</strong> as of {{effective_date}}.</p>
  <p><strong>Contract Value:</strong> {{currency}} {{contract_value}} · <strong>Governing Law:</strong> {{governing_law}}</p>
  <p><strong>Key Clauses:</strong> Full IP assignment upon final payment, 2 structured revision rounds per milestone, 14-day termination notice, and 30-day post-launch warranty.</p>
</div>`,
      fields: makeFields([
        ['client_name', 'Client Name', 'text', true],
        ['company_name', 'Company Name', 'text', true],
        ['project_title', 'Project Title', 'text', true],
        ['currency', 'Currency', 'text', true, 'INR'],
        ['contract_value', 'Contract Value', 'text', true],
        ['effective_date', 'Effective Date', 'date', true],
        ['governing_law', 'Governing Law', 'text', true, 'India — Courts of Jabalpur, MP'],
      ]),
      updatedAt: now,
      updatedBy: 'Aarav Mehta',
    },
    {
      id: 'tpl_onboarding_form',
      type: 'onboarding_form',
      name: '04. Client Onboarding Record',
      version: 1,
      subject: 'Onboarding record confirmed for {{project_title}} ({{document_number}})',
      bodyHtml: `<div style="font-family:sans-serif;line-height:1.6;color:#333333;">
  <p style="font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;color:#FF5400;font-size:11px;">CLIENT ONBOARDING RECORD · {{document_number}}</p>
  <h2>{{project_title}} — Technical & Brand Readiness</h2>
  <p><strong>Legal Entity:</strong> {{company_name}} · <strong>Decision Maker:</strong> {{client_name}}</p>
  <p><strong>Brand Assets:</strong> {{brand_assets}} · <strong>Domain & Hosting:</strong> {{domain_access}}</p>
  <p><strong>Communication Cadence:</strong> {{comms_preference}}</p>
</div>`,
      fields: makeFields([
        ['client_name', 'Decision Maker Name', 'text', true],
        ['company_name', 'Legal Entity Name', 'text', true],
        ['project_title', 'Project Title', 'text', true],
        ['brand_assets', 'Brand Assets Status', 'text', true, 'Figma kit & fonts uploaded'],
        ['domain_access', 'Domain & Cloud Readiness', 'text', true, 'Cloudflare & Vercel ready'],
        ['comms_preference', 'Comms Channel & Cadence', 'text', true, 'Slack + Bi-weekly sprint demos'],
      ]),
      updatedAt: now,
      updatedBy: 'Aarav Mehta',
    },
    {
      id: 'tpl_invoice',
      type: 'invoice',
      name: '05. Tax Invoice & Wire Statement',
      version: 1,
      subject: 'Invoice {{document_number}} from Amber Flow Studio',
      bodyHtml: `<div style="font-family:sans-serif;line-height:1.6;color:#333333;">
  <p style="font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;color:#FF5400;font-size:11px;">TAX INVOICE · {{document_number}}</p>
  <h2>{{milestone_label}}</h2>
  <p><strong>Billed To:</strong> {{client_name}} ({{company_name}}) · <strong>Project:</strong> {{project_title}}</p>
  <p style="font-family:monospace;font-size:16px;"><strong>Amount Due: {{currency}} {{invoice_amount}}</strong> · Due by {{due_date}}</p>
  <p><strong>Payment Instructions:</strong> {{payment_instructions}}</p>
</div>`,
      fields: makeFields([
        ['client_name', 'Client Name', 'text', true],
        ['company_name', 'Company Name', 'text', true],
        ['project_title', 'Project Title', 'text', true],
        ['milestone_label', 'Milestone / Description', 'text', true],
        ['currency', 'Currency', 'text', true, 'INR'],
        ['invoice_amount', 'Invoice Amount', 'text', true],
        ['due_date', 'Due Date', 'date', true],
        [
          'payment_instructions',
          'Payment Instructions',
          'textarea',
          true,
          'UPI: amberflow@icici · HDFC Bank A/C 50200084910221 (IFSC HDFC0001204)',
        ],
      ]),
      updatedAt: now,
      updatedBy: 'Aarav Mehta',
    },
    {
      id: 'tpl_pricing_chart',
      type: 'pricing_chart',
      name: '06. Studio Engagement Pricing Chart',
      version: 1,
      subject: 'Amber Flow Studio — Capability & Tier Rate Card ({{document_number}})',
      bodyHtml: `<div style="font-family:sans-serif;line-height:1.6;color:#333333;">
  <p style="font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;color:#FF5400;font-size:11px;">STUDIO RATE CARD · {{document_number}}</p>
  <h2>Engagement Tiers for {{client_name}}</h2>
  <p><strong>Tier 01 — Sprint Launch:</strong> {{tier_one}} (2–3 Weeks)<br/>
     <strong>Tier 02 — Full-Stack Platform:</strong> {{tier_two}} (4–8 Weeks)<br/>
     <strong>Tier 03 — Enterprise + AI Agents:</strong> {{tier_three}} (8–12 Weeks)</p>
</div>`,
      fields: makeFields([
        ['client_name', 'Client / Prospect Name', 'text', true],
        ['tier_one', 'Tier 01 Price & Scope', 'text', true, '₹1,80,000 — High-speed marketing site'],
        ['tier_two', 'Tier 02 Price & Scope', 'text', true, '₹4,80,000 — Custom Next.js web app + CMS'],
        ['tier_three', 'Tier 03 Price & Scope', 'text', true, '₹9,50,000 — Multi-role platform + AI agents'],
      ]),
      updatedAt: now,
      updatedBy: 'Aarav Mehta',
    },
    {
      id: 'tpl_deliverables',
      type: 'deliverables',
      name: '07. Statement of Work & Deliverables Handover',
      version: 1,
      subject: 'Deliverables & Handover Certificate — {{project_title}} ({{document_number}})',
      bodyHtml: `<div style="font-family:sans-serif;line-height:1.6;color:#333333;">
  <p style="font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;color:#FF5400;font-size:11px;">DELIVERABLES & SOW · {{document_number}}</p>
  <h2>{{project_title}} — Verified Deliverables</h2>
  <p><strong>Client:</strong> {{client_name}} · <strong>Staging / Production URL:</strong> {{staging_url}}</p>
  <p><strong>Shipped Deliverables:</strong> {{deliverables_list}}</p>
</div>`,
      fields: makeFields([
        ['client_name', 'Client Name', 'text', true],
        ['project_title', 'Project Title', 'text', true],
        ['staging_url', 'Production / Staging URL', 'text', true],
        ['deliverables_list', 'Deliverables Summary', 'textarea', true],
      ]),
      updatedAt: now,
      updatedBy: 'Aarav Mehta',
    },
    {
      id: 'tpl_proposal_doc',
      type: 'proposal_doc',
      name: '08. Formal Proposal Document',
      version: 1,
      subject: 'Formal Proposal {{document_number}} — {{project_title}}',
      bodyHtml: `<div style="font-family:sans-serif;line-height:1.6;color:#333333;">
  <p style="font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;color:#FF5400;font-size:11px;">FORMAL PROPOSAL · {{document_number}}</p>
  <h2>{{project_title}}</h2>
  <p><strong>Prepared For:</strong> {{client_name}} ({{company_name}})</p>
  <p>{{scope_summary}}</p>
  <p style="font-family:monospace;font-size:15px;"><strong>Total Proposed Fee: {{currency}} {{total_amount}}</strong></p>
</div>`,
      fields: makeFields([
        ['client_name', 'Client Name', 'text', true],
        ['company_name', 'Company Name', 'text', true],
        ['project_title', 'Project Title', 'text', true],
        ['scope_summary', 'Scope Summary', 'textarea', true],
        ['currency', 'Currency', 'text', true, 'INR'],
        ['total_amount', 'Total Proposed Fee', 'text', true],
      ]),
      updatedAt: now,
      updatedBy: 'Aarav Mehta',
    },
  ];

  return raw.map(normalizeTemplate);
}

function buildSeedDocuments(): StudioDocument[] {
  const now = Date.now();
  const iso = (offsetHours: number) => new Date(now + offsetHours * 3600 * 1000).toISOString();

  return [
    normalizeDocument({
      id: 'doc_seed_1',
      number: 'AGR-2026-0001',
      type: 'agreement',
      title: 'Master Service Agreement — Acme Commerce Platform & AI Concierge',
      projectId: 'prj_seed_1',
      userId: 'usr_seed_client',
      clientName: 'Vikram Singhania',
      clientEmail: 'client@acme.io',
      templateId: 'tpl_agreement',
      templateVersion: 1,
      data: {
        document_number: 'AGR-2026-0001',
        client_name: 'Vikram Singhania',
        company_name: 'Acme Retail Group',
        project_title: 'Acme Commerce Platform & AI Concierge',
        currency: 'INR',
        contract_value: '4,80,000',
        effective_date: '2026-10-25',
        governing_law: 'India — Courts of Jabalpur, MP',
      },
      renderedHtml: `<div style="font-family:sans-serif;line-height:1.65;color:#333333;">
  <p style="font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;color:#FF5400;font-size:11px;">MASTER SERVICE AGREEMENT · AGR-2026-0001</p>
  <h2>Acme Commerce Platform & AI Concierge — Binding Agreement</h2>
  <p>Entered into between <strong>Amber Flow Studio</strong> and <strong>Vikram Singhania (Acme Retail Group)</strong>.</p>
  <p><strong>Contract Value:</strong> INR 4,80,000 · <strong>Governing Law:</strong> India — Courts of Jabalpur, MP</p>
</div>`,
      status: 'sent',
      createdAt: iso(-24 * 18),
      sentAt: iso(-24 * 18),
    }),
    normalizeDocument({
      id: 'doc_seed_2',
      number: 'QUO-2026-0001',
      type: 'quotation',
      title: 'Commercial Quotation — Omnichannel Loyalty App',
      projectId: 'prj_seed_1',
      userId: 'usr_seed_client',
      clientName: 'Vikram Singhania',
      clientEmail: 'client@acme.io',
      templateId: 'tpl_quotation',
      templateVersion: 1,
      data: {
        document_number: 'QUO-2026-0001',
        client_name: 'Vikram Singhania',
        company_name: 'Acme Retail Group',
        project_title: 'Acme Omnichannel Loyalty Mobile App',
        scope_summary: 'iOS & Android loyalty wallet with POS QR scanning and WhatsApp retention.',
        currency: 'INR',
        total_amount: '6,13,600',
        valid_until: '2026-11-28',
      },
      renderedHtml: `<div style="font-family:sans-serif;line-height:1.6;color:#333333;">
  <p style="font-family:monospace;text-transform:uppercase;letter-spacing:0.15em;color:#FF5400;font-size:11px;">COMMERCIAL QUOTATION · QUO-2026-0001</p>
  <h2>Acme Omnichannel Loyalty Mobile App</h2>
  <p><strong>Prepared For:</strong> Vikram Singhania (Acme Retail Group)</p>
  <p style="font-family:monospace;font-size:16px;"><strong>Total Investment: INR 6,13,600</strong></p>
</div>`,
      status: 'viewed',
      createdAt: iso(-18),
      sentAt: iso(-18),
      viewedAt: iso(-6),
    }),
  ];
}

function buildSeedTasks(): Task[] {
  const now = Date.now();
  const iso = (offsetHours: number) => new Date(now + offsetHours * 3600 * 1000).toISOString();

  return [
    normalizeTask({
      id: 'tsk_seed_1',
      projectId: 'prj_seed_1',
      projectTitle: 'Acme Commerce Platform & AI Concierge',
      title: 'Implement Streaming RAG Intent Router for Order Status Lookups',
      description:
        'Connect the AI Concierge chat widget to the live order lookup endpoint with deterministic citation badges and sub-400ms first-token latency.',
      assigneeId: 'usr_seed_employee',
      assigneeName: 'Riya Sharma',
      assigneeEmail: 'dev@amberflow.space',
      createdBy: 'Aarav Mehta',
      status: 'in_progress',
      priority: 'urgent',
      dueDate: iso(20),
      comments: [
        normalizeTaskComment({
          id: 'cmt_seed_1',
          authorId: 'usr_seed_admin',
          authorName: 'Aarav Mehta',
          body: 'Make sure order lookups verify the customer phone suffix before returning tracking links.',
          at: iso(-8),
        }),
        normalizeTaskComment({
          id: 'cmt_seed_2',
          authorId: 'usr_seed_employee',
          authorName: 'Riya Sharma',
          body: 'Implemented phone-suffix verification guard and tested against 50 synthetic fixtures.',
          at: iso(-3),
        }),
      ],
      timeLogs: [
        {
          id: 'tlog_seed_1',
          userId: 'usr_seed_employee',
          userName: 'Riya Sharma',
          minutes: 150,
          note: 'Built streaming route handler and schema validation',
          at: iso(-10),
        },
        {
          id: 'tlog_seed_2',
          userId: 'usr_seed_employee',
          userName: 'Riya Sharma',
          minutes: 95,
          note: 'Added citation cards and latency instrumentation',
          at: iso(-3),
        },
      ],
      createdAt: iso(-48),
      updatedAt: iso(-3),
    }),
    normalizeTask({
      id: 'tsk_seed_2',
      projectId: 'prj_seed_1',
      projectTitle: 'Acme Commerce Platform & AI Concierge',
      title: 'Configure Webhook Dead-Letter Retry Queue for ERP Inventory Sync',
      description:
        'Ensure failed ERP inventory delta webhooks retry with exponential backoff and surface alerts in the staging health monitor.',
      assigneeId: 'usr_seed_employee',
      assigneeName: 'Riya Sharma',
      assigneeEmail: 'dev@amberflow.space',
      createdBy: 'Aarav Mehta',
      status: 'todo',
      priority: 'high',
      dueDate: iso(-14),
      comments: [],
      timeLogs: [
        {
          id: 'tlog_seed_3',
          userId: 'usr_seed_employee',
          userName: 'Riya Sharma',
          minutes: 60,
          note: 'Initial queue schema design',
          at: iso(-28),
        },
      ],
      createdAt: iso(-72),
      updatedAt: iso(-28),
    }),
    normalizeTask({
      id: 'tsk_seed_3',
      projectId: 'prj_seed_1',
      projectTitle: 'Acme Commerce Platform & AI Concierge',
      title: 'Mobile Checkout Drawer Micro-Interactions & Focus Trap Pass',
      description:
        'Audit keyboard navigation, focus rings, and reduced-motion compliance across the 3-step slide-over cart drawer.',
      assigneeId: 'usr_seed_employee_2',
      assigneeName: 'Kabir Verma',
      assigneeEmail: 'design@amberflow.space',
      createdBy: 'Aarav Mehta',
      status: 'done',
      priority: 'normal',
      dueDate: iso(-48),
      completedAt: iso(-30),
      comments: [],
      timeLogs: [
        {
          id: 'tlog_seed_4',
          userId: 'usr_seed_employee_2',
          userName: 'Kabir Verma',
          minutes: 180,
          note: 'Completed WCAG AA contrast and focus trap verification',
          at: iso(-30),
        },
      ],
      createdAt: iso(-96),
      updatedAt: iso(-30),
    }),
    normalizeTask({
      id: 'tsk_seed_4',
      projectId: 'prj_seed_1',
      projectTitle: 'Acme Commerce Platform & AI Concierge',
      title: 'Production Load Test & Security Header Hardening',
      description:
        'Run k6 1,000-RPS load simulation and verify CSP, HSTS, and X-Frame-Options headers before cutover.',
      assigneeId: 'usr_seed_admin',
      assigneeName: 'Aarav Mehta',
      assigneeEmail: 'admin@amberflow.space',
      createdBy: 'Aarav Mehta',
      status: 'todo',
      priority: 'normal',
      dueDate: iso(24 * 6),
      comments: [],
      timeLogs: [
        {
          id: 'tlog_seed_5',
          userId: 'usr_seed_admin',
          userName: 'Aarav Mehta',
          minutes: 90,
          note: 'Configured k6 baseline scenario',
          at: iso(-16),
        },
      ],
      createdAt: iso(-36),
      updatedAt: iso(-16),
    }),
  ];
}

function buildSeedNotifications(): AppNotification[] {
  const now = Date.now();
  const iso = (offsetHours: number) => new Date(now + offsetHours * 3600 * 1000).toISOString();

  return [
    {
      id: 'ntf_seed_1',
      userId: 'usr_seed_client',
      userEmail: 'client@acme.io',
      roleTarget: 'user',
      type: 'proposal.sent',
      title: 'New Proposal Ready: PRP-2026-0001',
      body: 'Amber Flow Studio sent you a proposal for Acme Omnichannel Loyalty Mobile App (₹6,13,600). Review and accept online.',
      link: '/dashboard?tab=proposals',
      read: false,
      createdAt: iso(-18),
    },
    {
      id: 'ntf_seed_2',
      userId: 'usr_seed_client',
      userEmail: 'client@acme.io',
      roleTarget: 'user',
      type: 'contract.awaiting',
      title: 'Action Required: Sign Master Service Agreement AGR-2026-0001',
      body: 'Please complete your e-signature on AGR-2026-0001 to finalize project compliance.',
      link: '/dashboard?tab=onboarding',
      read: false,
      createdAt: iso(-12),
    },
    {
      id: 'ntf_seed_3',
      userId: 'usr_seed_employee',
      userEmail: 'dev@amberflow.space',
      roleTarget: 'employee',
      type: 'task.assigned',
      title: 'Assigned: Streaming RAG Intent Router',
      body: 'Aarav Mehta assigned you an urgent task on Acme Commerce Platform & AI Concierge.',
      link: '/work',
      read: false,
      createdAt: iso(-8),
    },
    {
      id: 'ntf_seed_4',
      userId: 'usr_seed_admin',
      userEmail: 'admin@amberflow.space',
      roleTarget: 'admin',
      type: 'lead.sla',
      title: '24h SLA Alert: Kinetix FinTech Labs',
      body: 'Inbound lead from Ananya Deshmukh (Kinetix B2B Treasury Portal) has been in New status for >24 hours.',
      link: '/admin?tab=leads',
      read: false,
      createdAt: iso(-4),
    },
  ];
}

/* ------------------------------------------------------------------ */
/* Leads & Sheet Sync Operations (F1 & F2)                            */
/* ------------------------------------------------------------------ */

export async function listLeads(): Promise<Lead[]> {
  const existing = readJsonStore<Lead[]>(LEADS_FILE, []);
  if (existing.length === 0) {
    const seeded = buildSeedLeads();
    writeJsonStore(LEADS_FILE, seeded);
    return seeded;
  }
  return existing
    .map(normalizeLead)
    .sort(
      (a, b) =>
        new Date(b.form.submittedAt || b.fetchedAt).getTime() -
        new Date(a.form.submittedAt || a.fetchedAt).getTime()
    );
}

export async function createLeadFromSubmission(
  payload: Partial<LeadFormPayload> & { email: string; fullName?: string; projectTitle?: string },
  source: Lead['source'] = 'web_form'
): Promise<{ lead: Lead; created: boolean }> {
  const leads = await listLeads();
  const now = new Date().toISOString();
  const submittedAt = payload.submittedAt || now;
  const email = payload.email.trim().toLowerCase();
  const projectTitle = (payload.projectTitle || 'Custom Studio Inquiry').trim();

  const dedupeKey = computeLeadDedupeKey({
    source,
    email,
    submittedAt,
    projectTitle,
  });

  const existingIdx = leads.findIndex((l) => l.dedupeKey === dedupeKey);
  const normalizedForm: LeadFormPayload = {
    fullName: (payload.fullName || email.split('@')[0]).trim(),
    email,
    companyName: payload.companyName?.trim() || '',
    phone: payload.phone?.trim() || '',
    country: payload.country?.trim() || 'IN',
    state: payload.state?.trim() || '',
    district: payload.district?.trim() || '',
    postalCode: payload.postalCode?.trim() || '',
    fullAddress: payload.fullAddress?.trim() || '',
    services:
      Array.isArray(payload.services) && payload.services.length > 0
        ? payload.services
        : ['Website Development'],
    projectTitle,
    projectScope: payload.projectScope?.trim() || 'Inbound studio inquiry.',
    targetAudience: payload.targetAudience?.trim() || '',
    budgetRange: payload.budgetRange?.trim() || '₹3,00,000 – ₹6,00,000',
    desiredTimeline: payload.desiredTimeline?.trim() || '1 - 2 Months',
    referralSource: payload.referralSource?.trim() || 'Website Form',
    submittedAt,
  };

  if (existingIdx !== -1) {
    leads[existingIdx] = normalizeLead({
      ...leads[existingIdx],
      form: normalizedForm,
      updatedAt: now,
    });
    writeJsonStore(LEADS_FILE, leads);
    return { lead: leads[existingIdx], created: false };
  }

  const newLead = normalizeLead({
    id: makeId('lead'),
    dedupeKey,
    source,
    form: normalizedForm,
    status: 'new',
    notes: [],
    fetchedAt: now,
    updatedAt: now,
  });

  leads.unshift(newLead);
  writeJsonStore(LEADS_FILE, leads);

  await createNotification({
    userEmail: 'admin@amberflow.space',
    roleTarget: 'admin',
    type: 'lead.new',
    title: `New Lead: ${newLead.form.projectTitle}`,
    body: `${newLead.form.fullName} (${newLead.form.email}) submitted a project brief (${newLead.form.budgetRange}).`,
    link: '/admin?tab=leads',
  });

  return { lead: newLead, created: true };
}

export async function updateLead(
  id: string,
  viewer: Viewer,
  patch: { status?: LeadStatus; note?: string }
): Promise<Lead | null> {
  const leads = await listLeads();
  const idx = leads.findIndex((l) => l.id === id);
  if (idx === -1) return null;

  const now = new Date().toISOString();
  if (patch.status) {
    leads[idx].status = patch.status;
  }
  if (patch.note && patch.note.trim()) {
    leads[idx].notes.unshift(
      normalizeLeadNote({
        id: makeId('note'),
        author: viewer.name,
        body: patch.note.trim(),
        at: now,
      })
    );
  }
  leads[idx].updatedAt = now;
  leads[idx] = normalizeLead(leads[idx]);
  writeJsonStore(LEADS_FILE, leads);

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    action: patch.status ? `lead.status.${patch.status}` : 'lead.note.added',
    entity: 'lead',
    entityId: id,
    meta: { projectTitle: leads[idx].form.projectTitle, status: leads[idx].status },
  });

  return leads[idx];
}

export async function syncGoogleSheetsLeads(viewer: Viewer): Promise<{
  fetched: number;
  created: number;
  imported: number;
  updated: number;
  leads: Lead[];
}> {
  let fetched = 0;
  let created = 0;
  let updated = 0;

  const webAppUrl = process.env.GOOGLE_SHEETS_WEBAPP_URL?.trim();
  const syncToken = process.env.SHEETS_SYNC_TOKEN?.trim();

  if (webAppUrl && syncToken) {
    try {
      const separator = webAppUrl.includes('?') ? '&' : '?';
      const res = await fetch(`${webAppUrl}${separator}token=${encodeURIComponent(syncToken)}`, {
        method: 'GET',
        signal: AbortSignal.timeout(10000),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          rows?: Array<{ sheetName?: string; data?: Record<string, unknown> }>;
        };
        const rows = Array.isArray(data?.rows) ? data.rows : [];
        fetched = rows.length;
        for (const row of rows) {
          const r = row?.data || {};
          const email = String(r.email || r.Email || '').trim();
          if (!email) continue;
          const result = await createLeadFromSubmission(
            {
              fullName: String(r.fullName || r.name || r.Name || ''),
              email,
              companyName: String(r.companyName || r.company || ''),
              phone: String(r.phone || ''),
              country: String(r.country || 'IN'),
              state: String(r.state || ''),
              district: String(r.district || ''),
              postalCode: String(r.postalCode || ''),
              fullAddress: String(r.fullAddress || ''),
              services:
                typeof r.services === 'string'
                  ? r.services
                      .split(',')
                      .map((s: string) => s.trim())
                      .filter(Boolean)
                  : Array.isArray(r.services)
                    ? r.services
                    : ['Website Development'],
              projectTitle: String(r.projectTitle || r.subject || 'Sheet Inquiry'),
              projectScope: String(r.projectScope || r.message || ''),
              budgetRange: String(r.budgetRange || ''),
              desiredTimeline: String(r.desiredTimeline || ''),
              submittedAt: String(r.submittedAt || r.timestamp || new Date().toISOString()),
            },
            row?.sheetName === 'call' ? 'sheet_call' : 'sheet_project'
          );
          if (result.created) created++;
          else updated++;
        }
      }
    } catch (error) {
      console.warn('Google Sheets remote sync skipped/fallback:', error);
    }
  }

  const allLeads = await listLeads();
  if (fetched === 0) {
    fetched = allLeads.length;
  }

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    action: 'sheet.synced',
    entity: 'lead',
    entityId: 'batch',
    meta: { fetched, created, updated },
  });

  return { fetched, created, imported: created, updated, leads: allLeads };
}

/* ------------------------------------------------------------------ */
/* Proposals Operations (F3)                                          */
/* ------------------------------------------------------------------ */

export async function listAllProposals(): Promise<Proposal[]> {
  const existing = readJsonStore<Proposal[]>(PROPOSALS_FILE, []);
  if (existing.length === 0) {
    const seeded = buildSeedProposals();
    writeJsonStore(PROPOSALS_FILE, seeded);
    return seeded;
  }
  return existing
    .map(normalizeProposal)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function listProposalsForViewer(viewer: Viewer): Promise<Proposal[]> {
  const all = await listAllProposals();
  if (viewer.role === 'admin') return all;
  if (viewer.role === 'employee') return [];
  return all.filter(
    (p) =>
      p.userId === viewer.userId ||
      p.clientEmail.toLowerCase() === viewer.email.toLowerCase()
  );
}

export async function createProposal(
  viewer: Viewer,
  input: {
    leadId?: string;
    clientName: string;
    clientEmail: string;
    companyName?: string;
    clientCompany?: string;
    service?: string;
    title: string;
    scopeSummary: string;
    currency?: string;
    taxPct?: number;
    taxRatePercent?: number;
    validUntil?: string;
    items?: Array<{ title?: string; description?: string; qty?: number; quantity?: number; unitPrice: number }>;
    lineItems?: Array<{ title?: string; description?: string; qty?: number; quantity?: number; unitPrice: number }>;
    terms?: string[];
    sendNow?: boolean;
  }
): Promise<Proposal> {
  const proposals = await listAllProposals();
  const now = new Date().toISOString();
  const number = await nextSequenceNumber('PRP');

  const rawItems = input.items && input.items.length > 0 ? input.items : input.lineItems || [];
  const items: ProposalItem[] = rawItems.map((item) => {
    const qty = Math.max(1, Number(item.qty ?? item.quantity) || 1);
    const unitPrice = Math.max(0, Number(item.unitPrice) || 0);
    const title = (item.title || item.description || 'Deliverable').trim();
    const description = (item.description || item.title || '').trim();
    return normalizeProposalItem({
      id: makeId('pitem'),
      title,
      description,
      qty,
      quantity: qty,
      unitPrice,
      amount: Math.round(qty * unitPrice * 100) / 100,
    });
  });

  const taxPct = Number(input.taxPct ?? input.taxRatePercent ?? 18);
  const { subtotal, taxAmount, total } = calculateProposalTotals(items, taxPct);
  const status: ProposalStatus = input.sendNow !== false ? 'sent' : 'draft';

  const defaultValidUntil = new Date(Date.now() + 14 * 24 * 3600 * 1000)
    .toISOString()
    .slice(0, 10);

  const company = (input.companyName || input.clientCompany || '').trim();

  const proposal = normalizeProposal({
    id: makeId('prp'),
    number,
    leadId: input.leadId,
    clientName: input.clientName.trim(),
    clientEmail: input.clientEmail.trim().toLowerCase(),
    companyName: company,
    clientCompany: company,
    service: input.service || 'Full-Stack Web Platform',
    title: input.title.trim(),
    scopeSummary: input.scopeSummary.trim(),
    items,
    lineItems: items,
    currency: input.currency || 'INR',
    subtotal,
    taxPct,
    taxRatePercent: taxPct,
    taxAmount,
    total,
    validUntil: input.validUntil || defaultValidUntil,
    terms:
      input.terms && input.terms.length > 0
        ? input.terms
        : [
            '50% kickoff deposit upon agreement execution; 50% upon delivery milestones.',
            '100% IP ownership transfers to the Client upon final milestone settlement.',
            'Includes 30 days of post-launch production support.',
          ],
    status,
    ...(status === 'sent' ? { sentAt: now } : {}),
    createdBy: viewer.name,
    createdAt: now,
    updatedAt: now,
  });

  proposals.unshift(proposal);
  writeJsonStore(PROPOSALS_FILE, proposals);

  if (input.leadId) {
    const leads = await listLeads();
    const leadIdx = leads.findIndex((l) => l.id === input.leadId);
    if (leadIdx !== -1) {
      leads[leadIdx].status = 'proposal_sent';
      leads[leadIdx].linkedProposalId = proposal.id;
      leads[leadIdx].updatedAt = now;
      writeJsonStore(LEADS_FILE, leads);
    }
  }

  await createNotification({
    userEmail: proposal.clientEmail,
    roleTarget: 'user',
    type: 'proposal.sent',
    title: `New Proposal ${proposal.number}: ${proposal.title}`,
    body: `Amber Flow Studio prepared a proposal for ${proposal.title} (${proposal.currency} ${proposal.total.toLocaleString('en-IN')}).`,
    link: '/dashboard?tab=proposals',
  });

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    targetEmail: proposal.clientEmail,
    action: status === 'sent' ? 'proposal.sent' : 'proposal.created',
    entity: 'proposal',
    entityId: proposal.id,
    meta: { number: proposal.number, clientEmail: proposal.clientEmail, total: proposal.total },
  });

  return proposal;
}

export async function respondToProposal(
  proposalId: string,
  viewer: Viewer,
  decision: 'accept' | 'decline'
): Promise<
  | { proposal: Proposal; project?: Awaited<ReturnType<typeof createProject>> }
  | { error: string; status: number }
> {
  const proposals = await listAllProposals();
  const idx = proposals.findIndex((p) => p.id === proposalId);
  if (idx === -1) return { error: 'Proposal not found.', status: 404 };

  const proposal = proposals[idx];
  if (
    viewer.role !== 'admin' &&
    proposal.userId !== viewer.userId &&
    proposal.clientEmail.toLowerCase() !== viewer.email.toLowerCase()
  ) {
    return { error: 'You do not have permission to respond to this proposal.', status: 403 };
  }

  if (proposal.status === 'accepted' || proposal.status === 'declined') {
    return { error: `This proposal has already been ${proposal.status}.`, status: 409 };
  }

  const now = new Date().toISOString();
  proposal.status = decision === 'accept' ? 'accepted' : 'declined';
  proposal.respondedAt = now;
  proposal.updatedAt = now;

  let createdProject: Awaited<ReturnType<typeof createProject>> | undefined;

  if (decision === 'accept') {
    const startDate = now.slice(0, 10);
    const targetDate = new Date(Date.now() + 45 * 24 * 3600 * 1000).toISOString().slice(0, 10);
    createdProject = await createProject({
      clientEmail: proposal.clientEmail,
      clientName: proposal.clientName,
      clientId: viewer.role === 'user' ? viewer.userId : proposal.userId,
      sourceProposalId: proposal.id,
      title: proposal.title,
      service: proposal.service || 'Website Development',
      description: proposal.scopeSummary,
      budget: proposal.total,
      currency: proposal.currency,
      startDate,
      targetDate,
      milestones: proposal.items.map((item, i) => ({
        title: item.title,
        dueDate: new Date(Date.now() + (i + 1) * 14 * 24 * 3600 * 1000)
          .toISOString()
          .slice(0, 10),
        amount: item.amount,
      })),
      createContract: true,
      contractValue: proposal.total,
      contractTitle: `Master Service Agreement — ${proposal.title}`,
    });

    proposal.projectId = createdProject.id;

    if (proposal.leadId) {
      const leads = await listLeads();
      const leadIdx = leads.findIndex((l) => l.id === proposal.leadId);
      if (leadIdx !== -1) {
        leads[leadIdx].status = 'converted';
        leads[leadIdx].updatedAt = now;
        writeJsonStore(LEADS_FILE, leads);
      }
    }

    await createNotification({
      userEmail: 'admin@amberflow.space',
      roleTarget: 'admin',
      type: 'proposal.accepted',
      title: `Proposal Accepted: ${proposal.number}`,
      body: `${proposal.clientName} accepted ${proposal.number}. Project workspace and MSA generated.`,
      link: '/admin?tab=proposals',
    });

    await createNotification({
      userEmail: proposal.clientEmail,
      roleTarget: 'user',
      type: 'agreement.ready',
      title: `Agreement Ready to Sign — ${proposal.title}`,
      body: 'Your Master Service Agreement and Onboarding Form are ready in your dashboard.',
      link: '/dashboard?tab=onboarding',
    });
  } else {
    await createNotification({
      userEmail: 'admin@amberflow.space',
      roleTarget: 'admin',
      type: 'proposal.declined',
      title: `Proposal Declined: ${proposal.number}`,
      body: `${proposal.clientName} declined proposal ${proposal.number}.`,
      link: '/admin?tab=proposals',
    });
  }

  proposals[idx] = normalizeProposal(proposal);
  writeJsonStore(PROPOSALS_FILE, proposals);

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    action: `proposal.${proposal.status}`,
    entity: 'proposal',
    entityId: proposal.id,
    meta: { number: proposal.number, projectId: proposal.projectId },
  });

  return { proposal: proposals[idx], project: createdProject };
}

/* ------------------------------------------------------------------ */
/* Templates & Documents Operations (F5 & F6)                         */
/* ------------------------------------------------------------------ */

export async function listTemplates(): Promise<StudioTemplate[]> {
  const existing = readJsonStore<StudioTemplate[]>(TEMPLATES_FILE, []);
  if (existing.length === 0) {
    const seeded = buildSeedTemplates();
    writeJsonStore(TEMPLATES_FILE, seeded);
    return seeded;
  }
  return existing.map(normalizeTemplate);
}

export async function updateTemplate(
  idOrKey: string,
  viewer: Viewer,
  patch: { name?: string; subject?: string; bodyHtml?: string }
): Promise<StudioTemplate | null> {
  const templates = await listTemplates();
  const idx = templates.findIndex(
    (t) => t.id === idOrKey || t.key === idOrKey || t.type === idOrKey || t.id === `tpl_${idOrKey}`
  );
  if (idx === -1) return null;

  const now = new Date().toISOString();
  templates[idx] = normalizeTemplate({
    ...templates[idx],
    ...(patch.name ? { name: patch.name.trim() } : {}),
    ...(patch.subject ? { subject: patch.subject.trim() } : {}),
    ...(patch.bodyHtml ? { bodyHtml: patch.bodyHtml } : {}),
    version: templates[idx].version + 1,
    updatedAt: now,
    updatedBy: viewer.name,
  });

  writeJsonStore(TEMPLATES_FILE, templates);

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    action: 'template.updated',
    entity: 'template',
    entityId: templates[idx].id,
    meta: { name: templates[idx].name, version: templates[idx].version },
  });

  return templates[idx];
}

export async function listAllDocuments(): Promise<StudioDocument[]> {
  const existing = readJsonStore<StudioDocument[]>(DOCUMENTS_FILE, []);
  if (existing.length === 0) {
    const seeded = buildSeedDocuments();
    writeJsonStore(DOCUMENTS_FILE, seeded);
    return seeded;
  }
  return existing
    .map(normalizeDocument)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function listDocumentsForViewer(viewer: Viewer): Promise<StudioDocument[]> {
  const all = await listAllDocuments();
  if (viewer.role === 'admin') return all;
  if (viewer.role === 'employee') return [];
  return all.filter(
    (d) =>
      d.userId === viewer.userId ||
      d.clientEmail.toLowerCase() === viewer.email.toLowerCase()
  );
}

const DOC_TYPE_PREFIX: Record<
  DocumentType,
  'WLC' | 'QUO' | 'AGR' | 'ONB' | 'INV' | 'PRC' | 'DLV' | 'PRP'
> = {
  welcome_email: 'WLC',
  quotation: 'QUO',
  agreement: 'AGR',
  onboarding_form: 'ONB',
  invoice: 'INV',
  pricing_chart: 'PRC',
  deliverables: 'DLV',
  proposal_doc: 'PRP',
};

export async function generateDocument(
  viewer: Viewer,
  input: {
    templateId?: string;
    templateKey?: string;
    projectId?: string;
    clientName?: string;
    clientEmail?: string;
    recipientName?: string;
    recipientEmail?: string;
    title?: string;
    data?: Record<string, string>;
    variables?: Record<string, string>;
    sendNow?: boolean;
    sendImmediately?: boolean;
  }
): Promise<
  | { document: StudioDocument }
  | { error: string; missingFields?: string[]; status: number }
> {
  const templates = await listTemplates();
  const key = (input.templateId || input.templateKey || '').trim();
  const template =
    templates.find(
      (t) =>
        t.id === key ||
        t.key === key ||
        t.type === key ||
        t.id === `tpl_${key}` ||
        (key === 'sow' && t.type === 'deliverables')
    ) || (input.templateKey ? templates[0] : undefined);

  if (!template) return { error: 'Template not found.', status: 404 };

  const clientName = (input.clientName || input.recipientName || 'Client').trim();
  const clientEmail = (input.clientEmail || input.recipientEmail || 'client@acme.io')
    .trim()
    .toLowerCase();

  const rawVars = { ...(input.variables || {}), ...(input.data || {}) };
  // If called from Admin UI with camelCase variables, map common keys to snake_case template fields
  const normalizedData: Record<string, string> = {
    ...rawVars,
    ...(rawVars.clientName && !rawVars.client_name ? { client_name: rawVars.clientName } : {}),
    ...(rawVars.clientCompany && !rawVars.company_name
      ? { company_name: rawVars.clientCompany }
      : {}),
    ...(rawVars.projectTitle && !rawVars.project_title
      ? { project_title: rawVars.projectTitle }
      : {}),
    ...(rawVars.scopeSummary && !rawVars.scope_summary
      ? { scope_summary: rawVars.scopeSummary }
      : {}),
    ...(rawVars.totalAmount && !rawVars.total_amount
      ? { total_amount: rawVars.totalAmount }
      : {}),
    ...(rawVars.validUntil && !rawVars.valid_until ? { valid_until: rawVars.validUntil } : {}),
    ...(rawVars.effectiveDate && !rawVars.effective_date
      ? { effective_date: rawVars.effectiveDate }
      : {}),
    ...(rawVars.governingLaw && !rawVars.governing_law
      ? { governing_law: rawVars.governingLaw }
      : {}),
    ...(rawVars.budget && !rawVars.contract_value ? { contract_value: rawVars.budget } : {}),
    ...(rawVars.stagingUrl && !rawVars.staging_url ? { staging_url: rawVars.stagingUrl } : {}),
    ...(rawVars.scopeSummary && !rawVars.deliverables_list
      ? { deliverables_list: rawVars.scopeSummary }
      : {}),
    ...(rawVars.dueDate && !rawVars.due_date ? { due_date: rawVars.dueDate } : {}),
    ...(rawVars.amount && !rawVars.invoice_amount ? { invoice_amount: rawVars.amount } : {}),
    ...(rawVars.projectTitle && !rawVars.milestone_label
      ? { milestone_label: rawVars.projectTitle }
      : {}),
    ...(rawVars.bankDetails && !rawVars.payment_instructions
      ? { payment_instructions: rawVars.bankDetails }
      : {}),
    ...(rawVars.launchDate && !rawVars.kickoff_date ? { kickoff_date: rawVars.launchDate } : {}),
  };

  // Fill defaults from template field definitions when variables were provided via Admin quick generator
  if (input.variables) {
    for (const f of template.fields) {
      if (!normalizedData[f.key] && f.defaultValue) {
        normalizedData[f.key] = f.defaultValue;
      }
    }
  }

  const missing = findMissingRequiredFields(template.fields, normalizedData);
  if (missing.length > 0) {
    return {
      error: `Missing required template fields: ${missing.join(', ')}`,
      missingFields: missing,
      status: 400,
    };
  }

  const prefix = DOC_TYPE_PREFIX[template.type] || 'QUO';
  const number = await nextSequenceNumber(prefix);
  const now = new Date().toISOString();

  const mergedData: Record<string, string> = {
    ...normalizedData,
    document_number: number,
    client_name: normalizedData.client_name || clientName,
  };

  const renderedHtml = renderTemplateString(template.bodyHtml, mergedData);
  const sendFlag = input.sendNow ?? input.sendImmediately ?? true;
  const status: DocumentStatus = sendFlag !== false ? 'sent' : 'draft';

  const doc = normalizeDocument({
    id: makeId('doc'),
    number,
    type: template.type,
    title:
      input.title?.trim() || `${template.name.replace(/^\d+\.\s*/, '')} — ${clientName}`,
    projectId: input.projectId,
    clientName,
    clientEmail,
    templateId: template.id,
    templateVersion: template.version,
    data: mergedData,
    renderedHtml,
    status,
    createdAt: now,
    ...(status === 'sent' ? { sentAt: now } : {}),
  });

  const docs = await listAllDocuments();
  docs.unshift(doc);
  writeJsonStore(DOCUMENTS_FILE, docs);

  if (status === 'sent') {
    await createNotification({
      userEmail: doc.clientEmail,
      roleTarget: 'user',
      type: 'document.sent',
      title: `New Studio Document: ${doc.number}`,
      body: `${doc.title} has been issued to your portal.`,
      link: '/dashboard?tab=onboarding',
    });
  }

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    targetEmail: doc.clientEmail,
    action: 'document.generated',
    entity: 'document',
    entityId: doc.id,
    meta: { number: doc.number, type: doc.type, clientEmail: doc.clientEmail },
  });

  return { document: doc };
}

/* ------------------------------------------------------------------ */
/* Tasks & Employee Workbench Operations (F9)                         */
/* ------------------------------------------------------------------ */

export async function listAllTasks(): Promise<Task[]> {
  const existing = readJsonStore<Task[]>(TASKS_FILE, []);
  if (existing.length === 0) {
    const seeded = buildSeedTasks();
    writeJsonStore(TASKS_FILE, seeded);
    return seeded;
  }
  return existing
    .map(normalizeTask)
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
}

export async function listTasksForViewer(viewer: Viewer): Promise<Task[]> {
  const all = await listAllTasks();
  if (viewer.role === 'admin') return all;
  if (viewer.role === 'employee') {
    return all.filter(
      (t) =>
        t.assigneeId === viewer.userId ||
        t.assigneeEmail.toLowerCase() === viewer.email.toLowerCase()
    );
  }
  return [];
}

export async function createTask(
  viewer: Viewer,
  input: {
    projectId: string;
    projectTitle?: string;
    title: string;
    description?: string;
    assigneeId?: string;
    assigneeName?: string;
    assigneeEmail?: string;
    priority?: TaskPriority;
    dueDate?: string;
  }
): Promise<Task | { error: string; status: number }> {
  if (viewer.role !== 'admin') return { error: 'Admin access required.', status: 403 };

  const users = await listAllUsers();
  const assignee =
    users.find(
      (u) =>
        (input.assigneeId && u.id === input.assigneeId) ||
        (input.assigneeEmail && u.email.toLowerCase() === input.assigneeEmail.toLowerCase())
    ) || {
      id: input.assigneeId || viewer.userId,
      name: input.assigneeName || viewer.name,
      email: input.assigneeEmail || viewer.email,
    };

  const projects = await readAllProjects();
  const project = projects.find((p) => p.id === input.projectId);
  const projectTitle = input.projectTitle || project?.title || 'Studio Internal Operations';

  const now = new Date().toISOString();
  const task = normalizeTask({
    id: makeId('tsk'),
    projectId: input.projectId,
    projectTitle,
    title: input.title.trim(),
    description: (input.description || '').trim(),
    assigneeId: assignee.id,
    assigneeName: assignee.name,
    assigneeEmail: assignee.email,
    createdBy: viewer.name,
    status: 'todo',
    priority: input.priority || 'normal',
    dueDate: input.dueDate,
    loggedMinutes: 0,
    comments: [],
    timeLogs: [],
    createdAt: now,
    updatedAt: now,
  });

  const tasks = await listAllTasks();
  tasks.unshift(task);
  writeJsonStore(TASKS_FILE, tasks);

  await createNotification({
    userId: assignee.id,
    userEmail: assignee.email,
    roleTarget: 'employee',
    type: 'task.assigned',
    title: `New Task Assigned: ${task.title}`,
    body: `${viewer.name} assigned you a ${task.priority} priority task on ${task.projectTitle}.`,
    link: '/work',
  });

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    targetEmail: assignee.email,
    action: 'task.created',
    entity: 'task',
    entityId: task.id,
    meta: { title: task.title, assignee: assignee.name, priority: task.priority },
  });

  return task;
}

export async function updateTask(
  taskId: string,
  viewer: Viewer,
  patch: {
    status?: TaskStatus;
    priority?: TaskPriority;
    assigneeId?: string;
    comment?: string;
    commentText?: string;
    logMinutes?: number;
    loggedMinutes?: number;
    logNote?: string;
  }
): Promise<Task | { error: string; status: number }> {
  const tasks = await listAllTasks();
  const idx = tasks.findIndex((t) => t.id === taskId);
  if (idx === -1) return { error: 'Task not found.', status: 404 };

  const task = tasks[idx];
  const isOwner =
    task.assigneeId === viewer.userId ||
    task.assigneeEmail.toLowerCase() === viewer.email.toLowerCase();

  if (viewer.role !== 'admin' && !isOwner) {
    return { error: 'You can only update tasks assigned to you.', status: 403 };
  }

  const now = new Date().toISOString();

  if (patch.status) {
    task.status = patch.status;
    if (patch.status === 'done') task.completedAt = now;
    else delete task.completedAt;
  }

  if (patch.priority && viewer.role === 'admin') {
    task.priority = patch.priority;
  }

  if (patch.assigneeId && viewer.role === 'admin') {
    const users = await listAllUsers();
    const nextAssignee = users.find((u) => u.id === patch.assigneeId);
    if (nextAssignee) {
      task.assigneeId = nextAssignee.id;
      task.assigneeName = nextAssignee.name;
      task.assigneeEmail = nextAssignee.email;
    }
  }

  const noteComment = (patch.comment || patch.commentText || '').trim();
  if (noteComment) {
    task.comments.push(
      normalizeTaskComment({
        id: makeId('cmt'),
        authorId: viewer.userId,
        authorName: viewer.name,
        body: noteComment,
        at: now,
      })
    );
  }

  const mins = Number(patch.logMinutes ?? patch.loggedMinutes ?? 0);
  if (mins > 0) {
    task.timeLogs.push({
      id: makeId('tlog'),
      userId: viewer.userId,
      userName: viewer.name,
      minutes: Math.round(mins),
      note: (patch.logNote || 'Logged engineering sprint time').trim(),
      at: now,
    });
  }

  task.updatedAt = now;
  tasks[idx] = normalizeTask(task);
  writeJsonStore(TASKS_FILE, tasks);

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    action: patch.status ? `task.status.${patch.status}` : 'task.updated',
    entity: 'task',
    entityId: task.id,
    meta: { title: task.title, status: task.status },
  });

  return tasks[idx];
}

export async function getTeamWorkload(): Promise<WorkloadSummaryItem[]> {
  const [users, tasks] = await Promise.all([listAllUsers(), listAllTasks()]);
  const staff = users.filter((u) => u.role === 'employee' || u.role === 'admin');
  const now = Date.now();

  return staff.map((member) => {
    const memberTasks = tasks.filter(
      (t) =>
        t.assigneeId === member.id ||
        t.assigneeEmail.toLowerCase() === member.email.toLowerCase()
    );
    const openTasks = memberTasks.filter((t) => t.status !== 'done').length;
    const completedTasks = memberTasks.filter((t) => t.status === 'done').length;
    const overdueTasks = memberTasks.filter(
      (t) => t.status !== 'done' && t.dueDate && new Date(t.dueDate).getTime() < now
    ).length;
    const loggedMinutesTotal = memberTasks
      .flatMap((t) => t.timeLogs)
      .reduce((sum, l) => sum + (Number(l.minutes) || 0), 0);

    return {
      userId: member.id,
      name: member.name,
      email: member.email,
      role: member.role,
      title:
        member.employeeMeta?.title ||
        (member.role === 'admin' ? 'Studio Principal' : 'Specialist'),
      capacityHoursWeek: member.employeeMeta?.capacityHoursWeek || 35,
      openTasks,
      activeTasks: openTasks,
      completedTasks,
      overdueTasks,
      loggedMinutesTotal,
      loggedMinutes: loggedMinutesTotal,
    };
  });
}

/* ------------------------------------------------------------------ */
/* Notifications & Settings Operations (F10 & F12)                    */
/* ------------------------------------------------------------------ */

export async function listAllNotifications(): Promise<AppNotification[]> {
  const existing = readJsonStore<AppNotification[]>(NOTIFICATIONS_FILE, []);
  if (existing.length === 0) {
    const seeded = buildSeedNotifications();
    writeJsonStore(NOTIFICATIONS_FILE, seeded);
    return seeded;
  }
  return existing.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function listNotificationsForViewer(viewer: Viewer): Promise<AppNotification[]> {
  const all = await listAllNotifications();
  return all.filter((n) => {
    if (n.userId && n.userId === viewer.userId) return true;
    if (n.userEmail.toLowerCase() === viewer.email.toLowerCase()) return true;
    if (viewer.role === 'admin' && n.roleTarget === 'admin') return true;
    return false;
  });
}

export async function createNotification(input: {
  userId?: string;
  userEmail: string;
  roleTarget?: 'user' | 'employee' | 'admin';
  type: string;
  title: string;
  body: string;
  link: string;
}): Promise<AppNotification> {
  const all = await listAllNotifications();
  const item: AppNotification = {
    id: makeId('ntf'),
    userId: input.userId,
    userEmail: input.userEmail.toLowerCase().trim(),
    roleTarget: input.roleTarget,
    type: input.type,
    title: input.title,
    body: input.body,
    link: input.link,
    read: false,
    createdAt: new Date().toISOString(),
  };
  all.unshift(item);
  writeJsonStore(NOTIFICATIONS_FILE, all.slice(0, 200));
  return item;
}

export async function markNotificationsRead(
  viewer: Viewer,
  notificationId?: string
): Promise<AppNotification[]> {
  const all = await listAllNotifications();
  for (const n of all) {
    const belongs =
      n.userId === viewer.userId ||
      n.userEmail.toLowerCase() === viewer.email.toLowerCase() ||
      (viewer.role === 'admin' && n.roleTarget === 'admin');
    if (belongs && (!notificationId || n.id === notificationId)) {
      n.read = true;
    }
  }
  writeJsonStore(NOTIFICATIONS_FILE, all);
  return listNotificationsForViewer(viewer);
}

export async function getStudioSettings(): Promise<StudioSettings> {
  const existing = readJsonStore<StudioSettings | null>(SETTINGS_FILE, null);
  if (!existing || (!existing.studioName && !existing.legalEntityName)) {
    const seeded = buildSeedSettings();
    writeJsonStore(SETTINGS_FILE, seeded);
    return seeded;
  }
  return normalizeSettings(existing);
}

export async function updateStudioSettings(
  viewer: Viewer,
  patch: Partial<Omit<StudioSettings, 'updatedAt'>>
): Promise<StudioSettings> {
  const current = await getStudioSettings();
  const updated = normalizeSettings({
    ...current,
    ...patch,
    studioName: patch.studioName || patch.legalEntityName || current.studioName,
    studioEmail: patch.studioEmail || patch.email || current.studioEmail,
    defaultTaxPct: Number(
      patch.defaultTaxPct ?? patch.defaultTaxPercent ?? current.defaultTaxPct
    ),
    proposalValidityDays: Number(
      patch.proposalValidityDays ?? current.proposalValidityDays
    ),
    updatedAt: new Date().toISOString(),
  });
  writeJsonStore(SETTINGS_FILE, updated);

  await logAudit({
    actorId: viewer.userId,
    actorRole: viewer.role,
    actorName: viewer.name,
    actorEmail: viewer.email,
    action: 'settings.updated',
    entity: 'settings',
    entityId: 'defaults',
    meta: { studioName: updated.studioName, defaultTaxPct: updated.defaultTaxPct },
  });

  return updated;
}
