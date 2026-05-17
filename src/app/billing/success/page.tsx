import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function BillingSuccessPage() {
  return (
    <div className="enterprise-shell flex min-h-screen items-center justify-center py-16">
      <Card className="max-w-lg border-brand-border/80">
        <CardContent className="p-8 text-center">
          <h1 className="text-3xl font-semibold text-brand-text">Billing success</h1>
          <p className="mt-4 text-slate-600">Your subscription has been activated and your workspace is ready.</p>
          <Button asChild variant="hero" className="mt-8"><Link href="/dashboard">Open dashboard</Link></Button>
        </CardContent>
      </Card>
    </div>
  );
}