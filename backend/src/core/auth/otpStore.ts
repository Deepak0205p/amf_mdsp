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

function readOtps(): PendingOtpRecord[] {
  return readJsonStore<PendingOtpRecord[]>(OTP_FILE, []);
}

function writeOtps(records: PendingOtpRecord[]): void {
  writeJsonStore(OTP_FILE, records);
}

export function savePendingOtp(record: Omit<PendingOtpRecord, 'attempts'>): void {
  const records = readOtps().filter((r) => r.email.toLowerCase() !== record.email.toLowerCase());
  records.push({
    ...record,
    attempts: 0,
  });
  writeOtps(records);
}

export function verifyAndConsumeOtp(
  email: string,
  providedOtp: string,
  purpose: 'signup' | 'password_reset' = 'signup'
): { success: boolean; error?: string; record?: PendingOtpRecord } {
  const records = readOtps();
  const normalizedEmail = email.toLowerCase().trim();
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
