import Link from 'next/link';
import { siteConfig } from '@/lib/constants';

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-border bg-white">
      <div className="enterprise-shell grid gap-10 py-14 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="text-sm font-semibold tracking-[0.24em] text-brand-blue">{siteConfig.name}</div>
          <p className="max-w-md text-sm leading-6 text-slate-600">
            A premium enterprise platform for semiconductor, embedded systems, IoT, and industrial analytics workflows.
          </p>
          <p className="text-xs text-slate-500">{siteConfig.domain}</p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-brand-text">Platform</h3>
          <ul className="space-y-3 text-sm text-slate-600">
            <li><Link href="/dashboard">Dashboard</Link></li>
            <li><Link href="/admin">Admin</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-brand-text">Security</h3>
          <ul className="space-y-3 text-sm text-slate-600">
            <li>RBAC</li>
            <li>JWT Sessions</li>
            <li>CSRF Protection</li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold text-brand-text">Deployment</h3>
          <ul className="space-y-3 text-sm text-slate-600">
            <li>Vercel</li>
            <li>Docker</li>
            <li>Ubuntu VPS</li>
          </ul>
        </div>
      </div>
    </footer>
  );
}