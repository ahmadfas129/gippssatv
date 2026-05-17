import { SignupForm } from '@/components/auth/signup-form';
import { SiteHeader } from '@/components/site-header';

export default function SignupPage() {
  return (
    <div>
      <SiteHeader />
      <main className="enterprise-shell flex min-h-[calc(100vh-5rem)] items-center justify-center py-16">
        <div className="grid w-full gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-cyan">Create account</p>
            <h1 className="text-4xl font-semibold tracking-tight text-brand-text sm:text-5xl">Launch your embedded operations workspace</h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600">Sign up for device management, analytics, cloud monitoring, and enterprise billing workflows.</p>
          </div>
          <div className="flex justify-center">
            <SignupForm />
          </div>
        </div>
      </main>
    </div>
  );
}