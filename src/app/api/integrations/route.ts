import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';

export async function GET() {
  const integrations = await prisma.integration.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json({ integrations });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await request.json();
  const integration = await prisma.integration.create({
    data: {
      name: body.name || 'New integration',
      provider: body.provider || 'custom',
      category: body.category || 'api',
      status: 'ACTIVE',
      config: JSON.stringify(body.config || {}),
    },
  });

  return NextResponse.json({ integration }, { status: 201 });
}