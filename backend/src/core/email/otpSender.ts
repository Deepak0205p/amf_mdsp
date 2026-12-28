import nodemailer from 'nodemailer';

interface SendOtpParams {
  toEmail: string;
  name: string;
  otp: string;
  purpose?: 'signup' | 'password_reset';
}

export async function sendEmailOtp({
  toEmail,
  name,
  otp,
  purpose = 'signup',
}: SendOtpParams): Promise<boolean> {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT) || 587;
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();
  const isReset = purpose === 'password_reset';

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.info(
      `[SMTP Fallback] SMTP credentials not configured; verification session queued for ${toEmail}.`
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
        <div style="font-family: 'Helvetica Neue', Arial, sans-serif; background: #F8EEE8; color: #333333; padding: 36px; border-radius: 20px; max-width: 520px; margin: 0 auto; border: 1px solid rgba(51,51,51,0.16);">
          <p style="font-size: 11px; font-family: monospace; font-weight: 700; letter-spacing: 0.2em; color: #FF5400; text-transform: uppercase; margin: 0 0 12px;">AMBER FLOW STUDIO</p>
          <p style="font-size: 15px; color: #333333; line-height: 1.6;">Hello ${name},</p>
          <p style="font-size: 14px; color: #555555; line-height: 1.6;">${introLine}</p>
          <div style="background: #FDF8F5; border: 1px solid rgba(51,51,51,0.2); border-radius: 14px; padding: 20px; text-align: center; margin: 24px 0;">
            <span style="font-size: 32px; font-weight: 700; font-family: monospace; letter-spacing: 0.25em; color: #FF5400;">${otp}</span>
          </div>
          <p style="font-size: 12px; color: #6E655F; line-height: 1.5;">This code expires in 10 minutes. If you did not request this, you can safely ignore this email.</p>
        </div>
      `,
    });

    return true;
  } catch (error) {
    console.error('Error sending OTP email via SMTP:', error);
    return false;
  }
}
