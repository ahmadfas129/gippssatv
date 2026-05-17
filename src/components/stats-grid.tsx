import { Card, CardContent } from '@/components/ui/card';
import { dashboardCards } from '@/lib/constants';

export function StatsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {dashboardCards.map((item) => {
        const Icon = item.icon;
        return (
          <Card key={item.title} className="border-brand-border/80 bg-white">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-slate-500">{item.title}</p>
                  <div className="mt-2 text-3xl font-semibold text-brand-text">{item.value}</div>
                </div>
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-light text-brand-blue">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 text-sm font-medium text-emerald-600">{item.change}</p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}