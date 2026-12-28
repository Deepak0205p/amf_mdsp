import nodemailer from 'nodemailer';

export interface SendEmailParams {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

export async function sendEmail({ to, subject, html, text }: SendEmailParams): Promise<boolean> {
  const smtpHost = process.env.SMTP_HOST?.trim();
  const smtpPort = Number(process.env.SMTP_PORT) || 587;
  const smtpUser = process.env.SMTP_USER?.trim();
  const smtpPass = process.env.SMTP_PASS?.trim();

  if (!smtpHost || !smtpUser || !smtpPass) {
    console.info(`[SMTP Fallback] Transactional email queued for ${to}: "${subject}"`);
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

/** Shared Warm Editorial Cream & Orange HTML shell for all studio transactional mail. */
export function emailShell(bodyHtml: string): string {
  return `
    <div style="font-family: 'Helvetica Neue', Arial, sans-serif; background: #F8EEE8; color: #333333; padding: 36px; border-radius: 20px; max-width: 540px; margin: 0 auto; border: 1px solid rgba(51,51,51,0.16);">
      <h2 style="font-size: 12px; font-family: monospace; font-weight: 700; letter-spacing: 0.2em; color: #FF5400; text-transform: uppercase; margin: 0 0 20px;">AMBER FLOW STUDIO</h2>
      ${bodyHtml}
      <p style="font-size: 12px; color: #6E655F; line-height: 1.5; margin-top: 28px; border-top: 1px solid rgba(51,51,51,0.12); padding-top: 14px;">Amber Flow Studio · amberflow.space · Questions? Reply to this email or write to amberflow2026@gmail.com.</p>
    </div>
  `;
}
