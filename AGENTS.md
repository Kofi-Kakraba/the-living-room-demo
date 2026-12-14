# The Living Room — adaptation working notes

## Goal
Adapt the **STILLFORM** template (`living-room-website`) into a custom-apparel platform for
**The Living Room**, a printing business in **Ghana**. Clients design what they want to print in a
browser design studio; the owner fulfils the print job. Keep the template's premium look; port the
existing design studio and business features from `the-living-room-platform`.

## Source repos
- **Template (base):** `Kofi-Kakraba/living-room-website` — internally "stillform-store".
  Vite 8 + React 19 + React Router 8 + Tailwind 4 + Supabase. Storefront + rail hero + checkout +
  admin dashboard. Demo mode works with no backend.
- **Current build:** `Kofi-Kakraba/the-living-room-platform` — Next.js 16 + Fabric.js studio.
  Only 3 components: `design-studio.tsx`, `garment-master-preview.tsx`, `app/page.tsx`.
  Garment master PNGs live in `public/garments/`.

## Working copy
`/workspace/project` = template contents (copied, template `.git` excluded) + garment masters added
to `public/garments/`. Added deps: `fabric@^6.7.1`, `lucide-react@^0.468.0`.
Baseline `npm run build` passes. Dev server runs on port 12000 (work host work-1).

## Key template files
- `src/catalog/types.ts` — Catalog model (Product, Colorway, Variant, Collection, Lookbook, StoreSettings)
- `src/catalog/local/index.ts` — demo catalog + `settings` (name "STILLFORM", currency USD)
- `src/catalog/local/products.ts` — 8 demo garment products (tee, hoodie, polo, etc.)
- `src/catalog/local/media.ts` — rail cut-out + editorial media manifest
- `src/main.tsx` — router; `/admin/*` lazy, `/demo/admin/*` demo build only
- `src/app/Layout.tsx` — SiteHeader / Outlet / SiteFooter / BagDrawer
- `src/index.css` — Tailwind theme tokens (plaster/bone/chalk/stone/graphite/ink), type utilities
- `src/sections/*` — RailHero, Statement, FeaturedCollection, Lookbook
- `src/pages/*` — Home, Shop, Product, Checkout, OrderConfirmation, Info, NotFound
- `src/components/Wordmark.tsx` — splits name at 5 chars if starts "STILL", else midpoint

## Porting notes (Next → Vite)
- Design studio is `"use client"` React + fabric; strip the directive, it runs under Vite.
- Studio styles currently live in `the-living-room-platform/src/app/globals.css` (304 lines) —
  port the studio-specific classes into a dedicated CSS imported by the studio component, using
  the template's design tokens where sensible.
- Garment renderer preserves alpha + luminance and recolours masters; assets already in
  `public/garments/` (hoodie + crewneck, white/black, front/back).

## Plan (phases)
1. Rebrand STILLFORM -> The Living Room (settings name/copy, index.html metadata, Wordmark split,
   currency GHS, nav).
2. Port design studio + garment renderer into a new `/studio` route + nav entry.
3. Adapt catalog/offerings for custom-print (garments as blanks, GHS pricing).
4. Wire studio output into the order flow (add designed item to bag / submit to owner).
5. Verify build + preview; push a branch once a valid GitHub token is available.

## Open decisions
- Push target repo/branch (needs valid `GH_PAT`; current OAuth token is expired).
- Scope of copy rewrite (full printing-business rebrand vs. light touch).
- Real backend (Supabase) vs. demo mode for the prospect demo.

## Progress log
- 2026-12-14: Set up template as working base in /workspace/project; added fabric + lucide-react.
- Rebranded STILLFORM -> The Living Room: settings.name/copy, index.html title+description,
  currency GHS / locale en-GH / orderPrefix TLR, contact Accra; Wordmark now splits multi-word
  names at the last word and keeps the space.
- Ported the design studio: `src/studio/design-studio.tsx`, `src/studio/garment-master-preview.tsx`,
  `src/studio/studio.css` (studio-scoped rules extracted from the old globals.css; no global
  body/theme overrides). `src/pages/StudioPage.tsx` wraps it full-screen. Route `/studio` is
  lazy-loaded in `src/main.tsx` (Fabric stays out of the storefront bundle). Nav link added.
- Fixed strict `noUncheckedIndexedAccess` errors in the ported files.
- Verified: `npm run build` passes; dev preview on :12000; /studio renders garment master and
  Fabric text works. Studio chunk ~321 kB JS + 20 kB CSS; storefront ~467 kB JS.

## Still to do
- Catalog/offerings content (what The Living Room actually prints, prices) — needs client input.
- Order flow: turn a finished studio mockup into an order the owner fulfils.
- Branding: accent colour/logo (current template palette is plaster/bone/ink; old build used orange).
- Push a branch to GitHub (needs valid GH_PAT; OAuth token expired).
- 2026-12-14: Integrated The Living Room logo as a vector recreation (chat images aren't saved
  to disk). `src/components/BrandMark.tsx` (currentColor SVG: doorway + floor sweep) used in
  SiteHeader (mark + wordmark lockup), mobile menu, SiteFooter (above banner) and StudioPage
  header (replaces the TLR box via .editor-brand-logo). Assets: public/brand/mark.svg,
  public/favicon.svg. If the official logo file is supplied, replace these paths / BrandMark paths.
- 2026-12-14: Monochrome pass — studio.css accent orange (#ff6038 etc.) replaced with ink #121110
  and neutral tints, so the studio matches the logo/template. ProductPage has a "Make it yours"
  link -> /studio?product=<slug>; StudioPage maps slug -> garment (PRODUCT_GARMENT) and passes
  initialGarment to DesignStudio. RailHero caption adds "Design your own". Studio adds a
  "Send this design" request dialog: composeMockup() (refactored out of exportMockup) builds a
  mockup data URL shown in the modal; form collects name/contact/qty/notes and shows a
  confirmation with a TLR- reference. Requests are demo-only (not persisted yet).
- 2026-12-14: Supabase persistence for design requests. New migration
  supabase/migrations/20261214120000_design_requests.sql adds public.design_requests,
  RLS (admins only), design_request_json(), storefront_create_design_request()
  (security definer, anon execute), admin_design_requests()/admin_update_design_request()
  (assert_admin), and a public "design-mockups" storage bucket (anon insert limited to
  requests/ prefix). Client: src/studio/design-request.ts uploads the mockup and calls the
  RPC when backendConfigured, else stores requests in localStorage ("tlr:design-requests:v1").
  Dashboard: src/admin/pages/DesignRequestsPage.tsx at /admin/designs (nav "Designs"),
  backed by api.designRequests/updateDesignRequest; demo/rpc.ts implements both over the
  same localStorage so the demo dashboard shows studio requests. setup.sql is generated by
  `npm run db:build` and now includes the migration.
- 2026-12-14: Removed the last hardcoded "STILLFORM" strings from src (admin shell wordmark,
  document titles, login/setup, order/settings copy, catalog loading text, not-found, demo seed
  footer, media notes). Wordmark no longer special-cases the old "STILL" name. The dashboard
  sidebar renders the brand as a stacked lockup ("THE LIVING" / "ROOM" / "STUDIO").
