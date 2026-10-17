import { NextResponse } from 'next/server';
import { z } from 'zod';

const signupDirectSchema = z.object({
  name: z.string(),
  email: z.string(),
  password: z.string(),
});

// Direct signup is locked down: users MUST verify email via OTP
export async function POST(request: Request) {
  return NextResponse.json(
    {
      error: 'Direct signup without email OTP verification is disabled. Please verify your email code first.',
      requiresVerification: true,
    },
    { status: 403 }
  );
}
