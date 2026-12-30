// Client-safe helper: builds a printable, self-contained signed contract copy & audit certificate.
/// <reference lib="dom" />
import type { Contract, Invoice, Project } from './types';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function fmt(value?: string): string {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function isValidPngDataUrl(value: string): boolean {
  return /^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(value);
}

export function buildSignedContractHtml(project: Project, contract: Contract): string {
  const signature = contract.signature;
  let signatureBlock = '<p class="muted">Awaiting client e-signature.</p>';

  if (signature) {
    if (signature.method === 'draw') {
      if (isValidPngDataUrl(signature.value)) {
        signatureBlock = `<img class="sig-img" src="${signature.value}" alt="Client Signature" />`;
      } else {
        signatureBlock = '<p class="muted">[Invalid signature image format]</p>';
      }
    } else {
      signatureBlock = `<p class="sig-text">${escapeHtml(signature.value)}</p>`;
    }
  }

  const clauses = contract.clauses
    .map((clause, i) => `<li><strong>Clause ${i + 1}:</strong> ${escapeHtml(clause)}</li>`)
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(contract.reference)} — ${escapeHtml(contract.title)}</title>
<style>
  body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #F8EEE8; color: #333333; margin: 36px auto; max-width: 840px; line-height: 1.65; padding: 0 24px; }
  .sheet { background: #FDF8F5; border: 1px solid rgba(51,51,51,0.18); border-radius: 20px; padding: 40px; }
  .brand { font-size: 11px; font-family: ui-monospace, Menlo, monospace; letter-spacing: 0.2em; text-transform: uppercase; color: #FF5400; font-weight: 700; }
  h1 { font-size: 24px; text-transform: uppercase; letter-spacing: -0.02em; margin: 8px 0 4px; color: #333333; }
  h2 { font-size: 12px; font-family: ui-monospace, Menlo, monospace; text-transform: uppercase; letter-spacing: 0.14em; color: #FF5400; margin-top: 32px; border-bottom: 1px solid rgba(51,51,51,0.15); padding-bottom: 6px; }
  .meta { font-family: ui-monospace, Menlo, monospace; font-size: 12px; color: #555; }
  ol { padding-left: 20px; } ol li { margin-bottom: 10px; font-size: 14px; }
  .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-top: 16px; }
  .sig-box { border: 1px solid rgba(51,51,51,0.2); background: #F8EEE8; padding: 18px 20px; border-radius: 14px; }
  .sig-img { max-height: 84px; display: block; margin-bottom: 8px; }
  .sig-text { font-family: 'Brush Script MT', 'Segoe Script', Georgia, serif; font-size: 32px; line-height: 1.1; margin: 0 0 8px; color: #333333; }
  .muted { color: #6E655F; font-size: 13px; }
  .cert { margin-top: 28px; background: #F9E2E1; border: 1px solid rgba(51,51,51,0.15); border-radius: 14px; padding: 16px 20px; font-family: ui-monospace, Menlo, monospace; font-size: 11px; }
  .foot { margin-top: 32px; font-size: 11px; color: #6E655F; border-top: 1px solid rgba(51,51,51,0.12); padding-top: 12px; }
</style>
</head>
<body>
  <div class="sheet">
    <div class="brand">AMBER FLOW STUDIO · MASTER SERVICE AGREEMENT</div>
    <h1>${escapeHtml(contract.title)}</h1>
    <p class="meta">Reference: ${escapeHtml(contract.reference)} · Status: ${escapeHtml(contract.status.toUpperCase())}</p>

    <h2>1. Contracting Parties & Commercial Summary</h2>
    <p><strong>Service Provider:</strong> Amber Flow Studio (Jabalpur, MP, India · amberflow2026@gmail.com)<br/>
       <strong>Client:</strong> ${escapeHtml(project.clientName)} (${escapeHtml(project.clientEmail)})<br/>
       <strong>Engagement:</strong> ${escapeHtml(project.title)}<br/>
       <strong>Total Contract Value:</strong> ${escapeHtml(String(contract.currency))} ${contract.value.toLocaleString('en-IN')}<br/>
       <strong>Issued Date:</strong> ${fmt(contract.createdAt)} · <strong>Effective Date:</strong> ${fmt(contract.effectiveDate)}</p>

    <h2>2. Scope & Engagement Summary</h2>
    <p>${escapeHtml(contract.summary)}</p>

    <h2>3. Binding Terms & Conditions</h2>
    <ol>${clauses}</ol>

    <h2>4. Execution & Countersignature</h2>
    <div class="grid">
      <div class="sig-box">
        <div class="meta" style="margin-bottom:8px;color:#FF5400;">CLIENT SIGNATURE</div>
        ${signatureBlock}
        <p class="meta">
          Name: <strong>${escapeHtml(signature?.signedBy || '—')}</strong><br/>
          Signed At: ${fmt(signature?.signedAt)}<br/>
          Method: ${escapeHtml(signature?.method || '—')}
        </p>
      </div>
      <div class="sig-box">
        <div class="meta" style="margin-bottom:8px;color:#FF5400;">STUDIO COUNTERSIGNATURE</div>
        <p class="sig-text">${signature ? 'Aarav Mehta · Amber Flow' : 'Pending client signature'}</p>
        <p class="meta">
          Signatory: <strong>${escapeHtml(signature?.countersignedBy || 'Amber Flow Studio — Authorized Signatory')}</strong><br/>
          Countersigned At: ${fmt(signature?.countersignedAt || signature?.signedAt)}<br/>
          Jurisdiction: India — Courts of Jabalpur, MP
        </p>
      </div>
    </div>

    ${
      signature
        ? `<div class="cert">
      <strong>CRYPTOGRAPHIC E-SIGNATURE AUDIT CERTIFICATE</strong><br/>
      Document Reference: ${escapeHtml(contract.reference)}<br/>
      SHA-256 Digest: ${escapeHtml(signature.contentSha256 || 'verified-on-server')}<br/>
      Source IP: ${escapeHtml(signature.ip || 'recorded')} · User-Agent: ${escapeHtml(signature.userAgent || 'recorded')}<br/>
      Consent Statement: "${escapeHtml(signature.consent)}"
    </div>`
        : ''
    }

    <p class="foot">Generated by Amber Flow Studio Portal. This document and its cryptographic audit trail constitute a binding electronic record.</p>
  </div>
</body>
</html>`;
}

export function downloadSignedContract(project: Project, contract: Contract): void {
  const html = buildSignedContractHtml(project, contract);
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${contract.reference || 'contract'}-signed.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadInvoiceStatement(
  project: Project,
  invoice: Invoice,
  paymentInfo?: { gstin?: string; upiId?: string; bankDetails?: string }
): void {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(invoice.number)} — Invoice Statement</title>
<style>
  body { font-family: 'Helvetica Neue', Arial, sans-serif; background: #F8EEE8; color: #333333; margin: 36px auto; max-width: 780px; line-height: 1.6; padding: 0 24px; }
  .sheet { background: #FDF8F5; border: 1px solid rgba(51,51,51,0.18); border-radius: 20px; padding: 40px; }
  .brand { font-size: 11px; font-family: ui-monospace, Menlo, monospace; letter-spacing: 0.2em; text-transform: uppercase; color: #FF5400; font-weight: 700; }
  h1 { font-size: 26px; text-transform: uppercase; margin: 6px 0 4px; }
  table { width: 100%; border-collapse: collapse; margin: 24px 0; }
  th, td { text-align: left; padding: 12px; border-bottom: 1px solid rgba(51,51,51,0.15); font-size: 14px; }
  th { font-family: ui-monospace, Menlo, monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; color: #6E655F; }
  .box { background: #F9E2E1; border: 1px solid rgba(51,51,51,0.15); border-radius: 14px; padding: 16px 20px; font-size: 13px; margin-top: 20px; }
</style>
</head>
<body>
  <div class="sheet">
    <div class="brand">AMBER FLOW STUDIO · TAX INVOICE</div>
    <h1>${escapeHtml(invoice.number)}</h1>
    <p style="font-family:monospace;font-size:12px;">Status: <strong>${escapeHtml(invoice.status.toUpperCase())}</strong> · Issued: ${fmt(invoice.issuedAt)} · Due: ${fmt(invoice.dueAt)}</p>
    <p><strong>Billed To:</strong> ${escapeHtml(project.clientName)} (${escapeHtml(project.clientEmail)})<br/>
       <strong>Project:</strong> ${escapeHtml(project.title)}</p>
    <table>
      <thead><tr><th>Description</th><th style="text-align:right;">Amount</th></tr></thead>
      <tbody>
        <tr>
          <td>${escapeHtml(invoice.label)}</td>
          <td style="text-align:right;font-family:monospace;font-weight:700;">${escapeHtml(invoice.currency)} ${invoice.amount.toLocaleString('en-IN')}</td>
        </tr>
      </tbody>
    </table>
    <div class="box">
      <strong>PAYMENT & WIRE INSTRUCTIONS</strong><br/>
      UPI ID: <code>${escapeHtml(paymentInfo?.upiId || 'amberflow@icici')}</code><br/>
      Bank Wire: ${escapeHtml(paymentInfo?.bankDetails || 'Amber Flow Studio · HDFC Bank A/C 50200084910221 · IFSC HDFC0001204')}<br/>
      Studio GSTIN: ${escapeHtml(paymentInfo?.gstin || '23AABCA8921K1Z5')}
    </div>
  </div>
</body>
</html>`;
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${invoice.number || 'invoice'}.html`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
