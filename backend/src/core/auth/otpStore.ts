import { createHash } from 'crypto';
import { getFirestoreDb } from '../firebase/admin';
import { isProductionRuntime } from '../firebase/runtime';
import { readJsonStore, writeJsonStore } from '../utils/dataDir';

export interface PendingOtpRecord {
  email: string;
  name: string;
  passwordHash: string;
  otp: string;
  expiresAt: number;
  attempts: number;
  /** Which flow the code belongs to. Codes are never cross-usable between flows. */
  purpose?: 'signup' | 'password_reset';
}

const OTP_FILE = 'pending_otps.json';
const OTP_COLLECTION = 'pendingOtps';

function otpDocId(email: string): string {
  return createHash('sha256').update(email.toLowerCase().trim()).digest('hex');
}

function readOtps(): PendingOtpRecord[] {
  return readJsonStore<PendingOtpRecord[]>(OTP_FILE, []);
}

function writeOtps(records: PendingOtpRecord[]): void {
  writeJsonStore(OTP_FILE, records);
}

export async function savePendingOtp(record: Omit<PendingOtpRecord, 'attempts'>): Promise<void> {
  const normalizedEmail = record.email.toLowerCase().trim();
  const entry: PendingOtpRecord = {
    ...record,
    email: normalizedEmail,
    attempts: 0,
  };

  const db = getFirestoreDb();
  if (db) {
    await db.collection(OTP_COLLECTION).doc(otpDocId(normalizedEmail)).set(entry);
    return;
  }

  if (isProductionRuntime()) {
    throw new Error('Firestore is unavailable in production; refusing to store OTP in local JSON.');
  }

  const records = readOtps().filter((r) => r.email.toLowerCase() !== normalizedEmail);
  records.push(entry);
  writeOtps(records);
}

export async function verifyAndConsumeOtp(
  email: string,
  providedOtp: string,
  purpose: 'signup' | 'password_reset' = 'signup'
): Promise<{ success: boolean; error?: string; record?: PendingOtpRecord }> {
  const normalizedEmail = email.toLowerCase().trim();
  const db = getFirestoreDb();

  if (db) {
    const ref = db.collection(OTP_COLLECTION).doc(otpDocId(normalizedEmail));
    return db.runTransaction(async (tx) => {
      const snap = await tx.get(ref);
      if (!snap.exists) {
        return {
          success: false,
          error:
            purpose === 'password_reset'
              ? 'No password reset request found for this email. Please request a new code.'
              : 'No verification request found for this email. Please sign up again.',
        };
      }

      const record = snap.data() as PendingOtpRecord;
      const recordPurpose = record.purpose ?? 'signup';
      if (recordPurpose !== purpose) {
        return {
          success: false,
          error: 'This code is not valid for the requested action. Please request a new one.',
        };
      }

      if (Date.now() > record.expiresAt) {
        tx.delete(ref);
        return { success: false, error: 'Verification code has expired. Please request a new one.' };
      }

      if (record.attempts >= 5) {
        tx.delete(ref);
        return { success: false, error: 'Too many incorrect attempts. Please sign up again.' };
      }

      if (record.otp !== providedOtp.trim()) {
        const nextAttempts = record.attempts + 1;
        tx.update(ref, { attempts: nextAttempts });
        return { success: false, error: `Invalid code. ${5 - nextAttempts} attempts remaining.` };
      }

      tx.delete(ref);
      return { success: true, record };
    });
  }

  if (isProductionRuntime()) {
    throw new Error('Firestore is unavailable in production; refusing to read OTP from local JSON.');
  }

  const records = readOtps();
  const index = records.findIndex((r) => r.email.toLowerCase() === normalizedEmail);

  if (index === -1) {
    return {
      success: false,
      error:
        purpose === 'password_reset'
          ? 'No password reset request found for this email. Please request a new code.'
          : 'No verification request found for this email. Please sign up again.',
    };
  }

  const record = records[index];

  const recordPurpose = record.purpose ?? 'signup';
  if (recordPurpose !== purpose) {
    return {
      success: false,
      error: 'This code is not valid for the requested action. Please request a new one.',
    };
  }

  if (Date.now() > record.expiresAt) {
    records.splice(index, 1);
    writeOtps(records);
    return { success: false, error: 'Verification code has expired. Please request a new one.' };
  }

  if (record.attempts >= 5) {
    records.splice(index, 1);
    writeOtps(records);
    return { success: false, error: 'Too many incorrect attempts. Please sign up again.' };
  }

  if (record.otp !== providedOtp.trim()) {
    record.attempts += 1;
    writeOtps(records);
    return { success: false, error: `Invalid code. ${5 - record.attempts} attempts remaining.` };
  }

  records.splice(index, 1);
  writeOtps(records);

  return { success: true, record };
}
