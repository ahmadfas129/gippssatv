import { cn } from '@/lib/utils';

export function SectionHeading({ eyebrow, title, description, className }: { eyebrow: string; title: string; description: string; className?: string }) {
  return (
    <div className={cn('max-w-3xl space-y-4', className)}>
      <p className="text-sm font-semibold uppercase tracking-[0.32em] text-brand-cyan">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-brand-text sm:text-4xl">{title}</h2>
      <p className="text-base leading-7 text-slate-600">{description}</p>
    </div>
  );
}