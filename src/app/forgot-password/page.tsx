import { ForgotPasswordForm } from '@/components/auth/forgot-password-form';
import { SiteHeader } from '@/components/site-header';

export default function ForgotPasswordPage() {
  return (
    <div>
      <SiteHeader />
      <main className="enterprise-shell flex min-h-[calc(100vh-5rem)] items-center justify-center py-16">
        <div className="grid w-full gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-cyan">Account recovery</p>
            <h1 className="text-4xl font-semibold tracking-tight text-brand-text sm:text-5xl">Reset access securely</h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600">Use the recovery flow to trigger a password reset email and keep enterprise access controlled.</p>
          </div>
          <div className="flex justify-center">
            <ForgotPasswordForm />
          </div>
        </div>
      </main>
    </div>
  );
}