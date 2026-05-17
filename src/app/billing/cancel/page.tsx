import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function BillingCancelPage() {
  return (
    <div className="enterprise-shell flex min-h-screen items-center justify-center py-16">
      <Card className="max-w-lg border-brand-border/80">
        <CardContent className="p-8 text-center">
          <h1 className="text-3xl font-semibold text-brand-text">Checkout canceled</h1>
          <p className="mt-4 text-slate-600">No changes were made to your subscription.</p>
          <Button asChild variant="outline" className="mt-8"><Link href="/pricing">Back to pricing</Link></Button>
        </CardContent>
      </Card>
    </div>
  );
}