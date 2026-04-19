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
- **Auth**: express-session + bcryptjs (session cookies), connect-pg-simple
- **Email**: nodemailer (graceful fallback if not configured)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run typecheck:libs` — rebuild TypeScript project references (lib packages only)
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

## Important: Orval Codegen Config

The zod config in `lib/api-spec/orval.config.ts` MUST use `mode: "single"`:
- `target: "generated/api.ts"` — single output file
- `mode: "single"` — avoids duplicate type exports that break typecheck
- `lib/api-zod/src/index.ts` should only contain: `export * from "./generated/api";`

## Important: TypeScript Project References

After editing schema files in `lib/db/src/schema/`, run `pnpm run typecheck:libs` to regenerate `lib/db/dist/*.d.ts` declarations. The API server's TypeScript compiler reads from the compiled dist folder, not source.

## Shaimaa El Moghery | شيماء المغري

A premium women's fashion atelier — Egyptian, feminine, bilingual Arabic/English.

### Brand
- Name: شيماء المغري | Shaimaa El Moghery
- Currency: EGP (جنيه مصري)
- Palette: ivory #FAF8F5, black #1A1A1A, gold #C9A96E, blush #F0D6CF
- Fonts: Playfair Display (English), Cairo (Arabic)

### Pages
- `/` — Home with hero section and category cards (protected, needs auth)
- `/category/:slug` — Products by category (protected)
- `/product/:id` — Product detail with add-to-cart, size/color selection (protected)
- `/cart` — Shopping cart with quantity controls and remove (protected)
- `/checkout` — Checkout form with 27 Egyptian governorates dropdown (protected)
- `/location` — Contact page with embedded map (protected)
- Auth page — Full-screen bilingual login/signup, shown when not authenticated

### DB Schema (lib/db/src/schema/)
- `users` — id, name, email, password_hash, created_at
- `categories` — id, name_en, name_ar, image_url, slug
- `products` — id, name_en, name_ar, description, price, image_url, images[], sizes[], colors[], category_id
- `cart_items` — id, user_id, product_id, quantity, selected_size, selected_color, created_at
- `orders` — id, user_id, full_name, phone, email, governorate, address, total, status, created_at
- `order_items` — id, order_id, product_id, product_name, price, quantity, selected_size, selected_color
- `session` — sid, sess, expire (managed by connect-pg-simple, created manually)

### API Routes (artifacts/api-server/src/routes/)
- POST /api/auth/register — register new user
- POST /api/auth/login — login, sets session cookie
- POST /api/auth/logout — destroy session
- GET /api/auth/me — returns current user from session (401 if not logged in)
- GET /api/categories
- GET /api/products?categoryId=N
- GET /api/products/:id
- GET /api/cart — get user's cart with product details
- POST /api/cart/items — add item to cart (merges if same productId)
- PATCH /api/cart/items/:itemId — update cart item quantity
- DELETE /api/cart/items/:itemId — remove cart item
- DELETE /api/cart — clear entire cart
- POST /api/orders — create order from cart, clears cart, sends email receipt
- GET /api/orders — list user's orders

### API Client
- `lib/api-client-react/src/custom-fetch.ts` has `credentials: "include"` for session cookies
- Vite proxies `/api` → `http://localhost:8080` in development

### Email Configuration (optional)
- Set `EMAIL_USER` + `EMAIL_PASS` environment variables
- Optional: `EMAIL_HOST` (default: smtp.gmail.com), `EMAIL_PORT` (default: 587)
- Gracefully skipped with warning if not configured

### Images
Located in `artifacts/atelier/public/images/`
- category-caftans.png, category-abayas.png, category-bags.png, category-dresses.png, category-accessories.png
- Various product images

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
