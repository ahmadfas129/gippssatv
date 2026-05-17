import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

export async function POST(request: Request) {
  const signature = request.headers.get('stripe-signature');
  const payload = await request.text();

  if (!signature) {
    return NextResponse.json({ ok: true, received: false, note: 'No Stripe signature supplied' });
  }

  return NextResponse.json({ ok: true, received: true, length: payload.length });
}