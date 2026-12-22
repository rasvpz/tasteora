# TASTORA

TASTORA is a Next.js and TypeScript restaurant ordering and operations platform in active development.

## Current foundation

- Branded, responsive customer landing page and menu.
- Menu category filters and an interactive in-memory bag with quantity controls.
- Consent-based WhatsApp sharing opens a customer-reviewed message with the bag contents, subtotal, and Google Maps location link.
- PostgreSQL data model for products, customers, orders, payments, family packages, staff roles, discounts, testimonials, settings, and audit history.
- GitHub Actions CI and deployment to GitHub Pages.

The menu is sample content. Cart contents are kept in browser memory only. Checkout, payment processing, POS, kitchen display, authentication, and family parcel persistence are not connected yet. GitHub Pages only hosts the static website; the Prisma schema is not connected to a running database or backend.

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

## Database and backend status

The initial Prisma schema lives in `prisma/schema.prisma`. The current app does not read or write database data, so it does not need a database to build or deploy. To enable persisted products, orders, and payments, add and deploy a backend with PostgreSQL first. Then create and apply the initial migration with:

```powershell
npx prisma migrate dev --name init
```

Do not use production credentials in local files or commit secrets. A PostgreSQL URL is used in CI only to validate the Prisma schema; GitHub Pages does not receive database credentials.

## CI

`.github/workflows/ci.yml` runs for pull requests and pushes to `main`. It installs from the lockfile, validates and generates the Prisma client, runs ESLint and TypeScript checks, and builds the static site. Successful pushes to `main` deploy the `out` directory to GitHub Pages. Pull requests run validation and build but do not deploy.

For the first deployment, set the repository's Pages source to **GitHub Actions** in **Settings → Pages → Build and deployment → Source**.

The production build uses the `/tasteora` base path for the project URL: https://rasvpz.github.io/tasteora/.
