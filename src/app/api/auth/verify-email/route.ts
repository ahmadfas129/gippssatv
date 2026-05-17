import { NextResponse } from 'next/server';
import { prisma } from '@/lib/db';

export async function GET(request: Request) {
  const url = new URL(request.url);
  const token = url.searchParams.get('token');

  if (!token) {
    return NextResponse.json({ error: 'Missing token' }, { status: 400 });
  }

  const verification = await prisma.verificationToken.findUnique({ where: { token } });
  if (!verification || verification.expires < new Date()) {
    return NextResponse.json({ error: 'Invalid or expired token' }, { status: 400 });
  }

  await prisma.user.update({
    where: { email: verification.identifier.replace('reset:', '') },
    data: { emailVerified: new Date() },
  });

  await prisma.verificationToken.deleteMany({ where: { token } });

  return NextResponse.redirect(new URL('/login?verified=1', request.url));
}