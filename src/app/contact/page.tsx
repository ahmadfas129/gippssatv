import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';

export default function ContactPage() {
  return (
    <div>
      <SiteHeader />
      <main className="enterprise-shell py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-cyan">Enterprise contact</p>
            <h1 className="text-4xl font-semibold tracking-tight text-brand-text sm:text-5xl">Talk to our platform team</h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600">For enterprise rollout, custom integrations, and deployment support, send a detailed inquiry.</p>
          </div>
          <Card className="border-brand-border/80">
            <CardContent className="space-y-5 p-6">
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="you@company.com" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" placeholder="Tell us about your deployment, device fleet, and objectives." />
              </div>
              <Button variant="hero" className="w-full">Send inquiry</Button>
            </CardContent>
          </Card>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}