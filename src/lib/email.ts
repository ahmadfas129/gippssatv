import nodemailer from 'nodemailer';

export function createMailer() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;

  const looksLikePlaceholder =
    !SMTP_HOST ||
    !SMTP_PORT ||
    !SMTP_USER ||
    !SMTP_PASS ||
    SMTP_HOST.includes('example.com') ||
    SMTP_USER.includes('example.com') ||
    SMTP_PASS === 'replace';

  if (looksLikePlaceholder) {
    return null;
  }

  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS,
    },
  });
}

export async function sendAuthEmail(to: string, subject: string, html: string) {
  const mailer = createMailer();
  if (!mailer) {
    return { skipped: true };
  }

  try {
    await mailer.sendMail({
      from: process.env.SMTP_FROM || 'GIPPSSATV <no-reply@gippssatv.com>',
      to,
      subject,
      html,
    });

    return { skipped: false };
  } catch (error) {
    console.warn('Auth email delivery skipped:', error);
    return { skipped: true };
  }
}