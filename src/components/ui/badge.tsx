import * as React from 'react';
import { cn } from '@/lib/utils';

const badgeVariants = {
  default: 'border-transparent bg-brand-light text-brand-blue',
  secondary: 'border-transparent bg-slate-100 text-slate-700',
  outline: 'border border-brand-border bg-white text-brand-text',
  success: 'border-transparent bg-emerald-50 text-emerald-700',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: keyof typeof badgeVariants;
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return <div className={cn('inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium', badgeVariants[variant], className)} {...props} />;
}

export { Badge };