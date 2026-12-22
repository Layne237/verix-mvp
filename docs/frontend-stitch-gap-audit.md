# Frontend ↔ Stitch Design Gap Audit

Branch: `feat/frontend-ui-stitch`
Sources: `verix_civic_verification_system/DESIGN.md` + 8 Stitch `code.html` exports (`verix_landing_page`, `public_leaderboard`, `public_proof_page`, `sign_in`, `sign_up`, `settings`, `submit_proof_form`, `user_dashboard`).
Targets: `app/page.tsx`, `app/(public)/proof/[id]/page.tsx`, `app/(dashboard)/submit/page.tsx` and their UI component dependencies.
Out of scope (read-only): `app/api/**`, `lib/**`, `scripts/**`.

## Token baseline (already aligned, but not consistently applied)

`app/globals.css` and `config/design-system.ts` already encode DESIGN.md hex tokens (`#006a36` primary, `#02629e` secondary, `#f8faf9` surface, `#bdcabc` outline-variant, 12px radius, named type scale). Note DESIGN.md prose mentions `#219653` for primary buttons, but its frontmatter and all 8 Stitch exports use `#006a36` — use `#006a36` as source of truth. Gaps below are therefore mostly **component/page application**, not missing palette definitions.

## Gap list

### Layout

- **`app/page.tsx`** (vs `verix_landing_page/code.html`): single centered hero with text only; missing Stitch's 2-column hero + "Sample Proof Card" bento (before/after squares, 92% gold badge, "12.5kg Plastic Removed" footer, offset back layer), "Top Contributors" teaser, and fixed "Submit Proof" FAB. "How Verix Works" uses bare icon circles instead of outlined white cards in a `surface-container-low` band. Final CTA lacks Stitch's secondary action and mixes `variant="secondary"` (ocean blue) with a `bg-white` override.
- **`app/(public)/proof/[id]/page.tsx`** (vs `public_proof_page/code.html`): verification score is a small inline badge in the title row; missing Stitch's prominent centered verification card (gold pill + large `display-lg` confidence score). Before/After uses `CardHeader` bars instead of full-bleed framed images with floating Before/After pills (Stitch: "After" pill in primary green with primary border). "AI Verification Reasoning" lacks the "AI Analysis" icon header and `surface-container` tonal surface; no submitter attribution row.
- **`app/(dashboard)/submit/page.tsx` + `components/proof/ProofSubmissionForm.tsx`** (vs `submit_proof_form/code.html`): duplicated "Submit Impact Proof" heading (page H1 + form CardTitle); no 2-step progress header ("Step 1 of 2 / Impact Details" + progress dots) or Next/Back navigation. Bare `<Input type="file">` controls instead of dashed drag-and-drop photo dropzones; missing "same angle" tip callout, character counters, and optional Description/Location inputs that the backend already accepts.

### Tokens

- **`components/ui/card.tsx`**: `shadow-sm` + `border-border` contradic DESIGN.md's flat, low-contrast-outline elevation; should be border-only with `border-outline-variant` / `bg-surface-container-lowest`.
- **`components/ui/button.tsx`**: `rounded-md` (10px) instead of 12px (`rounded-xl`); primary hover `bg-primary/90` instead of `bg-primary-container`; missing `active:scale-[0.98]`; `outline` uses `border-2` whereas Stitch uses `border` + `border-secondary` (or `border-outline-variant` for ghost CTA).
- **`components/proof/ProofVerificationBadge.tsx` + `components/ui/badge.tsx`**: solid tier fills (`bg-verified-* text-black/white`) violate DESIGN.md's "10% opacity tier color + 1px solid tier border + full-saturation tier text + status icon". High tier label "Highly Verified" vs Stitch "GOLD VERIFIED".
- **`tailwind.config.ts`**: `container` is 1400px with `2rem` padding; DESIGN.md/Stitch specify `1280px` max, `16px` mobile / `40px` desktop margins, `24px` gutter. Named type scale (`display-lg`, `headline-lg`, `headline-lg-mobile`, `headline-md`, `body-lg`, `body-md`, `label-md`, `label-sm`) exists in `config/design-system.ts` and Stitch's inline config but not in `tailwind.config.ts`, so pages fall back to ad-hoc `text-3xl`/`text-4xl`/`text-7xl`.
- **`components/layout/Navbar.tsx` / `Footer.tsx`**: no `verified` brand mark; navbar `bg-background/95` vs Stitch `bg-surface/80 backdrop-blur-md border-outline-variant`; footer `bg-muted/40` 4-col vs Stitch `bg-surface-container-low` 2-col link grid.

