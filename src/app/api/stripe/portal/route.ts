import { NextResponse } from 'next/server';
import { getStripeClient, getStripeOrigin } from '@/lib/stripe';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const customerId = body.customerId || body.stripeCustomerId;

  if (!customerId) {
    return NextResponse.json({ error: 'Customer id required' }, { status: 400 });
  }

  const stripe = getStripeClient();

  const session = await stripe.billingPortal.sessions.create({
    customer: customerId,
    return_url: `${getStripeOrigin()}/dashboard`,
  });

  return NextResponse.json({ url: session.url });
}