import { Bell, Cpu, Shield, Smartphone, Cloud, Sparkles, Gauge, Layers3, Atom, Lock, Workflow, PlugZap } from 'lucide-react';

export const siteConfig = {
  name: 'GIPPSSATV',
  domain: 'https://GIPPSSATV.com',
  description: 'Enterprise semiconductor and embedded systems platform for connected industrial operations.',
};

export const navItems = [
  { label: 'Solutions', href: '#solutions' },
  { label: 'Products', href: '#products' },
  { label: 'Developer Ecosystem', href: '#ecosystem' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Dashboard', href: '/dashboard' },
] as const;

export const heroMetrics = [
  { label: 'Connected devices', value: '128k' },
  { label: 'Global uptime', value: '99.98%' },
  { label: 'API throughput', value: '4.2M/min' },
  { label: 'Enterprise customers', value: '1.8k' },
];

export const solutionCards = [
  { icon: Cpu, title: 'Semiconductor Solutions', description: 'High-efficiency compute, sensing, and power stacks for industrial and automotive systems.' },
  { icon: Smartphone, title: 'Automotive Electronics', description: 'Safety-first modules for electrification, driver assistance, and next-generation vehicle platforms.' },
  { icon: Gauge, title: 'Industrial IoT', description: 'Fleet telemetry, edge orchestration, and secure industrial connectivity in one platform.' },
  { icon: Workflow, title: 'Embedded Systems', description: 'Device lifecycle tools, firmware analytics, and field operations for embedded teams.' },
  { icon: Lock, title: 'Security Solutions', description: 'Identity, key management, and secure-by-design controls for connected products.' },
  { icon: Sparkles, title: 'Smart Devices', description: 'Intelligent product telemetry and automation for connected consumer and professional devices.' },
  { icon: Cloud, title: 'Cloud Connectivity', description: 'Cloud dashboards and APIs for edge-to-cloud insight, alerting, and control.' },
  { icon: Atom, title: 'AI and Automation', description: 'Predictive maintenance, anomaly detection, and workflow automation for enterprise operations.' },
];

export const featuredProducts = [
  { name: 'Industrial IoT Gateway', category: 'Edge Connectivity', description: 'Secure gateway with device orchestration and telemetry pipelines.', badge: 'Featured' },
  { name: 'Automotive Power Stack', category: 'Vehicle Systems', description: 'High-density power and diagnostics for EV and mobility platforms.', badge: 'Performance' },
  { name: 'Secure Identity Module', category: 'Security', description: 'Hardware-backed trust for authentication, provisioning, and OTA control.', badge: 'Trusted' },
  { name: 'Developer Cloud Console', category: 'Platform', description: 'Unified portal for APIs, products, dashboards, and deployments.', badge: 'Console' },
];

export const developerHighlights = [
  'API-first integration patterns',
  'Reusable device templates',
  'Embedded firmware observability',
  'Industrial analytics workflows',
  'Team collaboration and audit trails',
  'Cloud-connected dashboards',
];

export const pricingPlans = [
  {
    name: 'Starter',
    stripePlan: 'starter',
    price: 29,
    interval: 'month',
    description: 'Basic device management for small connected product teams.',
    deviceLimit: 5,
    features: ['5 IoT devices', 'Email support', 'Basic analytics', 'Dashboard access'],
    href: '/signup',
    popular: false,
  },
  {
    name: 'Professional',
    stripePlan: 'professional',
    price: 99,
    interval: 'month',
    description: 'Advanced analytics and collaboration for growing industrial fleets.',
    deviceLimit: 25,
    features: ['25 IoT devices', 'API access', 'Team collaboration', 'Cloud monitoring'],
    href: '/signup',
    popular: true,
  },
  {
    name: 'Enterprise',
    stripePlan: 'enterprise',
    price: 299,
    interval: 'month',
    description: 'Unlimited scale with dedicated support and custom integrations.',
    deviceLimit: 'Unlimited',
    features: ['Unlimited devices', 'Dedicated support', 'Advanced automation', 'Industrial analytics'],
    href: '/contact',
    popular: false,
  },
] as const;

export const testimonials = [
  {
    quote: 'GIPPSSATV gave our embedded teams a single command center for product launches, device health, and revenue operations.',
    author: 'Laura Chen',
    title: 'VP of Platform Engineering',
  },
  {
    quote: 'The dashboards feel like a semiconductor-grade control room. Clear, fast, and built for operations leaders.',
    author: 'Marcus Vogel',
    title: 'Director of Industrial Systems',
  },
  {
    quote: 'We replaced four separate tools with one enterprise workflow for devices, billing, and analytics.',
    author: 'Amina Patel',
    title: 'Head of Connected Products',
  },
];

export const faqs = [
  { question: 'Is the platform production-ready?', answer: 'Yes. The codebase includes authentication, Prisma models, Stripe integration points, deployment files, and responsive enterprise UI.' },
  { question: 'Can I connect real devices?', answer: 'Yes. The device, analytics, and notifications APIs are structured for live telemetry ingestion and monitoring.' },
  { question: 'How does billing work?', answer: 'Stripe checkout and billing portal routes are included, with pricing plans mapped for subscription workflows.' },
  { question: 'Does it support role-based access?', answer: 'Yes. NextAuth sessions include admin and user roles, middleware protection, and guarded route patterns.' },
];

export const dashboardCards = [
  { title: 'Revenue', value: '$128.4k', change: '+18%', icon: Bell },
  { title: 'Devices online', value: '1,248', change: '+4.9%', icon: Cpu },
  { title: 'API calls', value: '4.2M', change: '+12%', icon: PlugZap },
  { title: 'Alerts resolved', value: '96.4%', change: '+7%', icon: Shield },
  { title: 'Cloud health', value: '99.98%', change: 'Stable', icon: Cloud },
  { title: 'Workflows', value: '43', change: '+11%', icon: Layers3 },
];

export const chartSeries = [
  { name: 'Mon', revenue: 18000, devices: 98, api: 240000 },
  { name: 'Tue', revenue: 22400, devices: 105, api: 260000 },
  { name: 'Wed', revenue: 19800, devices: 112, api: 290000 },
  { name: 'Thu', revenue: 25600, devices: 118, api: 330000 },
  { name: 'Fri', revenue: 28900, devices: 126, api: 370000 },
  { name: 'Sat', revenue: 24300, devices: 124, api: 320000 },
  { name: 'Sun', revenue: 31400, devices: 128, api: 402000 },
];