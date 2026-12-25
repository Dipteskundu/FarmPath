# FarmPath Frontend (AgriNova Client)

**Live site:** https://farmpath-bd.vercel.app

Next.js 15 frontend for the AgriNova Smart Agriculture & Farm-to-Market Platform. Farmers list produce and manage fields/harvests; buyers place orders and track deliveries; suppliers list inputs and equipment; admins oversee users, weather alerts, and disputes.

---

## What it solves 

**FarmPath** is a full-stack agriculture marketplace that digitizes the farm-to-market supply chain. It reduces middlemen, lets farmers reach buyers directly, and gives buyers verified produce listings with order tracking and escrow-protected payments.

**Who uses it:** Farmers, buyers, input suppliers, platform administrators  
**Key features:** Role-based dashboards (farmer/buyer/supplier/admin), produce marketplace with listings, buyer orders & payments (Stripe), harvest & field management, supplier inventory, weather alerts, dispute handling, auth (Firebase), responsive UI with dark mode.

---

## Live site

🔗 **https://farmpath-bd.vercel.app**

Deployed on Vercel. The frontend calls the Node.js/Express backend (Farmpath-Server) and its Python AI microservice.

---

## Tech stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router), React 19 |
| Styling | Tailwind CSS 4 |
| Language | TypeScript |
| State / data | TanStack Query (React Query) |
| Auth | Firebase |
| Payments | Stripe |
| Icons | lucide-react, react-icons |
| Animations | framer-motion |
| Deployment | Vercel |
| Lint | ESLint (next lint) |

---

## Repo structure

```
FarmPath/                        ← this file (frontend doc)
├── vercel.json                  ← Vercel config + security headers
├── next.config.ts               ← Next.js config
├── tsconfig.json                ← TypeScript config
├── package.json                 → scripts: dev, build, start, lint
├── eslint.config.mjs
├── postcss.config.mjs
├── .env.example                 ← environment variable template
├── public/                      → static assets (logos, SVGs, product images)
└── src/
    ├── app/                     → Next.js App Router pages
    ├── components/              → shared UI components
    ├── features/                → feature modules
    │   ├── admin/               → weather alerts, admin dashboard
    │   ├── buyer/               → payments, disputes
    │   ├── supplier/            → listings, inventory, dashboard
    │   └── support/             → support dashboard
    ├── services/                → auth.service, user.service
    └── types/                   → TypeScript type definitions
```

---

## Prerequisites

- Node.js 18+ and npm (or yarn)
- Firebase project (auth config)
- Stripe account (payments)
- Backend running (see `../Farmpath-Server/README.md`)

---

## Installation

```bash
cd FarmPath
npm install
cp .env.example .env.local   # then fill in your values
npm run dev                  # http://localhost:3000
npm run build                # production build
npm run start                # production server
npm run lint                 # ESLint
```

---

## Environment variables

Create `FarmPath/.env.local` from `.env.example`. Values below are placeholders — never commit real keys.

```env
NEXT_PUBLIC_API_URL=https://your-backend.vercel.app
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

---

## Deployment — Vercel

```bash
vercel login
vercel link          # create/link the project
vercel --prod
```

`vercel.json` sets security headers (`X-Content-Type-Options`, `X-Frame-Options`, `X-XSS-Protection`, `Referrer-Policy`). Connect the Firebase and Stripe environment variables in the Vercel project dashboard.

---

## User roles & dashboards

| Role | Dashboard | Can |
|------|-----------|-----|
| Farmer | — | List produce, manage fields & harvests |
| Buyer | — | Browse marketplace, place orders, track deliveries, raise disputes |
| Supplier | SupplierDashboard | Manage input/product listings & inventory |
| Admin | WeatherAlertBroadcast | Broadcast weather alerts, oversee users & disputes |

---

## Learn more

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TanStack Query](https://tanstack.com/query/latest)
- [Firebase](https://firebase.google.com/)
- [Stripe](https://stripe.com/)

---

## Related

- Backend: `../Farmpath-Server` — Node.js/Express API + Python AI service (see `Farmpath-Server/README.md`)
- Live site: https://farmpath-bd.vercel.app
