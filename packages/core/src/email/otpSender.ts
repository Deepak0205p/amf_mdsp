import nodemailer from 'nodemailer';

interface SendOtpParams {
  toEmail: string;
  name: string;
  otp: string;
  purpose?: 'signup' | 'password_reset';
}

export async function sendEmailOtp({ toEmail, name, otp, purpose = 'signup' }: SendOtpParams): Promise<boolean> {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT) || 587;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const isReset = purpose === 'password_reset';

  // SECURITY: the OTP is never printed to server logs. Logs are globally
  // readable on many hosts; leaking codes from them defeats verification.
  if (!smtpHost || !smtpUser || !smtpPass) {
    if (process.env.NODE_ENV === 'production') {
      // Fail closed: without SMTP credentials the code cannot be delivered,
      // and a "success" response would block real users and mask the outage.
      console.error(`[OTP delivery] SMTP credentials not configured — cannot deliver ${purpose} code to ${toEmail}.`);
      return false;
    }
    console.info(
      `[SMTP NOTICE] SMTP credentials not set in env. Development mock mode active: OTP code is [${otp}]`
    );
    return true;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const introLine = isReset
      ? 'Use the following verification code to confirm your password reset:'
      : 'Use the following verification code to complete your client portal registration:';

    await transporter.sendMail({
      from: `"Amber Flow Studio" <${process.env.SMTP_FROM || smtpUser}>`,
      to: toEmail,
      subject: isReset
        ? `Reset your Amber Flow password — code ${otp}`
        : `Your Amber Flow Verification Code: ${otp}`,
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #09090b; color: #fafafa; padding: 40px; border-radius: 8px; max-width: 500px; margin: 0 auto; border: 1px solid #27272a;">
          <h2 style="font-size: 16px; font-weight: 700; letter-spacing: 0.15em; color: #ffffff; text-transform: uppercase; margin-bottom: 24px;">AMBER FLOW STUDIO</h2>
          <p style="font-size: 14px; color: #d4d4d8; line-height: 1.6;">Hello ${name},</p>
          <p style="font-size: 14px; color: #a1a1aa; line-height: 1.6;">${introLine}</p>
          
          <div style="background: #141519; border: 1px solid #3f3f46; border-radius: 6px; padding: 20px; text-align: center; margin: 28px 0;">
            <span style="font-size: 32px; font-weight: 700; font-family: monospace; letter-spacing: 0.25em; color: #ffffff;">${otp}</span>
          </div>

          <p style="font-size: 12px; color: #71717a; line-height: 1.5;">This code will expire in 10 minutes. If you did not request this, you can safely ignore this email.</p>
        </div>
      `,
    });

    return true;
  } catch (error) {
    console.error('Error sending OTP email via SMTP:', error);
    return false;
  }
}
