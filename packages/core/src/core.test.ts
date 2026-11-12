import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateProposalTotals,
  findMissingRequiredFields,
  isLeadSlaBreached,
  type Project,
  redactProjectForEmployee,
  renderTemplateString,
} from './projects/types';
import { computeLeadDedupeKey } from './operations/opsStore';
import { computeContractSha256 } from './projects/projectStore';

test('calculateProposalTotals computes subtotal, taxAmount, and total accurately', () => {
  const result = calculateProposalTotals(
    [
      { qty: 2, unitPrice: 50000 },
      { qty: 1, unitPrice: 120000 },
    ],
    18
  );
  assert.equal(result.subtotal, 220000);
  assert.equal(result.taxAmount, 39600);
  assert.equal(result.total, 259600);
});

test('isLeadSlaBreached flags only new leads older than 24 hours', () => {
  const now = Date.now();
  const thirtyHoursAgo = new Date(now - 30 * 3600 * 1000).toISOString();
  const fourHoursAgo = new Date(now - 4 * 3600 * 1000).toISOString();

  assert.equal(
    isLeadSlaBreached({ status: 'new', fetchedAt: thirtyHoursAgo, form: { submittedAt: thirtyHoursAgo } }, now),
    true
  );
  assert.equal(
    isLeadSlaBreached({ status: 'new', fetchedAt: fourHoursAgo, form: { submittedAt: fourHoursAgo } }, now),
    false
  );
  assert.equal(
    isLeadSlaBreached({ status: 'proposal_sent', fetchedAt: thirtyHoursAgo, form: { submittedAt: thirtyHoursAgo } }, now),
    false
  );
});

test('computeLeadDedupeKey is deterministic and case-insensitive on email and title', () => {
  const keyA = computeLeadDedupeKey({
    source: 'web_form',
    email: 'Client@Acme.io ',
    submittedAt: '2026-11-12T00:00:00.000Z',
    projectTitle: 'Headless Storefront',
  });
  const keyB = computeLeadDedupeKey({
    source: 'WEB_FORM',
    email: 'client@acme.io',
    submittedAt: '2026-11-12T00:00:00.000Z',
    projectTitle: 'headless storefront',
  });
  assert.equal(keyA, keyB);
  assert.equal(keyA.length, 64);
});

test('redactProjectForEmployee strips budget, currency, contracts, invoices, and milestone amounts', () => {
  const sampleProject: Project = {
    id: 'prj_1',
    clientId: 'usr_1',
    clientName: 'Vikram',
    clientEmail: 'client@acme.io',
    title: 'Acme Storefront',
    service: 'Website Development',
    status: 'in_progress',
    health: 'on_track',
    progress: 50,
    budget: 480000,
    currency: 'INR',
    startDate: '2026-10-01',
    targetDate: '2026-12-01',
    team: [],
    milestones: [{ id: 'ms_1', title: 'Phase 1', status: 'completed', amount: 240000 }],
    deliverables: [],
    activity: [],
    contracts: [
      {
        id: 'ctr_1',
        title: 'MSA',
        reference: 'AGR-2026-0001',
        value: 480000,
        currency: 'INR',
        status: 'signed',
        summary: 'Summary',
        clauses: [],
        createdAt: '2026-10-01',
      },
    ],
    invoices: [
      {
        id: 'inv_1',
        number: 'INV-2026-0001',
        label: 'Deposit',
        amount: 240000,
        currency: 'INR',
        status: 'paid',
        issuedAt: '2026-10-01',
        dueAt: '2026-10-08',
      },
    ],
    createdAt: '2026-10-01',
    updatedAt: '2026-10-01',
  };

  const redacted = redactProjectForEmployee(sampleProject) as Record<string, unknown>;
  assert.equal('budget' in redacted, false);
  assert.equal('currency' in redacted, false);
  assert.equal('contracts' in redacted, false);
  assert.equal('invoices' in redacted, false);
  assert.equal('amount' in (redacted.milestones as Array<Record<string, unknown>>)[0], false);
  assert.equal(redacted.title, 'Acme Storefront');
});

test('renderTemplateString HTML-escapes variables and findMissingRequiredFields detects missing keys', () => {
  const html = '<p>Hello {{client_name}}, total is {{amount}}, note: {{optional_note}}</p>';
  const rendered = renderTemplateString(html, {
    client_name: 'Acme <script>alert(1)</script>',
    amount: '₹4,80,000',
  });
  assert.equal(
    rendered,
    '<p>Hello Acme &lt;script&gt;alert(1)&lt;/script&gt;, total is ₹4,80,000, note: —</p>'
  );

  const missing = findMissingRequiredFields(
    [
      { key: 'client_name', label: 'Client Name', type: 'text', required: true },
      { key: 'amount', label: 'Amount', type: 'text', required: true },
      { key: 'optional_note', label: 'Optional Note', type: 'text', required: false },
    ],
    { client_name: 'Acme' }
  );
  assert.deepEqual(missing, ['Amount']);
});

test('computeContractSha256 produces tamper-evident SHA-256 digest', () => {
  const base = {
    contractId: 'ctr_1',
    reference: 'AGR-2026-0001',
    clauses: ['Clause 1', 'Clause 2'],
    signedBy: 'Vikram Singhania',
    signedAt: '2026-11-12T08:00:00.000Z',
    method: 'type',
  };
  const hash1 = computeContractSha256(base);
  const hash2 = computeContractSha256({ ...base, clauses: ['Clause 1', 'Clause 2 modified'] });
  assert.equal(hash1.length, 64);
  assert.notEqual(hash1, hash2);
});
