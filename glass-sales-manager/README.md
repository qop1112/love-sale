# Glass Sales Manager (Front‑End Only)

Monochrome glass/blur sales management UI with **mock data only**. Built with **Next.js App Router + TypeScript**, **Tailwind (shadcn-style primitives)**, **Zustand**, **TanStack Table**, **Recharts**, **React Hook Form + Zod**, **Framer Motion**, **Sonner** toasts.

> **No network calls at runtime.** All data is loaded from local JSON under `/data` and persisted in `localStorage` via Zustand.

## ✨ Highlights

- Monochrome **glassmorphism** theme (blur=16px, opacity=0.06) with hairline gradient borders and noise texture.
- **Pages**: Dashboard, Orders, Products, Customers, Reports, Settings.
- **Tables**: search / sort / paginate / (bulk actions on Orders).
- **Charts**: lazy‑loaded Recharts with theme-aware colors (SSR disabled).
- **Command Palette & Shortcuts**: `/` to search, `g` then `d/o/p/c/r` to navigate, `n` new, `esc` close.
- **Accessibility**: dark high-contrast palette, focus rings, skip link, ARIA attributes. Targets **WCAG AA**.
- **Vercel‑ready**: `next.config.mjs`, no server actions, static assets only.

## 🏁 Quick Start

```bash
pnpm install   # or npm i / yarn
pnpm dev       # http://localhost:3000
pnpm build && pnpm start
```

> Uses only local assets/fonts; no external fetches. Charts are CSR via `next/dynamic` with `ssr:false`.

## 📁 Structure

```
app/
  layout.tsx      # Root layout + providers
  page.tsx        # Dashboard
  orders/
  products/
  customers/
  reports/
  settings/
components/
  charts/         # Recharts wrappers (lazy)
  data-table.tsx
  drawer-panel.tsx
  form-modal.tsx
  glass-card.tsx
  kpi-stat.tsx
  shell.tsx
  sidebar.tsx
  topbar.tsx
  ui/command-palette.tsx
data/
  customers.json  # 120
  orders.json     # 300
  products.json   # 50
lib/
  cn.ts           # className helper
  format.ts       # currency/date helpers
  i18n.tsx        # simple i18n + RTL (en/ar)
  hotkeys.ts      # global shortcuts
store/
  data.ts         # zustand + persist (localStorage)
  ui.ts           # density/currency/sidebar
public/
  noise.png
```

## 🧭 Pages

- **Dashboard**: KPI tiles, 30d revenue line, top products stock bar, channel pie, recent orders.
- **Orders**: TanStack table, search/sort/paginate, selection + bulk delete, drawer detail view, "New Order" modal.
- **Products**: table with inline name edits, low stock badge, "New Product" modal.
- **Customers**: list + side detail/notes panel (editable, persisted).
- **Reports**: date range filter, revenue trend, **Export CSV** button.
- **Settings**: density, currency, locale (en/ar, RTL toggle), shortcuts help.

## ♿ Accessibility & Performance

- High-contrast monochrome palette; text contrast > 4.5:1 on core surfaces.
- Skip‑to‑content link; focus styles; semantic controls; reduced‑motion aware.
- Lighthouse targets: **≥ 90** for Performance, A11y, Best Practices, SEO. Tips:
  - Run `pnpm build && pnpm start` then audit in Chrome.
  - Avoid opening DevTools throttling for final scores.

## 🚀 Deploy to Vercel

- Push to GitHub, then import the repo in Vercel.
- Framework preset: **Next.js**. No environment variables needed.
- **No Edge / Serverless functions** used—pure static + CSR charts.

## 🔒 Runtime Constraints

- **No network calls**: all data is imported at build-time from `/data/*.json` and then persisted to `localStorage` by Zustand.
- No cookies or analytics libraries. No remote fonts (system stack).

## 🧪 Acceptance Checklist

- [x] No network calls during runtime
- [x] All pages are routable from sidebar
- [x] Tables: search/filter/sort/paginate/bulk (orders) with immediate UI updates
- [x] Charts lazy-load and match theme
- [x] Keyboard shortcuts work
- [x] Build is Vercel-ready

## 📝 License

MIT
