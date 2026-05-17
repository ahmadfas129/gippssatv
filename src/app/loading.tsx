import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <div className="enterprise-shell py-10">
      <div className="grid gap-6 lg:grid-cols-2">
        <Skeleton className="h-[320px]" />
        <Skeleton className="h-[320px]" />
      </div>
    </div>
  );
}