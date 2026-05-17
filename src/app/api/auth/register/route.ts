import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import { prisma } from '@/lib/db';
import { authSchema } from '@/lib/validation';
import { rateLimit } from '@/lib/rate-limit';
import { sendAuthEmail } from '@/lib/email';

export async function POST(request: Request) {
  const ip = request.headers.get('x-forwarded-for') || 'unknown';
  const limit = rateLimit(`register:${ip}`, 5, 60_000);

  if (!limit.allowed) {
    return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
  }

  const body = await request.json();
  const parsed = authSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid registration data' }, { status: 400 });
  }

  const { name, email, password } = parsed.data;
  const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });

  if (existing) {
    return NextResponse.json({ error: 'Account already exists' }, { status: 409 });
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await prisma.user.create({
    data: {
      name: name || email.split('@')[0],
      email: email.toLowerCase(),
      password: hashedPassword,
      role: 'USER',
    },
  });

  const verificationToken = crypto.randomUUID();
  await prisma.verificationToken.create({
    data: {
      identifier: user.email,
      token: verificationToken,
      expires: new Date(Date.now() + 1000 * 60 * 60 * 24),
      userId: user.id,
    },
  });

  await prisma.auditLog.create({
    data: {
      userId: user.id,
      action: 'CREATE',
      entity: 'User',
      entityId: user.id,
      metadata: JSON.stringify({ source: 'register' }),
    },
  });

  await sendAuthEmail(
    user.email,
    'Verify your GIPPSSATV account',
    `<p>Please verify your account by opening:</p><p><a href="${process.env.APP_URL || 'http://localhost:3000'}/api/auth/verify-email?token=${verificationToken}">Verify email</a></p>`
  );

  return NextResponse.json({ ok: true, userId: user.id });
}