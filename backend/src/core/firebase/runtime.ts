import { NextResponse } from 'next/server';
import { getFirestoreDb } from './admin';

export function isProductionRuntime(): boolean {
  return process.env.NODE_ENV === 'production' || process.env.REQUIRE_FIRESTORE === 'true';
}

export function isWriteFreezeActive(): boolean {
  return process.env.MAINTENANCE_MODE === 'true' || process.env.WRITE_FREEZE === 'true';
}

export function maintenanceResponse(): NextResponse {
  return NextResponse.json(
    {
      error: 'System is temporarily in write-freeze maintenance mode. Please try again shortly.',
      maintenance: true,
    },
    { status: 503 }
  );
}

/**
 * Guard for mutating API handlers during production cutover.
 * Call at the start of POST/PATCH/DELETE handlers.
 */
export function checkWriteFreeze(): NextResponse | null {
  if (isWriteFreezeActive()) {
    return maintenanceResponse();
  }
  return null;
}

/**
 * Returns a Firestore instance or throws in production (never falls back to
 * local JSON files when NODE_ENV === 'production' or REQUIRE_FIRESTORE === 'true').
 */
export function requireFirestoreDb() {
  const db = getFirestoreDb();
  if (!db && isProductionRuntime()) {
    throw new Error(
      'Firestore is unavailable in production; refusing to fall back to local JSON storage. Check FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, and FIREBASE_PRIVATE_KEY.'
    );
  }
  return db;
}
