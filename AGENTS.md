<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# # Development Guidelines

For TypeScript code style and best practices: @docs/typescript-guidelines.md

# Commands

- `npm run dev` — dev server at `http://localhost:3000`
- `npm run build` — production build
- `npm run lint` — ESLint (flat config, v9)

No test, typecheck, or format scripts exist.

# Architecture

- **App Router** with route groups: `(auth)` (login/signup) and `(front)` (main site).
- Each route group has its own `layout.tsx` with separate `<html>` declarations.
- **Prisma v7** with MariaDB adapter (`@prisma/adapter-mariadb`). Client generated to `generated/prisma/` (gitignored). Run `npx prisma generate` after schema changes.
- **better-auth 1.6.11** — API handler at `src/app/api/auth/[...all]/route.ts`, server client at `src/lib/auth.ts`, browser client at `src/lib/auth-client.ts`.
- **shadcn/ui** (Radix Luma style), **Tailwind CSS v4** (`@import "tailwindcss"`, `@theme inline`), icon library is **remixicon**.
- **Zustand** with `persist` middleware for cart state (`src/lib/cart-store.ts`).
- Path alias `@/*` → `./src/*`.

# Quirks

- **Next.js 16 + React 19.2.7** — check `node_modules/next/dist/docs/` before writing code; APIs may differ from docs you trained on.
- **Prisma v7** uses `prisma-client` provider (not `prisma-client-js`). Must use driver adapter (`PrismaMariaDb`) manually — see `src/lib/prisma.ts`.
- **Prisma config** is in `prisma.config.ts` (not `prisma/schema.prisma`'s `datasource` block). Uses `dotenv/config` for env loading.
- `next.config.ts` has `cacheComponents: true` — new Next.js 16 feature.
- **Tailwind v4** — no `tailwind.config.ts`; all config is in `globals.css` via `@theme inline`. `@tailwindcss/postcss` plugin replaces the old PostCSS plugin.
- **ESLint flat config** (`eslint.config.mjs`) using `eslint-config-next/core-web-vitals` + typescript preset.
- **MariaDB** runs via Docker on port **3307** (not 3306). See `docs/install_mariadb_with_docker.txt`.
- `.env` contains live secrets (committed to repo — treat as sensitive).
