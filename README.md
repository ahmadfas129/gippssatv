# GIPPSSATV

Enterprise semiconductor and embedded systems platform inspired by Infineon-style product architecture, built with Next.js 15, TypeScript, Tailwind CSS, Prisma, SQLite, NextAuth, Stripe, Framer Motion, Recharts, React Hook Form, Zod, and Lucide.

## Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- Prisma ORM with SQLite
- NextAuth credentials flow with JWT sessions
- Stripe subscriptions and billing portal
- Framer Motion and Recharts
- React Hook Form and Zod

## Quick Start

```bash
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

## Environment

Copy `.env.example` to `.env` and configure the values for your environment.

## Admin Login

- Email: `admin@gippssatv.com`
- Password: `@Abc123456`

## Build

```bash
npm run build
npm run start
```

## Database

```bash
npx prisma generate
npx prisma db push
npx prisma db seed
```

## Stripe

Set the Stripe keys in `.env`, then create checkout and billing portal flows through the API routes in `src/app/api/stripe`.

## Deployment

- Vercel: set the environment variables and deploy the app.
- Docker: use the provided `Dockerfile` and `docker-compose.yml`.
- Ubuntu VPS: use the PM2 ecosystem file and nginx config.

## Notes

- The landing page and dashboards are designed with a premium light enterprise style.
- The implementation uses mock enterprise data plus Prisma-backed APIs for production wiring.
- Add a transactional email provider before enabling real verification and password reset emails in production.
