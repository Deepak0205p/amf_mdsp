import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const webAppUrl = process.env.GOOGLE_SHEETS_WEBAPP_URL;

    if (!webAppUrl) {
      return NextResponse.json(
        { error: 'Google Sheets Web App URL not configured in environment variables' },
        { status: 500 }
      );
    }

    const response = await fetch(webAppUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(body),
      redirect: 'follow',
    });

    const responseText = await response.text();
    let result: any = null;

    try {
      result = JSON.parse(responseText);
    } catch {
      // If Apps Script returns HTML or plain text instead of JSON
      if (response.ok) {
        return NextResponse.json({ success: true });
      }
      return NextResponse.json(
        { error: 'Google Sheets returned an unexpected response. Please check Apps Script deployment permissions (Anyone).' },
        { status: 500 }
      );
    }

    if (result && result.status === 'error') {
      return NextResponse.json(
        { error: result.message || result.error || 'Failed to submit data to sheet' },
        { status: 500 }
      );
    }

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Sheet submission error:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
