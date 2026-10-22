// Client-side helper: builds a printable, self-contained signed contract copy.
import type { Contract, Project } from './types';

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
  let signatureBlock = '<p class="muted">Not signed yet.</p>';

  if (signature) {
    if (signature.method === 'draw') {
      if (isValidPngDataUrl(signature.value)) {
        signatureBlock = `<img class="sig-img" src="${signature.value}" alt="Signature" />`;
      } else {
        signatureBlock = '<p class="muted">[Invalid or unsafe signature image format]</p>';
      }
    } else {
      signatureBlock = `<p class="sig-text">${escapeHtml(signature.value)}</p>`;
    }
  }

  const clauses = contract.clauses
    .map((clause, i) => `<li><strong>${i + 1}.</strong> ${escapeHtml(clause)}</li>`)
    .join('');

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>${escapeHtml(contract.reference)} — ${escapeHtml(contract.title)}</title>
<style>
  body { font-family: Georgia, 'Times New Roman', serif; color: #111; margin: 40px auto; max-width: 820px; line-height: 1.7; }
  h1 { font-size: 22px; margin-bottom: 4px; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: .12em; color: #555; margin-top: 34px; border-bottom: 1px solid #ddd; padding-bottom: 6px; }
  .meta { font-family: ui-monospace, Menlo, monospace; font-size: 12px; color: #444; }
  ol { padding-left: 22px; } ol li { margin-bottom: 8px; }
  .sig-box { border: 1px solid #ccc; padding: 18px 20px; margin-top: 14px; border-radius: 6px; }
  .sig-img { max-height: 90px; display: block; margin-bottom: 8px; }
  .sig-text { font-family: 'Brush Script MT', 'Segoe Script', cursive; font-size: 40px; line-height: 1.1; margin: 0 0 8px; }
  .muted { color: #777; font-size: 13px; }
  .foot { margin-top: 40px; font-size: 11px; color: #777; border-top: 1px solid #eee; padding-top: 12px; }
</style>
</head>
<body>
  <h1>${escapeHtml(contract.title)}</h1>
  <p class="meta">Reference: ${escapeHtml(contract.reference)} · Status: ${escapeHtml(contract.status.replace('_', ' '))}</p>

  <h2>Parties</h2>
  <p><strong>Provider:</strong> Amber Flow Studio<br/>
     <strong>Client:</strong> ${escapeHtml(project.clientName)} (${escapeHtml(project.clientEmail)})<br/>
     <strong>Project:</strong> ${escapeHtml(project.title)}<br/>
     <strong>Contract value:</strong> ${escapeHtml(String(contract.currency))} ${contract.value.toLocaleString('en-IN')}<br/>
     <strong>Issued:</strong> ${fmt(contract.createdAt)} · <strong>Effective:</strong> ${fmt(contract.effectiveDate)}</p>

  <h2>Summary</h2>
  <p>${escapeHtml(contract.summary)}</p>

  <h2>Terms</h2>
  <ol>${clauses}</ol>

  <h2>Signature</h2>
  <div class="sig-box">
    ${signatureBlock}
    <p class="meta">
      Signed by: <strong>${escapeHtml(signature?.signedBy || '—')}</strong><br/>
      Signed at: ${fmt(signature?.signedAt)}<br/>
      Method: ${escapeHtml(signature?.method || '—')} · Source IP: ${escapeHtml(signature?.ip || 'n/a')}<br/>
      Consent: ${escapeHtml(signature?.consent || '—')}
    </p>
  </div>

  <p class="foot">This copy was generated from the Amber Flow client portal. It reflects the signature recorded at the time of download.</p>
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
