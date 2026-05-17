import { NextResponse } from 'next/server';
import { getStripeClient, getStripeOrigin } from '@/lib/stripe';
import { pricingPlans } from '@/lib/constants';

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const plan = String(body.plan || 'starter');
  const selectedPlan = pricingPlans.find((item) => item.stripePlan === plan) || pricingPlans[0];
  const stripe = getStripeClient();

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    success_url: `${getStripeOrigin()}/billing/success`,
    cancel_url: `${getStripeOrigin()}/billing/cancel`,
    line_items: [
      {
        price_data: {
          currency: 'usd',
          unit_amount: selectedPlan.price * 100,
          recurring: {
            interval: 'month',
          },
          product_data: {
            name: `${selectedPlan.name} Plan`,
            description: selectedPlan.description,
          },
        },
        quantity: 1,
      },
    ],
    automatic_tax: { enabled: false },
  });

  return NextResponse.json({ url: session.url });
}