### States

- **`ProofSubmissionForm.tsx`**: `isLoading` text and toast feedback exist, but no per-field inline validation surface (`error-container` tonal background), no drag-over/active dropzone state, no preview-replacement affordance, no unsaved-step state or step validation before "Next".
- **`ProofShareButtons.tsx`**: only Copy Link + Share on X as small outline buttons; Stitch's share section is a 3-item icon grid (Twitter, WhatsApp, Copy Link) with a "Copied!" confirmation state on the copy button.
- **`ProofVerificationBadge.tsx`**: pending state is only `variant="pending"` with no explanation of pending review; no distinct flagged styling beyond solid red.
- **`app/page.tsx`**: no hover/focus affordances on step cards (`hover:border-primary/30`), no scroll-reveal/header-shadow micro-interaction from `verix_landing_page/code.html`, no reduced-motion guard.

### Responsiveness

- **`app/(public)/proof/[id]/page.tsx`**: `grid-cols-2` before/after never stacks, violating DESIGN.md "stack vertically <768px, Before on top"; title row `flex items-start justify-between` crowds on 320px.
- **`app/page.tsx`**: hero `py-24` on mobile exceeds Stitch's `pt-12 pb-20 md:pt-24 md:pb-32`; CTA buttons (`flex items-center gap-4`) need `flex-col sm:flex-row`; any added FAB must avoid overlapping the footer on small screens.
- **`app/(dashboard)/submit/page.tsx` + `ProofSubmissionForm.tsx`**: photo grid already `grid-cols-1 md:grid-cols-2` (good); stepper header and dropzones must remain single-column on mobile, with submit/back buttons full-width (`w-full sm:w-auto` where appropriate).

## Proposed edits (UI files and their components/dependencies only)

**Phase 1 — tokens & shared components**

1. `tailwind.config.ts`: set `container` to 1280px + 16px/40px padding, add named `fontSize` scale from DESIGN.md, extend `colors` with `outline-variant`, `surface-container*`, `primary-container`, `secondary-container`, `on-surface*`, `error-container`, and `tier` 10%/border/text variants; remove/soften `boxShadow.card`.
2. `app/globals.css`: expose the same DESIGN.md flat-surface tokens as CSS variables only where needed (no API/lib changes).
3. `components/ui/card.tsx`, `components/ui/button.tsx`, `components/ui/input.tsx`, `components/ui/badge.tsx`: flat border-only cards, 12px radius, Stitch primary/outline button hover + active feedback, 12px inputs with primary focus border, pill badges with 10% tint + 1px tier border.
4. `components/proof/ProofVerificationBadge.tsx`: keep `getVerificationBadge(score)` from `lib/ai/validators` untouched; restyle tiers as translucent pills with border + icon; map `high` label to "Gold Verified" for Stitch parity; add explicit pending/flagged treatment.
5. `components/layout/Navbar.tsx`, `components/layout/Footer.tsx`: add `verified` brand icon, Stitch surface/backdrop header, and `surface-container-low` footer grid. (Optional, shared across routes — coordinate before changing.)

**Phase 2 — page layouts (one PR per page)** 6. `app/page.tsx` (+ new `components/landing/*` if helpful): 2-column hero with sample proof card bento, `surface-container-low` How-it-works band with outlined cards, "Top Contributors" teaser, final CTA with secondary action, subtle FAB; apply named type scale and `flex-col sm:flex-row` CTA stacking. 7. `app/(public)/proof/[id]/page.tsx` (+ `components/proof/ProofVerificationBadge.tsx`, `ProofShareButtons.tsx`): prominent verification/score card, `grid-cols-1 md:grid-cols-2` before/after with floating pills and `overflow-hidden` rounded frames, "AI Analysis" tonal card, optional submitter row, 3-item share grid with "Copied!" state. 8. `app/(dashboard)/submit/page.tsx` + `components/proof/ProofSubmissionForm.tsx`: replace duplicated header with 2-step stepper (Step 1: Title with 100-char counter, Description 500-char counter, optional Location, Action Type select; Step 2: same-angle tip, dashed drag-and-drop Before/After photo zones with previews, Back + Submit). Keep existing react-hook-form + `zodResolver(proofSubmissionSchema)` and `/api/submit` POST contract; add only fields already appended by `onSubmit`.

**Verification after each phase:** `npm run lint`, `npm run type-check`, `npm test`, and `npm run build` with placeholder Supabase env vars. No edits to `app/api/**`, `lib/**`, or `scripts/**`.
