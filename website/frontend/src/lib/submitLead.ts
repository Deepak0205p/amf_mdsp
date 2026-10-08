// Secure Utility to submit lead data to Google Sheets
// URL is strictly accessed via NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL environment variable

// Client-side rate limiting tracker (Prevents repeated rapid double-clicks and client spam)
let lastSubmissionTimestamp = 0;
const SUBMISSION_COOLDOWN_MS = 4000; // 4 seconds between form submissions

export async function submitLeadToSheet(payload: {
  sheetName: 'project' | 'call';
  [key: string]: any;
}) {
  const directUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL;

  // 1. Strict validation: Only proceed if URL is configured and originates from legitimate Google Script domain
  if (!directUrl || typeof directUrl !== 'string' || !directUrl.trim()) {
    console.error('Configuration Error: NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL is not set in environment variables.');
    throw new Error('Submission endpoint is not configured. Please set NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL in your environment.');
  }

  const trimmedUrl = directUrl.trim();
  if (!trimmedUrl.startsWith('https://script.google.com/')) {
    console.error('Security Warning: NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL does not point to a legitimate script.google.com origin.');
    throw new Error('Invalid submission endpoint detected.');
  }

  // 2. Client-side rapid duplicate submission prevention
  const now = Date.now();
  if (now - lastSubmissionTimestamp < SUBMISSION_COOLDOWN_MS) {
    throw new Error('Please wait a few seconds before submitting again.');
  }
  lastSubmissionTimestamp = now;

  // 3. Formula Injection and Prototype Pollution sanitization on all client inputs before sending
  const sanitizedPayload: Record<string, any> = {};
  const DANGEROUS_PREFIXES = ['=', '+', '-', '@', '\t', '\r', '%', '|'];

  for (const [key, value] of Object.entries(payload)) {
    if (key === '__proto__' || key === 'constructor' || key === 'prototype') {
      continue;
    }

    if (typeof value === 'string') {
      const trimmed = value.trim();
      // Neutralize formula injection in Google Sheets
      if (DANGEROUS_PREFIXES.some((prefix) => trimmed.startsWith(prefix))) {
        sanitizedPayload[key] = `'${trimmed}`;
      } else {
        sanitizedPayload[key] = trimmed;
      }
    } else {
      sanitizedPayload[key] = value;
    }
  }

  // Attach submission timestamp
  sanitizedPayload.submittedAt = new Date().toISOString();

  try {
    // Mode no-cors avoids CORS blocking by Google Sheets on static hosting
    await fetch(trimmedUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(sanitizedPayload),
    });

    return { success: true };
  } catch (err: any) {
    console.error('Lead submission error:', err);
    throw new Error(err?.message || 'Failed to submit. Please check your internet connection.');
  }
}
