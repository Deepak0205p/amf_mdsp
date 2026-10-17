import nodemailer from 'nodemailer';

export interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

/**
 * Generic transactional email sender (SMTP via nodemailer).
 *
 * Used by portal notifications (lock/unlock, employee provisioning, later the
 * document engine). OTP delivery keeps its own dedicated template in
 * otpSender.ts. Phase 5's email module will unify both onto this transport.
 *
 * Fail-soft by design: notification failures never break the triggering
 * action — callers get `false` and log, business state stays consistent.
 */
export async function sendEmail({ to, subject, html, text }: SendEmailParams): Promise<boolean> {
  const smtpHost = process.env.SMTP_HOST;
  const smtpPort = Number(process.env.SMTP_PORT) || 587;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;

  if (!smtpHost || !smtpUser || !smtpPass) {
    if (process.env.NODE_ENV === 'production') {
      // Fail closed: claiming delivery that cannot happen would hide outages.
      console.error(`[email] SMTP credentials not configured — cannot deliver "${subject}" to ${to}.`);
      return false;
    }
    console.info(
      `[SMTP NOTICE] Development mock mode: email to ${to} ("${subject}") was not actually sent.`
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

    await transporter.sendMail({
      from: `"Amber Flow Studio" <${process.env.SMTP_FROM || smtpUser}>`,
      to,
      subject,
      html,
      text,
    });

    return true;
  } catch (error) {
    console.error(`Error sending email ("${subject}" to ${to}) via SMTP:`, error);
    return false;
  }
}

/** Shared dark-card shell so all transactional mail stays on studio design. */
export function emailShell(bodyHtml: string): string {
  return `
    <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background: #09090b; color: #fafafa; padding: 40px; border-radius: 8px; max-width: 520px; margin: 0 auto; border: 1px solid #27272a;">
      <h2 style="font-size: 16px; font-weight: 700; letter-spacing: 0.15em; color: #ffffff; text-transform: uppercase; margin-bottom: 24px;">AMBER FLOW STUDIO</h2>
      ${bodyHtml}
      <p style="font-size: 12px; color: #71717a; line-height: 1.5; margin-top: 28px;">Amber Flow Studio · amberflow.space · Questions? Reply to this email or write to amberflow2026@gmail.com.</p>
    </div>
  `;
}
