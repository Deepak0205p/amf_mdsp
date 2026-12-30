import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createLeadFromSubmission } from '@amberflow/core/operations/opsStore';

const leadSchema = z.object({
  name: z.string().trim().min(2).max(120).optional(),
  fullName: z.string().trim().min(2).max(120).optional(),
  email: z.string().email('Valid email is required'),
  phone: z.string().trim().max(30).optional(),
  company: z.string().trim().max(120).optional(),
  companyName: z.string().trim().max(120).optional(),
  service: z.string().trim().max(250).optional(),
  services: z.array(z.string()).optional(),
  projectTitle: z.string().trim().max(200).optional(),
  projectScope: z.string().trim().max(4000).optional(),
  message: z.string().trim().max(4000).optional(),
  targetAudience: z.string().trim().max(500).optional(),
  budget: z.string().trim().max(100).optional(),
  budgetRange: z.string().trim().max(100).optional(),
  timeline: z.string().trim().max(100).optional(),
  desiredTimeline: z.string().trim().max(100).optional(),
  country: z.string().trim().max(80).optional(),
  state: z.string().trim().max(80).optional(),
  district: z.string().trim().max(80).optional(),
  postalCode: z.string().trim().max(30).optional(),
  fullAddress: z.string().trim().max(400).optional(),
  source: z.string().trim().max(100).optional(),
  referralSource: z.string().trim().max(100).optional(),
});

export async function POST(request: Request) {
  try {
    const rawBody = await request.json();
    const parsed = leadSchema.safeParse(rawBody);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid lead data.' },
        { status: 400 }
      );
    }

    const d = parsed.data;
    const servicesList =
      d.services && d.services.length > 0
        ? d.services
        : d.service
        ? d.service.split(',').map((s) => s.trim()).filter(Boolean)
        : ['Website Development'];

    const { lead } = await createLeadFromSubmission(
      {
        fullName: d.fullName || d.name || d.email.split('@')[0],
        email: d.email,
        companyName: d.companyName || d.company || '',
        phone: d.phone || '',
        country: d.country || 'IN',
        state: d.state || '',
        district: d.district || '',
        postalCode: d.postalCode || '',
        fullAddress: d.fullAddress || '',
        services: servicesList,
        projectTitle: d.projectTitle || `${servicesList[0]} Inquiry`,
        projectScope: d.projectScope || d.message || 'Submitted via Amber Flow website.',
        targetAudience: d.targetAudience || '',
        budgetRange: d.budgetRange || d.budget || '₹3,00,000 – ₹6,00,000',
        desiredTimeline: d.desiredTimeline || d.timeline || '1 - 2 Months',
        referralSource: d.referralSource || d.source || 'Website',
      },
      'web_form'
    );

    const webAppUrl = process.env.GOOGLE_SHEETS_WEBAPP_URL?.trim();
    if (webAppUrl) {
      fetch(webAppUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(rawBody),
        redirect: 'follow',
      }).catch(() => {});
    }

    return NextResponse.json({ success: true, status: 'ok', leadId: lead.id });
  } catch (error: any) {
    console.error('Lead submission error:', error);
    return NextResponse.json(
      { error: error?.message || 'Internal server error' },
      { status: 500 }
    );
  }
}
