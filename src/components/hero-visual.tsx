'use client';

import { motion } from 'framer-motion';
import { Cpu, ShieldCheck, Wifi, Activity } from 'lucide-react';

const cards = [
  { icon: Cpu, title: 'Chip telemetry', value: '42nm / 2.8V' },
  { icon: Wifi, title: 'Connectivity', value: '256 nodes online' },
  { icon: ShieldCheck, title: 'Security posture', value: '99.98% verified' },
  { icon: Activity, title: 'Performance', value: '4.2M events/min' },
];

export function HeroVisual() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative isolate overflow-hidden rounded-[2rem] border border-brand-border bg-white p-5 shadow-glow"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,163,224,0.14),transparent_45%)]" />
      <div className="relative grid gap-4 sm:grid-cols-2">
        {cards.map((card, index) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 * index + 0.2 }}
              className="rounded-2xl border border-brand-border bg-brand-bg/60 p-4"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-white text-brand-blue shadow-sm">
                  <Icon className="h-5 w-5" />
                </div>
                <div className="h-2 w-20 rounded-full bg-gradient-to-r from-brand-blue to-brand-cyan opacity-70" />
              </div>
              <p className="text-sm font-medium text-slate-600">{card.title}</p>
              <p className="mt-2 text-xl font-semibold text-brand-text">{card.value}</p>
            </motion.div>
          );
        })}
      </div>
      <div className="relative mt-4 rounded-3xl border border-brand-border bg-[linear-gradient(145deg,#0057B8_0%,#00A3E0_100%)] p-5 text-white">
        <p className="text-xs uppercase tracking-[0.3em] text-white/70">Live platform overview</p>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center text-sm">
          <div>
            <div className="text-2xl font-semibold">12.4ms</div>
            <div className="text-white/75">edge latency</div>
          </div>
          <div>
            <div className="text-2xl font-semibold">76%</div>
            <div className="text-white/75">automation coverage</div>
          </div>
          <div>
            <div className="text-2xl font-semibold">24/7</div>
            <div className="text-white/75">monitoring</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}