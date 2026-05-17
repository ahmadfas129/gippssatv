import Link from 'next/link';
import Image from 'next/image';
import { Menu, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { navItems } from '@/lib/constants';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-brand-border/70 bg-white/85 backdrop-blur">
      <div className="enterprise-shell flex h-20 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3">
          <Image src="/logo.svg" alt="GIPPSSATV logo" width={44} height={44} priority className="rounded-2xl shadow-glow" />
          <div>
            <div className="text-sm font-semibold tracking-[0.2em] text-brand-blue">GIPPSSATV</div>
            <div className="text-xs text-slate-500">Enterprise semiconductor platform</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            item.href.startsWith('#') ? (
              <a key={item.label} href={item.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-blue">
                {item.label}
              </a>
            ) : (
              <Link key={item.label} href={item.href} className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-blue">
                {item.label}
              </Link>
            )
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/login">
              <ShieldCheck className="h-4 w-4" />
              Sign in
            </Link>
          </Button>
          <Button variant="hero" size="sm" asChild>
            <Link href="/signup">
              Launch platform
            </Link>
          </Button>
          <Button variant="outline" size="icon" className="lg:hidden">
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}