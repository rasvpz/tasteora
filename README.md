# TASTORA

TASTORA is a Next.js and TypeScript restaurant ordering and operations platform in active development.

## Current foundation

- Branded, responsive customer landing page and menu.
- Menu category filters and an interactive in-memory bag with quantity controls.
- PostgreSQL data model for products, customers, orders, payments, family packages, staff roles, discounts, testimonials, settings, and audit history.
- GitHub Actions CI for linting, type checking, Prisma schema validation, and a production build.

The menu is sample content. Cart contents are kept in browser memory only. Checkout, payment processing, POS, kitchen display, authentication, and family parcel persistence are not connected yet.

## Requirements

- Node.js 22.18 or newer
- npm
- PostgreSQL for database-backed features

## Local development

```powershell
Copy-Item .env.example .env
npm ci
npm run db:generate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

`npm run dev`, `npm run build`, and Prisma commands read `DATABASE_URL` from `.env`. The example value is for a local PostgreSQL database; change it to your own connection string before running migrations or connecting the application.

## Quality checks

```powershell
npm run lint
npm run typecheck
npm run db:validate
npm run build
```

## Database

The initial Prisma schema lives in `prisma/schema.prisma`. After configuring a PostgreSQL database, create and apply the first migration with:

```powershell
npx prisma migrate dev --name init
```

Do not use production credentials in local files or commit secrets. Set production environment variables through the hosting provider when a deployment target is selected.

## CI

`.github/workflows/ci.yml` runs for pull requests and pushes to `main`. It installs from the lockfile, validates the Prisma schema, runs ESLint and TypeScript checks, and builds the application. This repository currently has CI only; deployment is intentionally not configured until a hosting provider is chosen.
