import { NextResponse } from 'next/server';
import { z } from 'zod';

const leadSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(100),
  email: z.string().email('Valid email is required'),
  phone: z.string().trim().max(25).optional(),
  company: z.string().trim().max(100).optional(),
  service: z.string().trim().max(100).optional(),
  budget: z.string().trim().max(50).optional(),
  message: z.string().trim().max(3000).optional(),
  timeline: z.string().trim().max(50).optional(),
  source: z.string().trim().max(100).optional(),
});

export async function POST(request: Request) {
  try {
    const rawBody = await request.json();
    const parsed = leadSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.errors[0]?.message || 'Invalid lead data.' },
        { status: 400 }
      );
    }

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
      body: JSON.stringify(parsed.data),
      redirect: 'follow',
    });

    const responseText = await response.text();
    let result: any = null;

    try {
      result = JSON.parse(responseText);
    } catch {
      if (response.ok) {
        return NextResponse.json({ success: true });
      }
      return NextResponse.json(
        { error: 'Google Sheets returned an unexpected response. Please check Apps Script deployment permissions.' },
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
