# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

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
- **Frontend**: React + Vite + Tailwind CSS + Framer Motion
- **Routing**: Wouter
- **State management**: TanStack Query

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Atelier Website (Dar Noor / دار النور)

A premium women's fashion atelier website — feminine, luxurious, Arabic-friendly.

### Pages
- `/` — Home with hero section and category cards (Caftans, Abayas, Bags, Dresses, Accessories)
- `/category/:slug` — Products by category
- `/product/:id` — Product detail with image gallery, sizes, colors
- `/order` — Order form (no cart, direct submission)
- `/location` — Contact page with embedded map

### DB Schema (lib/db/src/schema/)
- `categories` — id, name_en, name_ar, image_url, slug
- `products` — id, name_en, name_ar, description, price, image_url, images[], sizes[], colors[], category_id
- `orders` — id, product_id, product_name, customer_name, phone, address, quantity, notes, selected_size, selected_color, status, created_at

### API Routes (artifacts/api-server/src/routes/)
- GET /api/categories
- GET /api/products?categoryId=N
- GET /api/products/:id
- POST /api/orders

### Frontend (artifacts/atelier/)
- Color palette: ivory #FAF8F5, black #1A1A1A, gold #C9A96E, blush #F0D6CF
- Fonts: Playfair Display (English headings), Cairo (Arabic)
- Images in artifacts/atelier/public/images/

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
