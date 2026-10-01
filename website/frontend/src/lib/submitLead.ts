// Utility to submit lead data to Google Sheets
// URL is strictly accessed via NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL environment variable

export async function submitLeadToSheet(payload: {
  sheetName: 'project' | 'call';
  [key: string]: any;
}) {
  const directUrl = process.env.NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL;

  // Strict check: Only proceed if URL is present in environment variables
  if (!directUrl || typeof directUrl !== 'string' || !directUrl.trim()) {
    console.error('Configuration Error: NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL is not set in environment variables.');
    throw new Error('Submission endpoint is not configured. Please set NEXT_PUBLIC_GOOGLE_SHEETS_WEBAPP_URL in your environment.');
  }

  try {
    // Mode no-cors avoids CORS blocking by Google Sheets on static hosting
    await fetch(directUrl.trim(), {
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
    throw new Error(err?.message || 'Failed to submit. Please check your internet connection.');
  }
}
