import Link from 'next/link';
import { ArrowRight, CheckCircle2, Fingerprint, Globe2, ShieldCheck, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { HeroVisual } from '@/components/hero-visual';
import { SectionHeading } from '@/components/section-heading';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { CheckoutButton } from '@/components/checkout-button';
import { developerHighlights, featuredProducts, faqs, heroMetrics, pricingPlans, solutionCards, testimonials } from '@/lib/constants';

export default function HomePage() {
  return (
    <div>
      <SiteHeader />
      <main>
        <section className="enterprise-shell grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:py-24">
          <div className="space-y-8">
            <Badge variant="outline" className="w-fit px-4 py-2 text-brand-blue">Semiconductor-grade enterprise platform</Badge>
            <div className="space-y-5">
              <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-brand-text sm:text-6xl lg:text-7xl">
                Build and operate connected semiconductor systems with one enterprise control plane.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-600">
                GIPPSSATV combines product discovery, embedded device operations, cloud analytics, billing, and developer workflows in a clean light-theme platform inspired by modern semiconductor enterprises.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="hero" size="lg" asChild>
                <Link href="/signup">Start free trial <ArrowRight className="h-4 w-4" /></Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/pricing">View pricing</Link>
              </Button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {heroMetrics.map((metric) => (
                <Card key={metric.label} className="border-brand-border/80 bg-white/90">
                  <CardContent className="p-5">
                    <div className="text-3xl font-semibold text-brand-text">{metric.value}</div>
                    <div className="mt-2 text-sm text-slate-500">{metric.label}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
          <HeroVisual />
        </section>

        <section id="solutions" className="bg-white py-20">
          <div className="enterprise-shell space-y-10">
            <SectionHeading
              eyebrow="Solutions"
              title="A complete portfolio for automotive, industrial IoT, and embedded systems"
              description="The platform mirrors the structured information architecture of an enterprise semiconductor website, with product-led navigation and operational depth."
            />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {solutionCards.map((item) => {
                const Icon = item.icon;
                return (
                  <Card key={item.title} className="group border-brand-border/80 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow">
                    <CardContent className="p-6">
                      <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-brand-light text-brand-blue group-hover:bg-brand-blue group-hover:text-white">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-lg font-semibold text-brand-text">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section id="products" className="enterprise-shell py-20">
          <SectionHeading
            eyebrow="Product categories"
            title="Semiconductor product structures, developer tooling, and cloud-connected device operations"
            description="Discover reusable components for product portfolios, embedded analytics, device management, and enterprise dashboards."
          />
          <div className="mt-10 grid gap-5 lg:grid-cols-2">
            {featuredProducts.map((product) => (
              <Card key={product.name} className="border-brand-border/80">
                <CardContent className="grid gap-4 p-6 sm:grid-cols-[1.15fr_0.85fr] sm:items-center">
                  <div>
                    <Badge variant="secondary" className="mb-3">{product.badge}</Badge>
                    <h3 className="text-2xl font-semibold text-brand-text">{product.name}</h3>
                    <p className="mt-2 text-sm uppercase tracking-[0.28em] text-brand-cyan">{product.category}</p>
                    <p className="mt-4 max-w-xl text-sm leading-6 text-slate-600">{product.description}</p>
                  </div>
                  <div className="rounded-2xl border border-brand-border bg-gradient-to-br from-brand-light to-white p-5">
                    <div className="space-y-3 text-sm text-slate-600">
                      <div className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-brand-blue" /> Secure boot and signing</div>
                      <div className="flex items-center gap-2"><Globe2 className="h-4 w-4 text-brand-blue" /> Cloud telemetry pipelines</div>
                      <div className="flex items-center gap-2"><Zap className="h-4 w-4 text-brand-blue" /> Real-time alerts</div>
                      <div className="flex items-center gap-2"><Fingerprint className="h-4 w-4 text-brand-blue" /> Identity and trust</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section id="ecosystem" className="bg-brand-bg py-20">
          <div className="enterprise-shell grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <SectionHeading
              eyebrow="Developer ecosystem"
              title="APIs, samples, analytics, and collaboration workflows for embedded teams"
              description="Inspired by enterprise developer portals, the platform makes device lifecycle, integrations, and documentation easy to discover."
            />
            <Card className="border-brand-border/80 bg-white">
              <CardContent className="grid gap-4 p-6 sm:grid-cols-2">
                {developerHighlights.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-xl border border-brand-border bg-brand-bg/60 p-4 text-sm text-slate-700">
                    <CheckCircle2 className="h-5 w-5 text-brand-cyan" />
                    {item}
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="enterprise-shell py-20">
          <SectionHeading
            eyebrow="Pricing"
            title="Subscription plans that scale from pilot programs to enterprise operations"
            description="Stripe-ready billing flows are built into the platform with conversion-focused pricing cards and checkout entry points."
          />
          <div className="mt-10 grid gap-5 xl:grid-cols-3">
            {pricingPlans.map((plan) => (
              <Card key={plan.name} className={`relative overflow-hidden border-brand-border/80 ${plan.popular ? 'shadow-glow ring-1 ring-brand-cyan/20' : ''}`}>
                {plan.popular ? <div className="absolute right-4 top-4 rounded-full bg-brand-blue px-3 py-1 text-xs font-semibold text-white">Most popular</div> : null}
                <CardContent className="p-6">
                  <h3 className="text-2xl font-semibold text-brand-text">{plan.name}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{plan.description}</p>
                  <div className="mt-6 flex items-end gap-2">
                    <div className="text-4xl font-semibold text-brand-text">${plan.price}</div>
                    <div className="pb-1 text-sm text-slate-500">/{plan.interval}</div>
                  </div>
                  <div className="mt-6 space-y-3 text-sm text-slate-600">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-brand-blue" /> {feature}</div>
                    ))}
                  </div>
                  <CheckoutButton plan={plan.stripePlan} variant={plan.popular ? 'hero' : 'outline'} className="mt-8 w-full" />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="enterprise-shell space-y-10">
            <SectionHeading eyebrow="Testimonials" title="Enterprise teams use GIPPSSATV to unify operations" description="The interface is calm, information-dense, and built for long-lived industrial workflows." />
            <div className="grid gap-5 lg:grid-cols-3">
              {testimonials.map((item) => (
                <Card key={item.author} className="border-brand-border/80">
                  <CardContent className="p-6">
                    <p className="text-base leading-7 text-slate-700">“{item.quote}”</p>
                    <div className="mt-6 text-sm font-semibold text-brand-text">{item.author}</div>
                    <div className="text-sm text-slate-500">{item.title}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="enterprise-shell py-20">
          <SectionHeading eyebrow="FAQ" title="Frequently asked questions" description="Answers about authentication, devices, billing, and enterprise deployment." />
          <div className="mt-10 grid gap-4 lg:grid-cols-2">
            {faqs.map((faq) => (
              <Card key={faq.question} className="border-brand-border/80">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-brand-text">{faq.question}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}