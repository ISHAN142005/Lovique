# LOVIQUE — A little world, made with love.

**LOVIQUE** is a luxury personalized digital gifting platform where creators handcraft interactive digital keepsakes—complete with bespoke virtual flower bouquets, wax-sealed letters, polaroid memories, wrapped gift boxes, timelines, music & voice notes, and 15+ interactive surprises—delivered through a private, unguessable shareable link.

---

## Brand Identity & Design System

| Token | Value | Role |
|---|---|---|
| Blush Rose | `#F5C6D8` | Primary romantic rose accent |
| Baby Pink | `#FCE8EF` | Soft satin tint & badges |
| Rosewood | `#A34F72` | Editorial highlights & seals |
| Deep Berry | `#63364B` | Primary CTAs & brand wordmark |
| Warm Ivory | `#FFF9F4` | Primary atelier paper canvas |
| Champagne | `#E9D6C2` | Pearl dividers & delicate borders |
| Soft Lavender | `#E9DDF8` | Dreamy secondary accents |
| Elegant Ink | `#49343E` | High-contrast readable body ink |

- **Typography**: `Cormorant Garamond` (brand identity), `Playfair Display` (editorial headings), `DM Sans` (interface & body), `Allura` (handwritten letters & accents).
- **Logo Assets**: Primary wordmark (`public/brand/lovique-wordmark.svg`), intertwined LQ monogram (`public/brand/lovique-monogram.svg`), minimal ribbon emblem (`public/brand/lovique-ribbon.svg`), and favicon (`src/app/icon.svg`).

---

## Tech Stack & Architecture

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript (strict)
- **Styling**: Tailwind CSS v4 with custom LOVIQUE design tokens
- **Motion**: Framer Motion with `prefers-reduced-motion` support
- **Icons**: Lucide React + original custom SVG botanical & stationery illustrations
- **Testing**: Vitest

### Directory Structure

```text
src/
├── app/                   # Next.js App Router pages, layouts, and API routes
├── components/
│   ├── brand/             # Reusable LOVIQUE wordmark, monogram & ribbon components
│   ├── decorations/       # Original SVG floral bouquets, wax seals, satin bows, petals
│   ├── landing/           # Modular public homepage sections
│   ├── layout/            # Boutique public header & footer
│   └── ui/                # Reusable accessible buttons, badges, editorial cards
├── config/                # Configurable brand identity & metadata
├── lib/                   # Theme registry, utilities, persistence & audio engines
└── types/                 # Centralized TypeScript Gift Data Model
```

---

## Completed Phases

- [x] **Phase 1 — Foundation, Brand System & Public Landing Page**:
  - Next.js + TypeScript + Tailwind CSS v4 + Framer Motion + Vitest setup
  - Official LOVIQUE brand identity, SVG logo trio, favicon, typography & color tokens
  - Centralized Gift Data Model (`src/types/gift.ts`) & 7+1 Theme Registry (`src/lib/themes.ts`)
  - Full editorial landing page (Hero with animated bespoke bouquet illustration, How It Works, Interactive Experience Showcase, Bouquet Gallery, Polaroid Memory Examples, Why Digital Gifts Matter, clearly marked Demo Testimonials, Accordion FAQ & Footer)
- [x] **Phase 2 — Multi-Step Gift Creation Studio**:
  - Interactive 6-step builder (`/create` and `/create/[id]`) with clickable step indicator, Back/Next navigation, and automatic browser draft autosave
  - Occasion selector (10 occasions + custom), Relationship selector (8 relationships), Recipient & Sender details with opening centerpiece chooser
  - Experience Theme selector (7 curated presets + Custom Atelier color editor + decorations & transition mood)
  - Reveal Sequence reordering, Final Review checklist, privacy & lock controls, and Desktop/Mobile Live Preview modal
- [x] **Phase 3 — Bouquet Studio, Photo Gallery & Love Letter Studio**:
  - Original SVG Virtual Bouquet Studio (`BouquetCanvas` + `BouquetStudioEditor`) with 14 illustrated flower varieties, bouquet sizes, 6 wrapping papers, 6 satin ribbons, 5 foliage styles, 5 backdrop moods, bouquet card & bloom reveal replay
  - Personal Photo Gallery (`PhotoGalleryView` + `PhotoGalleryEditor`) with drag-and-drop private upload, file type & size validation, reorder/replace/delete, Polaroid / Collage / Film-Strip / Memory-Wall layouts, 4 frame styles & accessible fullscreen lightbox
  - Wax-Sealed Love Letter Studio (`InteractiveEnvelopeLetter` + `LetterStudioEditor`) with 5 stationery papers, 5 envelopes, 5 wax seal emblems & shades, 4 fonts, optional starter prompts, animated wax-seal opening & live microphone voice-note recording
- [x] **Phase 4 — Gift Boxes, Memory Timeline, Music/Voice & Interactive Surprises**:
  - Interactive Wrapped Gift Boxes (`GiftBoxesExperience` + `GiftBoxesEditor`) with satin ribbon untying, celebratory petal burst, optional attached photos & re-wrapping
  - Chronological Memory Timeline (`MemoryTimelineView` + `MemoryTimelineEditor`) with category badges, dates, pearl nodes & optional memory photos
  - User-controlled Music & Voice Engine (`GentleAmbientPlayer` Web Audio API + `GiftAudioPlayer` + `AudioStudioEditor`) with 4 built-in melodies, custom audio upload, volume/mute & voice recording (never unexpected autoplay)
  - All 15 independently configurable Interactive Surprise modules (Compliment Jar, Open When Letters, Daily Surprise, Countdown, Heart Secret, HTML5 Canvas Scratch-to-Reveal, Fortune Cookie, Memory Quiz, Reasons List, Wish Wall, Starry Sky, Blooming Garden, Butterfly Meadow, Velvet Photo Reveal, Scavenger Hunt) + 4 Additional Creative Delights (Folding Greeting Card, Artisanal Chocolate Box, Digital Teddy Bear, Blow-Out Candles Cake)
