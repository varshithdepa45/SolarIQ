# HelioMind Frontend

Next.js 15 (App Router) · TypeScript · Tailwind · shadcn/ui · Clerk · Framer Motion · TanStack Query.

## Layout

```
src/
├── app/
│   ├── (marketing)/        ← public landing
│   ├── (auth)/             ← Clerk sign-in / sign-up
│   ├── (dashboard)/        ← protected app shell
│   ├── api/                ← Next route handlers (BFF if needed)
│   ├── layout.tsx
│   └── page.tsx            ← marketing home
├── components/
│   ├── ui/                 ← shadcn primitives (generated)
│   ├── layout/             ← shells, navs, footers
│   ├── dashboard/          ← KPI cards, charts
│   ├── analysis/           ← rooftop upload + viewer
│   ├── bills/              ← bill upload + parsed view
│   ├── chat/               ← assistant UI
│   ├── marketing/          ← landing-page sections
│   └── shared/             ← Providers, ThemeToggle, etc.
├── lib/
│   ├── api/                ← axios client + endpoint table
│   ├── hooks/              ← reusable React hooks
│   ├── utils/              ← cn(), formatters
│   └── constants/
├── stores/                 ← Zustand slices
├── types/                  ← shared TS types (mirrors backend schemas)
└── middleware.ts           ← Clerk route protection
```

## Local dev

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

→ http://localhost:3000

## Adding shadcn components

```bash
pnpm dlx shadcn@latest add button card input dialog
```

Components are written into `src/components/ui/`.
