import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/db';
import { productSchema } from '@/lib/validation';

export async function GET() {
  const products = await prisma.productCatalog.findMany({ orderBy: { createdAt: 'desc' } });
  return NextResponse.json({ products });
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (session?.user.role !== 'ADMIN') {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const parsed = productSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid product payload' }, { status: 400 });
  }

  const product = await prisma.productCatalog.create({
    data: {
      ...parsed.data,
      tags: JSON.stringify([parsed.data.category.toLowerCase(), 'enterprise', 'semiconductor']),
      summary: parsed.data.summary,
      description: parsed.data.description,
    },
  });

  return NextResponse.json({ product }, { status: 201 });
}