- [x] **Phase 5 — Recipient Experience & Choreography**:
  - Dedicated distraction-free `RecipientExperience` storybook completely isolated from creator editing controls
  - Multi-scene opening sequence (soft petal transition -> personalized welcome -> interactive wax envelope / gift box / blooming bouquet centerpiece -> choreographed chapter sequence -> closing keepsake signature & Replay button)
  - Full `prefers-reduced-motion` support + instant Skip Intro option
  - Curated live recipient demo at `/demo` & real live Recipient Preview inside the Gift Creation Studio
  - Polished Not-Found, Expired-Gift, Password Lock, and Recipient-Name Lock screens (`GiftErrorStates`)
- [x] **Phase 6 — Backend Persistence, Private Media & Shareable URLs**:
  - Separated `GiftRepository` abstraction (`src/lib/storage/giftRepository.ts`) supporting zero-config Local Server persistence (`.lovique-data/`) and turnkey Supabase cloud storage (`supabase/schema.sql`)
  - Signed HttpOnly creator session cookies (`lovique_creator`) and per-gift unlock cookies (`lovique_unlock_<slug>`) via HMAC-SHA256 + `scrypt` password hashing (`src/lib/server/security.ts`)
  - Protected REST APIs: `GET/POST /api/gifts`, `GET/PATCH/DELETE /api/gifts/[id]`, `POST /api/gifts/[id]/duplicate`, `POST /api/gifts/slug/[slug]/unlock`, `POST /api/media`, `GET/DELETE /api/media/[id]`
  - Private-by-default uploaded media streaming (verifies creator ownership or published + non-expired + unlocked status)
  - Public shareable recipient route (`/g/[slug]`) with privacy-aware dynamic OpenGraph metadata (`robots: noindex` by default, zero creator controls exposed)
- [x] **Phase 7 — Creator Dashboard, Privacy & Publishing**:
  - Card-based Creator Dashboard (`/dashboard`) with summary metrics, All / Published / Drafts filter tabs, search, theme preview ribbons, and privacy lock badges
  - Full gift lifecycle controls: Create, Edit, Duplicate, Publish/Unpublish toggle, Copy Shareable Link, WhatsApp Share, Live Open, and Delete with confirmation (including private media cleanup)
  - Custom LOVIQUE 404 page (`src/app/not-found.tsx`) and `.env.example` setup template
- [x] **Phase 8 — Responsive Refinement, Accessibility, Testing & Performance**:
  - Resolved React hook/lint warnings and SSR hydration determinism (`formatDisplayDate` UTC parsing & post-mount reduced-motion detection)
  - Refined Bouquet Studio label wrapping and tablet header breakpoints (`lg:flex`)
  - Added repository & private media persistence integration tests (`15/15` Vitest tests passing across 5 suites)
  - End-to-end visual & functional verification across Desktop (`1440x900`) and Mobile (`390x844`) on `/`, `/create`, `/demo`, published `/g/[slug]`, and `/dashboard` with zero console errors, zero hydration warnings, zero broken images, and zero horizontal overflow

---

## Backend & Cloud Storage Configuration

Out of the box, LOVIQUE persists saved drafts, published shareable gifts, and private media uploads on the server under `.lovique-data/` (git-ignored, outside `public/`).

To enable global multi-device cloud storage with **Supabase**:
1. Copy `.env.example` to `.env.local`.
2. Create a Supabase project and run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor.
3. Fill in `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `LOVIQUE_SESSION_SECRET` in `.env.local` (never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser).
4. Restart `npm run dev` — LOVIQUE automatically switches to Supabase cloud persistence.

---

## Deploy to Vercel (Public Production)

LOVIQUE is production-ready for one-click deployment on **Vercel** with **Supabase** for permanent shareable gift links and private photo/voice storage.

### 1. Create a Free Supabase Project (2 minutes)
1. Sign in to [Supabase](https://supabase.com/) and create a new project.
2. Open **SQL Editor** and run the contents of [`supabase/schema.sql`](./supabase/schema.sql) — this creates the `lovique_gifts` table, `lovique_media` table, strict RLS policies, and the private `lovique-private-media` storage bucket.
3. Go to **Project Settings → API** and copy:
   - **Project URL** (`NEXT_PUBLIC_SUPABASE_URL`)
   - **anon public key** (`NEXT_PUBLIC_SUPABASE_ANON_KEY`)
   - **service_role secret key** (`SUPABASE_SERVICE_ROLE_KEY`)

### 2. Import & Deploy on Vercel
1. Go to [vercel.com/new](https://vercel.com/new) and import `ISHAN142005/Lovique`.
2. Add these **Environment Variables** in Vercel Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` *(Server-side only — never prefix with `NEXT_PUBLIC_`)*
   - `LOVIQUE_SESSION_SECRET` *(Any random 32+ character string for signing creator/unlock cookies)*
   - `SUPABASE_MEDIA_BUCKET` = `lovique-private-media`
3. Click **Deploy**! Vercel automatically configures `VERCEL_PROJECT_PRODUCTION_URL` for shareable links and OpenGraph social cards (`/opengraph-image`).

> **Note on deploying without Supabase**: If deployed to Vercel before adding Supabase environment variables, LOVIQUE gracefully uses temporary `/tmp` storage so previews never crash, and displays a storage notice in the studio & dashboard until Supabase is connected.

---

## Local Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Verification Scripts

```bash
npm run typecheck
npm run test
npm run build
```
