'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type StripePlan = 'starter' | 'professional' | 'enterprise';

export function CheckoutButton({
  plan,
  variant = 'hero',
  className,
}: {
  plan: StripePlan;
  variant?: 'default' | 'secondary' | 'outline' | 'ghost' | 'hero';
  className?: string;
}) {
  const [loading, setLoading] = useState(false);

  const startCheckout = async () => {
    setLoading(true);

    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ plan }),
      });

      const payload: { url?: string; error?: string } = await response.json().catch(() => ({}));

      if (!response.ok || !payload.url) {
        toast.error(payload.error || 'Unable to start Stripe checkout');
        return;
      }

      window.location.assign(payload.url);
    } catch {
      toast.error('Unable to start Stripe checkout');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button type="button" variant={variant} className={cn(className)} onClick={startCheckout} disabled={loading}>
      {loading ? 'Redirecting...' : 'Choose plan'}
    </Button>
  );
}