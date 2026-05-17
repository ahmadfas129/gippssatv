import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { prisma } from '@/lib/db';
import { forgotPasswordSchema } from '@/lib/validation';
import { rateLimit } from '@/lib/rate-limit';
import { sendAuthEmail } from '@/lib/email';

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  const limit = rateLimit(`forgot:${ip}`, 5, 60_000);

  if (!limit.allowed) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  const body = await request.json();
  const parsed = forgotPasswordSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid email' }, { status: 400 });
  }

  const user = await prisma.user.findUnique({ where: { email: parsed.data.email.toLowerCase() } });
  if (!user) {
    return NextResponse.json({ ok: true });
  }

  const token = crypto.randomUUID();
  await prisma.verificationToken.create({
    data: {
      identifier: `reset:${user.email}`,
      token,
      expires: new Date(Date.now() + 1000 * 60 * 30),
      userId: user.id,
    },
  });

  await sendAuthEmail(
    user.email,
    'Reset your GIPPSSATV password',
    `<p>Use this temporary reset link:</p><p><a href="${process.env.APP_URL || 'http://localhost:3000'}/login?reset=${token}">Reset password</a></p>`
  );

  return NextResponse.json({ ok: true });
}