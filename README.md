# Dashboard

A modern analytics dashboard built with Next.js, React, Tailwind CSS, GSAP, and Framer Motion.

## Tech Stack

- **Next.js 14** — App Router, Server Components
- **React 18** — UI library
- **Tailwind CSS** — Styling
- **Framer Motion** — Component animations
- **GSAP** — Scroll-triggered and timeline animations

## Getting Started

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## Deployment

### Vercel (recommended)

1. Push to GitHub
2. Import project at [vercel.com](https://vercel.com)
3. Deploy — zero config needed

### Node.js host (Railway, Render, etc.)

```bash
npm run build
npm run start
```

Set `NODE_VERSION` to **18** or higher in your environment.

## Project Structure

```
src/
├── app/
│   ├── (dashboard)/     # Route group
│   │   ├── layout.tsx   # Dashboard layout (sidebar + header)
│   │   ├── page.tsx     # Overview
│   │   ├── analytics/
│   │   ├── reports/
│   │   └── settings/
│   ├── globals.css
│   └── layout.tsx
└── components/
    ├── layout/          # Sidebar, Header
    ├── dashboard/       # StatCard, ChartSection
    └── ui/              # AnimatedSection, GSAPScrollReveal
```
