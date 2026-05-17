import bcrypt from 'bcryptjs';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  const password = await bcrypt.hash('@Abc123456', 12);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@gippssatv.com' },
    update: {
      password,
      role: 'ADMIN',
      name: 'GIPPSSATV Admin',
      emailVerified: new Date(),
    },
    create: {
      email: 'admin@gippssatv.com',
      password,
      role: 'ADMIN',
      name: 'GIPPSSATV Admin',
      emailVerified: new Date(),
    },
  });

  const plans = [
    {
      name: 'Starter',
      slug: 'starter',
      description: 'Device monitoring for early-stage connected product teams.',
      monthlyPrice: 29,
      yearlyPrice: 290,
      deviceLimit: 5,
      features: JSON.stringify(['5 IoT devices', 'Email support', 'Basic analytics', 'Dashboard access']),
      isPopular: false,
      isEnterprise: false,
      stripePriceId: 'price_starter',
    },
    {
      name: 'Professional',
      slug: 'professional',
      description: 'Advanced analytics and collaboration for growing industrial fleets.',
      monthlyPrice: 99,
      yearlyPrice: 990,
      deviceLimit: 25,
      features: JSON.stringify(['25 IoT devices', 'API access', 'Team collaboration', 'Cloud monitoring']),
      isPopular: true,
      isEnterprise: false,
      stripePriceId: 'price_professional',
    },
    {
      name: 'Enterprise',
      slug: 'enterprise',
      description: 'Unlimited scale with custom integrations and dedicated support.',
      monthlyPrice: 299,
      yearlyPrice: 2990,
      deviceLimit: 999999,
      features: JSON.stringify(['Unlimited devices', 'Dedicated support', 'Advanced automation', 'Industrial analytics']),
      isPopular: false,
      isEnterprise: true,
      stripePriceId: 'price_enterprise',
    },
  ];

  for (const plan of plans) {
    await prisma.pricingPlan.upsert({
      where: { slug: plan.slug },
      update: plan,
      create: plan,
    });
  }

  const starterPlan = await prisma.pricingPlan.findUnique({ where: { slug: 'starter' } });
  const professionalPlan = await prisma.pricingPlan.findUnique({ where: { slug: 'professional' } });

  if (starterPlan && professionalPlan) {
    const subscription = await prisma.subscription.upsert({
      where: { stripeSubscriptionId: 'sub_seed_001' },
      update: {},
      create: {
        userId: admin.id,
        pricingPlanId: professionalPlan.id,
        stripeCustomerId: 'cus_seed_001',
        stripeSubscriptionId: 'sub_seed_001',
        status: 'ACTIVE',
        interval: 'MONTHLY',
        currentPeriodEnd: new Date(Date.now() + 1000 * 60 * 60 * 24 * 30),
      },
    });

    const devices = [
      {
        userId: admin.id,
        name: 'AURIX Control Node 01',
        serialNumber: 'GIPP-CTRL-0001',
        model: 'AURIX TC4x',
        firmware: 'v6.2.1',
        location: 'Munich Lab',
        status: 'ONLINE',
        signal: 98,
      },
      {
        userId: admin.id,
        name: 'IoT Gateway Alpha',
        serialNumber: 'GIPP-GTW-0042',
        model: 'OPTIGA Connect',
        firmware: 'v3.9.4',
        location: 'Austin Field Site',
        status: 'WARNING',
        signal: 82,
      },
      {
        userId: admin.id,
        name: 'Power Module Delta',
        serialNumber: 'GIPP-PWR-0091',
        model: 'CoolSiC Module',
        firmware: 'v2.8.7',
        location: 'Singapore Plant',
        status: 'ONLINE',
        signal: 94,
      },
    ];

    for (const device of devices) {
      const created = await prisma.device.upsert({
        where: { serialNumber: device.serialNumber },
        update: device,
        create: device,
      });

      await prisma.deviceMetric.createMany({
        data: [
          {
            deviceId: created.id,
            temperature: 42.4,
            voltage: 12.1,
            current: 1.8,
            throughput: 88.2,
            latency: 12.3,
          },
          {
            deviceId: created.id,
            temperature: 44.1,
            voltage: 12.0,
            current: 2.0,
            throughput: 91.7,
            latency: 10.2,
          },
        ],
      });
    }

    await prisma.productCatalog.createMany({
      data: [
        {
          name: 'Industrial IoT Gateway',
          slug: 'industrial-iot-gateway',
          category: 'Industrial IoT',
          summary: 'Secure field gateway for cloud-connected embedded deployments.',
          description: 'Edge connectivity with secure boot, telemetry pipelines, and device orchestration.',
          datasheetUrl: '#',
          imageUrl: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80',
          tags: JSON.stringify(['edge', 'security', 'telemetry']),
          isFeatured: true,
        },
        {
          name: 'Automotive Power Stack',
          slug: 'automotive-power-stack',
          category: 'Automotive Electronics',
          summary: 'High-efficiency control stack for electric mobility systems.',
          description: 'Optimized power conversion, diagnostics, and fail-safe operations for EV architectures.',
          datasheetUrl: '#',
          imageUrl: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80',
          tags: JSON.stringify(['automotive', 'power', 'safety']),
          isFeatured: true,
        },
      ],
    });

    await prisma.notification.createMany({
      data: [
        {
          userId: admin.id,
          title: 'Subscription active',
          body: `Enterprise workspace is active for subscription ${subscription.id}.`,
          type: 'SUCCESS',
          metadata: JSON.stringify({ subscriptionId: subscription.id }),
        },
        {
          userId: admin.id,
          title: 'Device latency alert',
          body: 'IoT Gateway Alpha latency exceeded the recommended threshold.',
          type: 'WARNING',
          metadata: JSON.stringify({ deviceSerialNumber: 'GIPP-GTW-0042' }),
        },
      ],
    });
  }

  console.log('Seed complete for', admin.email);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });