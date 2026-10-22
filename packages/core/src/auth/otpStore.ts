import fs from 'fs';
import path from 'path';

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

// The data directory is a runtime location (env override), so it must not be
// statically traced — see the turbopackIgnore comments below.
const DATA_DIR = path.resolve(/*turbopackIgnore: true*/ process.cwd(), process.env.DATA_DIR || '.data');
const OTP_FILE = path.join(DATA_DIR, 'pending_otps.json');

function ensureOtpFile() {
  if (!fs.existsSync(/*turbopackIgnore: true*/ DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(OTP_FILE)) {
    fs.writeFileSync(OTP_FILE, JSON.stringify([], null, 2), 'utf-8');
  }
}

function readOtps(): PendingOtpRecord[] {
  ensureOtpFile();
  try {
    const raw = fs.readFileSync(OTP_FILE, 'utf-8');
    return JSON.parse(raw || '[]');
  } catch {
    return [];
  }
}

function writeOtps(records: PendingOtpRecord[]): void {
  ensureOtpFile();
  fs.writeFileSync(OTP_FILE, JSON.stringify(records, null, 2), 'utf-8');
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

  // Purpose match: a signup code can never be used to reset a password and
  // vice versa. Records without a purpose default to signup (legacy records).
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

  // Success - remove consumed OTP
  records.splice(index, 1);
  writeOtps(records);

  return { success: true, record };
}
