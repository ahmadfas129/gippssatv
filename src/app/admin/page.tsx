import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DashboardShell } from '@/components/dashboard-shell';

const adminItems = [
  ['User management', '248 active users'],
  ['Subscription management', '114 billed accounts'],
  ['Audit logs', '1,483 events today'],
  ['API analytics', '4.2M requests'],
  ['Cloud services', '12/12 healthy'],
  ['Notifications', '7 unresolved alerts'],
];

export default function AdminPage() {
  return (
    <DashboardShell
      title="Administration center"
      description="Manage users, pricing, billing, audit logs, integrations, and infrastructure from a light-theme enterprise operations view."
    >
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3" id="analytics">
        {adminItems.map(([title, value]) => (
          <Card key={title} className="border-brand-border/80">
            <CardContent className="p-6">
              <p className="text-sm text-slate-500">{title}</p>
              <div className="mt-3 text-2xl font-semibold text-brand-text">{value}</div>
              <Badge variant="outline" className="mt-4">Monitored</Badge>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="border-brand-border/80">
        <CardContent className="p-6">
          <h2 className="text-xl font-semibold text-brand-text">Operational controls</h2>
          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-brand-border bg-brand-bg p-4 text-sm text-slate-600">Stripe billing management and invoice history</div>
            <div className="rounded-xl border border-brand-border bg-brand-bg p-4 text-sm text-slate-600">Product catalog and documentation governance</div>
            <div className="rounded-xl border border-brand-border bg-brand-bg p-4 text-sm text-slate-600">Role-based access and session tracking</div>
            <div className="rounded-xl border border-brand-border bg-brand-bg p-4 text-sm text-slate-600">Cloud analytics and system status overview</div>
          </div>
        </CardContent>
      </Card>
    </DashboardShell>
  );
}