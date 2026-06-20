# NovaDesk

> Ultra-modern SaaS productivity dashboard built with Next.js, TypeScript, and Tailwind CSS.

NovaDesk brings projects, tasks, KPIs, and team activity into a single polished surface — so your team can plan the week, ship the work, and see the impact without tab juggling.

---

## ✨ Features

- **Landing page** with hero, features, stats, how-it-works, testimonials, and pricing CTA
- **Dashboard** with KPI cards (sparklines), weekly throughput chart, task status panel, active project rollups, and a live activity feed
- **Projects** page with search, status filter, progress bars, and member counts
- **Tasks** page with status tabs, priority filter, full-text search, and avatars
- **Settings** page with profile, notifications, security, and appearance sections
- **Pricing** page with three plans, a feature comparison table, and FAQ
- **Contact** page with a validated form wired to a real API route
- **API routes**:
  - `GET /api/health` — service status & timestamp
  - `POST /api/contact` — zod-validated contact form
  - `GET /api/tasks` — sample task data
- **Dark-first premium UI** with gradients, glass cards, and a violet/fuchsia + emerald palette
- **Fully responsive** — mobile, tablet, desktop, and large screens
- **Accessible** — semantic HTML, ARIA labels, keyboard-friendly controls, focus states

---

## 🧱 Tech stack

| Layer        | Choice                                    |
|--------------|-------------------------------------------|
| Framework    | Next.js 16 (App Router)                   |
| Language     | TypeScript 5                              |
| Styling      | Tailwind CSS 4 + shadcn/ui                |
| Icons        | lucide-react                              |
| Validation   | zod                                       |
| Fonts        | Geist Sans / Geist Mono                   |
| Runtime      | Node.js                                   |

---

## 🚀 Getting started

### Prerequisites

- Node.js 18.18+ (or Bun)
- npm / pnpm / bun

### Install

```bash
npm install
# or
pnpm install
# or
bun install
```

### Run the dev server

```bash
npm run dev
# or
bun run dev
```

Open <http://localhost:3000> in your browser.

### Build for production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## 📁 Project structure

```text
src/
├── app/
│   ├── layout.tsx              # Root layout (theme provider, fonts, metadata)
│   ├── page.tsx                # Landing page
│   ├── globals.css             # Premium dark theme + utility classes
│   ├── dashboard/page.tsx      # KPIs, throughput, projects, activity
│   ├── projects/page.tsx       # Filterable project grid
│   ├── tasks/page.tsx          # Filterable task list
│   ├── settings/page.tsx       # Profile / notifications / security
│   ├── pricing/page.tsx        # Plans, comparison, FAQ
│   ├── contact/page.tsx        # Validated contact form
│   └── api/
│       ├── health/route.ts     # GET /api/health
│       ├── contact/route.ts    # POST /api/contact
│       └── tasks/route.ts      # GET /api/tasks
├── components/
│   ├── layout/                 # Site header, footer, dashboard shell, theme
│   ├── sections/               # Landing page sections (hero, features, …)
│   ├── dashboard/              # Dashboard, projects, tasks, settings views
│   └── ui/                     # shadcn/ui + custom (sparkline, badges)
├── lib/
│   ├── data.ts                 # Realistic sample data
│   ├── validation.ts           # zod schemas
│   ├── utils.ts                # cn() helper
│   └── db.ts                   # Prisma client (optional)
└── types/
    └── index.ts                # Shared domain types
```

---

## 🔌 API reference

### `GET /api/health`

Returns service status.

```json
{
  "status": "ok",
  "app": "NovaDesk",
  "timestamp": "2026-06-20T03:53:00.000Z",
  "uptime": 42,
  "version": "1.0.0"
}
```

### `POST /api/contact`

Submit a contact form.

**Request body**

```json
{
  "name": "Ava Chen",
  "email": "ava@company.com",
  "message": "We'd like to roll NovaDesk out to a 50-person team."
}
```

**Validation**

- `name` — 2 to 80 chars, required
- `email` — valid email, required
- `message` — 10 to 2000 chars, required

**Success response — `201 Created`**

```json
{
  "success": true,
  "receipt": "ND-LXY9A1B",
  "message": "Thanks Ava, we received your message (62 chars). We'll reply to ava@company.com within one business day.",
  "receivedAt": "2026-06-20T03:53:00.000Z"
}
```

**Validation error — `422 Unprocessable Entity`**

```json
{
  "error": "Validation failed",
  "errors": {
    "email": "Please enter a valid email address"
  }
}
```

> The endpoint does **not** send real email unless email credentials are configured. It validates, generates a receipt, and returns a safe JSON response.

### `GET /api/tasks`

Returns sample task data for the dashboard / tasks page.

```json
{
  "total": 10,
  "tasks": [
    {
      "id": "t-101",
      "title": "Wire up dark/light theme toggle across dashboard",
      "status": "in_progress",
      "priority": "high",
      "assignee": { "name": "Ava Chen", "initials": "AC" },
      "project": "NovaDesk Web App",
      "dueDate": "2026-06-22",
      "tags": ["frontend", "ui"]
    }
  ]
}
```

---

## 🔐 Environment variables

Copy `.env.example` to `.env.local` and fill in any values you need:

```bash
cp .env.example .env.local
```

NovaDesk runs out-of-the-box without any environment variables. Optional variables
are documented in `.env.example` and cover database, email, and SSO integrations.

---

## ☁️ Deployment

NovaDesk is ready for Vercel, Netlify, or any Node-compatible host.

### Vercel

1. Push this repository to GitHub
2. Import the repo in Vercel
3. (Optional) Set environment variables
4. Deploy

### Self-hosted

```bash
npm run build
npm start
```

Make sure to set `NEXT_PUBLIC_APP_URL` to your production URL.

---

## 📝 Notes

- The dashboard, projects, tasks, settings, pricing, and contact pages all work with realistic sample data so the UI is fully interactive without a database.
- The contact form hits a real API route — server-side validated with zod.
- Theme defaults to dark for the "premium SaaS" feel; toggle to light from the top-right sun/moon button.
- No real secrets are committed. The `.env.example` file documents every variable the app reads.

---

## 🗺️ Roadmap

- Real database persistence via Prisma (SQLite for dev, PostgreSQL for prod)
- Authentication via NextAuth.js (email + GitHub + Google)
- Real-time activity feed via WebSocket
- AI-assisted task triage
- i18n via `next-intl`

---

## 📄 License

MIT — do what you want, just don't blame us.
