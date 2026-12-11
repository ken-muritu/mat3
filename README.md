<div align="center">

# 🚌 Ma3

### *Panda. Lipa. Fika.*

A matatu app in development: find a route, book a seat and follow your matatu.

Web demo: **[mat-web.vercel.app](https://mat-web.vercel.app)**

</div>

---

## Where it stands

Ma3 is an early prototype. It has no users, no SACCO partners and no backend service for rides.

| Part | State |
|------|-------|
| **Web app** (`apps/web`) | A demo with sample data. Route browsing, a booking walk-through and a sample trip page. No seat is reserved, no payment is taken and no vehicle is tracked. |
| **Mobile app** (`apps/mobile`) | Unfinished Expo app. Sign-in screens need your own Supabase or Firebase project. Its screens still contain placeholder content that is not true of any real service. |
| **Shared package** (`packages/shared`) | Types, helpers, theme constants, currency and routing clients, and sample routes. |
| **Docs** (`docs/`) | Plans for the intended product. |

## The idea

Riders often cannot tell when the next matatu will come, what the trip will cost or whether there is a seat, and cash makes disputes easy. The goal is one place for the whole trip:

- **Riders:** find a route, hold a seat, pay, track the matatu, share the trip and give feedback.
- **Crews and SACCOs:** manage seats and trips and see what was collected.

None of the payment, live tracking, SOS or operator features work yet.

## Technology

React, Vite, Tailwind CSS and React Router (web); React Native with Expo (mobile); TypeScript shared package; pnpm workspaces.

## Getting started

Needs Node.js 18 or later and pnpm 9.

```bash
git clone https://github.com/ken-muritu/mat3.git
cd mat3
pnpm install
pnpm dev:web      # web app at http://localhost:5000
pnpm dev:mobile   # Expo dev server
```

`pnpm build` builds the web app into `apps/web/dist`.

### Environment variables

Put these in a git-ignored `.env` file in the app. The web demo runs without them; the sample-trip map needs the Mapbox token.

| Web (`apps/web`) | Mobile (`apps/mobile`) | Purpose |
|---|---|---|
| `VITE_MAPBOX_TOKEN` | `EXPO_PUBLIC_MAPBOX_TOKEN` | Mapbox public token (restrict it to your URLs or app) |
| `VITE_ORS_API_KEY` | `EXPO_PUBLIC_ORS_API_KEY` | OpenRouteService routing |
| `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` | `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Supabase sign-in |

The mobile app also reads Firebase settings (`EXPO_PUBLIC_FIREBASE_*`) and needs your own `google-services.json` and `GoogleService-Info.plist`, which are git-ignored.

## 🎨 Design System

### Brand Colors

| Color | Hex | CSS Variable | Usage |
|-------|-----|--------------|-------|
| **Primary** | `#006B3F` | `--color-primary` | Main brand (Kenya green) |
| **Primary Light** | `#008F54` | `--color-primary-light` | Hover states |
| **Primary Dark** | `#004D2D` | `--color-primary-dark` | Active states |
| **Accent** | `#FFB800` | `--color-accent` | CTAs, highlights (Golden) |
| **Accent Light** | `#FFCC33` | `--color-accent-light` | Hover states |
| **Accent Dark** | `#CC9300` | `--color-accent-dark` | Active states |
| **Secondary** | `#1E3A5F` | `--color-secondary` | Secondary elements |
| **Success** | `#22C55E` | `--color-success` | Success states |
| **Warning** | `#F59E0B` | `--color-warning` | Warning states |
| **Danger** | `#EF4444` | `--color-danger` | Error states |

### Typography

| Property | Value |
|----------|-------|
| **Font Family** | Inter (Google Fonts) |
| **Weights** | 300, 400, 500, 600, 700, 800 |
| **Base Size** | 16px |

### Theming

Both web and mobile support **light** and **dark** modes:

- Theme preference persisted to local storage
- System preference detection
- Smooth transitions between themes

---

## Roadmap

1. **Now:** web demo with sample data.
2. **Next:** checked route and fare data, accounts and real seat booking.
3. **Later:** mobile payments, live vehicle positions and tools for operators.

## License

Copyright © 2026 Kennedy Muritu. All rights reserved. The code is public to read, not to reuse. See [LICENSE](LICENSE).

Built by [Kennedy Muritu](https://www.muritu.top).
