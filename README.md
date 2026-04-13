# MZ Vet — Veterinarska klinika Pesnica

Modern, multilingual (SI/EN/DE) website for Veterinarska klinika Pesnica pri Mariboru.

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** + **shadcn/ui** components
- **next-intl** for i18n (Slovenian, English, German)
- **Framer Motion** for animations
- **Lucide React** for icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — redirects to `/si` by default.

## Project Structure

```
src/
├── app/[locale]/          # All pages (locale-routed)
│   ├── page.tsx           # Homepage
│   ├── storitve/          # 9 service pages
│   ├── ekipa/             # Team page
│   ├── kontakt/           # Contact page
│   ├── cenik/             # Pricing page
│   ├── blog/              # Blog (placeholder)
│   └── dezurni-veterinar/ # Emergency vet page
├── components/
│   ├── ui/                # shadcn/ui primitives
│   ├── layout/            # Navbar, Footer, EmergencyBanner
│   ├── home/              # Homepage sections
│   └── shared/            # Reusable components
├── lib/                   # Utils, constants
├── styles/                # Global CSS
└── i18n.ts                # next-intl config
messages/                  # Translation JSON files (si, en, de)
```

## Locales

| Path | Language |
|------|----------|
| `/si` | Slovenščina (default) |
| `/en` | English |
| `/de` | Deutsch (with cross-border Austrian pricing) |

## Phase 2 (Planned)

- Supabase integration (booking, blog CMS, testimonials, admin)
- Online appointment booking
- Dynamic team management
- Newsletter with Supabase
