# Workspace

## Overview

pnpm workspace monorepo using TypeScript. SXM Nautic Center — a 360° nautical services platform for Saint-Martin island.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)
- **Frontend**: React + Vite + Tailwind CSS + shadcn/ui
- **i18n**: Custom React context (EN/FR/ES/NL)
- **Forms**: react-hook-form + zod
- **Animations**: framer-motion

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server (port 8080)
│   └── sxm-nautic/         # React + Vite frontend (previewPath: /)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/
│   └── src/seed.ts         # Database seed script
```

## Features

### SXM Nautic Center Platform

4 service categories:
1. **Boat Rentals & Charters** (Rental, Charter) — yachts, catamarans, jet skis
2. **Repair & Maintenance** (Repair, Maintenance) — engines, electrical, hull
3. **Chandlery & Fitting** (Chandlery) — deck hardware, safety, navigation
4. **Spare Parts Sales** (Parts) — motors, electronics, filters

Pages:
- `/` — Homepage with hero, category navigation, featured providers
- `/directory` — Provider directory with filters (location, service type, search)
- `/providers/:id` — Provider detail page with listings
- `/register` — 4-step provider registration form

i18n: EN (default), FR, ES, NL — language switcher in navbar

### API Endpoints (all under `/api`)

- `GET /api/healthz`
- `GET /api/categories`
- `GET /api/providers?categoryId=&location=&serviceType=`
- `POST /api/providers`
- `GET /api/providers/:id`
- `GET /api/listings?providerId=&serviceType=&categoryId=`
- `POST /api/listings`

### Database Schema

- `categories` — Service categories with multilingual names + icon
- `providers` — Businesses with location, services, multilingual descriptions
- `listings` — Boat units and spare parts with pricing and specs

## Running the Seed

```bash
pnpm --filter @workspace/scripts run seed
```

## TypeScript & Composite Projects

Every package extends `tsconfig.base.json` which sets `composite: true`. The root `tsconfig.json` lists all lib packages as project references.

- **Always typecheck from the root** — run `pnpm run typecheck`
- **`emitDeclarationOnly`** — we only emit `.d.ts` files during typecheck

## Key Scripts

- `pnpm run typecheck` — full typecheck
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API client
- `pnpm --filter @workspace/db run push` — push DB schema changes
- `pnpm --filter @workspace/scripts run seed` — seed sample data
