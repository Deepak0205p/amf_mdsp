// Utility to submit lead data to Google Sheets
// Uses NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL directly on static deployments (Render/GitHub Pages)
// or falls back to /api/submit-lead if hosted with a Node server.

export async function submitLeadToSheet(payload: {
  sheetName: 'project' | 'call';
  [key: string]: any;
}) {
  const directUrl =
    process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL ||
    'https://script.google.com/macros/s/AKfycbxRN3Ov7rStRW2nlNnYkqOEf3o1CzdlJYdW6ic8TiAo6hLGLx7lqlOeh6KFRhfCzuZTeg/exec';

  try {
    // Mode no-cors avoids CORS blocking by Google Sheets on static hosting
    await fetch(directUrl, {
      method: 'POST',
      mode: 'no-cors',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    });

    return { success: true };
  } catch (err: any) {
    console.error('Lead submission error:', err);
    throw new Error(err?.message || 'Failed to submit. Please check your connection.');
  }
}
