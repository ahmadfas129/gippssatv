import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DashboardShell } from '@/components/dashboard-shell';
import { RevenueChart, DeviceChart } from '@/components/dashboard-charts';
import { StatsGrid } from '@/components/stats-grid';

export default function DashboardPage() {
  return (
    <DashboardShell
      title="Operations overview"
      description="Monitor semiconductor product performance, device fleets, cloud services, billing status, and API health from one enterprise dashboard."
    >
      <StatsGrid />
      <div className="grid gap-6 xl:grid-cols-2" id="analytics">
        <Card className="border-brand-border/80">
          <CardContent className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Revenue analytics</p>
                <h2 className="text-xl font-semibold text-brand-text">Subscription growth</h2>
              </div>
              <Badge variant="success">+18% this month</Badge>
            </div>
            <RevenueChart />
          </CardContent>
        </Card>
        <Card className="border-brand-border/80">
          <CardContent className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Device monitoring</p>
                <h2 className="text-xl font-semibold text-brand-text">Fleet connectivity</h2>
              </div>
              <Badge variant="outline">Live</Badge>
            </div>
            <DeviceChart />
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
        <Card className="border-brand-border/80" id="devices">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-brand-text">Device inventory</h2>
            <div className="mt-4 space-y-4 text-sm text-slate-600">
              <div className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4"><span>AURIX Control Node 01</span><span className="font-medium text-emerald-600">Online</span></div>
              <div className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4"><span>IoT Gateway Alpha</span><span className="font-medium text-amber-600">Warning</span></div>
              <div className="flex items-center justify-between rounded-xl border border-brand-border bg-brand-bg p-4"><span>Power Module Delta</span><span className="font-medium text-emerald-600">Online</span></div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-brand-border/80" id="billing">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold text-brand-text">Billing snapshot</h2>
            <div className="mt-4 space-y-3 text-sm text-slate-600">
              <div className="flex items-center justify-between"><span>Current plan</span><span className="font-medium text-brand-text">Professional</span></div>
              <div className="flex items-center justify-between"><span>Stripe status</span><span className="font-medium text-emerald-600">Active</span></div>
              <div className="flex items-center justify-between"><span>Next invoice</span><span className="font-medium text-brand-text">Jun 17, 2026</span></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}