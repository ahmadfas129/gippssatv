import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { deviceSchema } from '@/lib/validation';

export async function GET() {
  const devices = await prisma.device.findMany({ orderBy: { createdAt: 'desc' }, include: { metrics: true, analytics: true } });
  return NextResponse.json({ devices });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const parsed = deviceSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid device payload' }, { status: 400 });
  }

  const device = await prisma.device.create({
    data: {
      userId: session.user.id,
      ...parsed.data,
      status: 'ONLINE',
      signal: 100,
    },
  });

  return NextResponse.json({ device }, { status: 201 });
}