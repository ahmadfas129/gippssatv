import { CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { CheckoutButton } from '@/components/checkout-button';
import { pricingPlans } from '@/lib/constants';

export default function PricingPage() {
  return (
    <div>
      <SiteHeader />
      <main className="enterprise-shell py-16 lg:py-24">
        <div className="max-w-3xl space-y-4">
          <Badge variant="outline" className="px-4 py-2 text-brand-blue">Stripe subscriptions</Badge>
          <h1 className="text-4xl font-semibold tracking-tight text-brand-text sm:text-5xl">Enterprise pricing for connected semiconductor operations</h1>
          <p className="text-lg leading-8 text-slate-600">Choose a plan, then connect Stripe checkout and the billing portal through the included API routes.</p>
        </div>
        <div className="mt-12 grid gap-6 xl:grid-cols-3">
          {pricingPlans.map((plan) => (
            <Card key={plan.name} className={`relative overflow-hidden border-brand-border/80 ${plan.popular ? 'shadow-glow ring-1 ring-brand-cyan/20' : ''}`}>
              {plan.popular ? <div className="absolute right-4 top-4 rounded-full bg-brand-blue px-3 py-1 text-xs font-semibold text-white">Most popular</div> : null}
              <CardContent className="p-6">
                <h2 className="text-2xl font-semibold text-brand-text">{plan.name}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{plan.description}</p>
                <div className="mt-6 flex items-end gap-2">
                  <div className="text-4xl font-semibold text-brand-text">${plan.price}</div>
                  <div className="pb-1 text-sm text-slate-500">/{plan.interval}</div>
                </div>
                <div className="mt-6 space-y-3 text-sm text-slate-600">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-blue" /> {feature}</div>
                  ))}
                </div>
                  <CheckoutButton plan={plan.stripePlan} variant={plan.popular ? 'hero' : 'outline'} className="mt-8 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}