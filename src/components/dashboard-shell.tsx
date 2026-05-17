import Link from 'next/link';
import Image from 'next/image';
import { BarChart3, Boxes, CreditCard, Home, Menu, Settings, ShieldCheck, Smartphone, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { label: 'Overview', href: '/dashboard', icon: Home },
  { label: 'Devices', href: '#devices', icon: Smartphone },
  { label: 'Analytics', href: '#analytics', icon: BarChart3 },
  { label: 'Products', href: '#products', icon: Boxes },
  { label: 'Billing', href: '#billing', icon: CreditCard },
  { label: 'Teams', href: '#teams', icon: Users },
  { label: 'Security', href: '#security', icon: ShieldCheck },
  { label: 'Settings', href: '#settings', icon: Settings },
];

export function DashboardShell({ children, title, description }: { children: React.ReactNode; title: string; description: string }) {
  return (
    <div className="min-h-screen bg-brand-bg">
      <div className="border-b border-brand-border bg-white/85 backdrop-blur">
        <div className="enterprise-shell flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image src="/logo.svg" alt="GIPPSSATV logo" width={40} height={40} className="rounded-xl" />
            <div>
              <div className="text-sm font-semibold tracking-[0.2em] text-brand-blue">GIPPSSATV</div>
              <div className="text-xs text-slate-500">Enterprise control plane</div>
            </div>
          </Link>
          <div className="hidden items-center gap-3 lg:flex">
            <Button variant="outline" size="sm">Notifications</Button>
            <Button variant="hero" size="sm">Sync devices</Button>
          </div>
          <Button variant="outline" size="icon" className="lg:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="enterprise-shell grid gap-6 py-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="glass-card h-fit p-4">
          <div className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Navigation</div>
          <nav className="space-y-1">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              return (
                <a key={item.label} href={item.href} className={cn('flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-brand-bg hover:text-brand-blue')}>
                  <Icon className="h-4 w-4" />
                  {item.label}
                </a>
              );
            })}
          </nav>
        </aside>
        <main className="space-y-6">
          <div className="glass-card p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-brand-cyan">Enterprise dashboard</p>
            <h1 className="mt-2 text-3xl font-semibold text-brand-text">{title}</h1>
            <p className="mt-3 max-w-3xl text-slate-600">{description}</p>
          </div>
          {children}
        </main>
      </div>
    </div>
  );
}