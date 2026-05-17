import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="enterprise-shell flex min-h-[70vh] flex-col items-center justify-center gap-4 text-center">
      <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-cyan">404</p>
      <h1 className="text-4xl font-semibold text-brand-text">Page not found</h1>
      <p className="max-w-xl text-slate-600">The requested enterprise page could not be located.</p>
      <Button asChild variant="hero"><Link href="/">Back to home</Link></Button>
    </div>
  );
}