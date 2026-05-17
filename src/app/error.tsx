'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="enterprise-shell flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-3xl font-semibold text-brand-text">Something went wrong</h2>
      <p className="max-w-xl text-slate-600">An unexpected error occurred while loading the enterprise platform.</p>
      <Button variant="hero" onClick={reset}>Try again</Button>
    </div>
  );
}