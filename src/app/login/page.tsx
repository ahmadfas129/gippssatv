import Link from 'next/link';
import { LoginForm } from '@/components/auth/login-form';
import { SiteHeader } from '@/components/site-header';

export default function LoginPage() {
  return (
    <div>
      <SiteHeader />
      <main className="enterprise-shell flex min-h-[calc(100vh-5rem)] items-center justify-center py-16">
        <div className="grid w-full gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-cyan">Secure access</p>
            <h1 className="text-4xl font-semibold tracking-tight text-brand-text sm:text-5xl">Sign in to your enterprise control plane</h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600">Access dashboards, device operations, billing, and integrations with role-based security.</p>
            <div className="rounded-2xl border border-brand-border bg-brand-bg p-5 text-sm text-slate-600">
              Default admin: <Link href="#" className="font-semibold text-brand-blue">admin@gippssatv.com</Link> / @Abc123456
            </div>
          </div>
          <div className="flex justify-center">
            <LoginForm />
          </div>
        </div>
      </main>
    </div>
  );
}