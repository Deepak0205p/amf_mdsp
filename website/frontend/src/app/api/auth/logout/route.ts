import { NextResponse } from 'next/server';
import { clearAuthCookie } from '@amberflow/core/auth/jwt';

export async function POST() {
  const response = NextResponse.json({
    success: true,
    message: 'Signed out successfully',
  });
  clearAuthCookie(response);
  return response;
}
