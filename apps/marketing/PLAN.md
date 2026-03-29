# CVET Cafe Marketing Website — Implementation Plan

> Generated 2026-03-29
> Next.js 15 · React 19 · Tailwind v4 · Framer Motion 11

## Current State

Basic skeleton: Header, Hero, Features, Pricing, Footer on a single page. CSS variables mismatch (components reference undefined vars), branding inconsistency ("MenuApp" in Footer), features content is generic not CVET-specific. `framer-motion` and `lucide-react` installed but unused.

---

## Phase 1 — Fix Foundations (P0)

- [ ] **Fix CSS variables** — map `--color-primary` → `--color-caramel`, `--color-primary-dark` → `--color-espresso`, `--color-surface` → `#FFFFFF`, `--color-text-muted` → `--color-mocha`
- [ ] **Fix branding** — change all "MenuApp" references to "CVET" in Footer, Hero, metadata
- [ ] **Update Hero copy** — from generic "Your Menu, Reimagined" to CVET-specific loyalty messaging
- [ ] **Update Features** — replace generic menu features with 6 core CVET features (Points, Stamps, Streaks, Spin Wheel, Pre-Order, Smart Notifications)
- [ ] **Update metadata** — Open Graph tags, Twitter cards, favicon, Google Fonts

---

## Phase 2 — Complete Landing Page Sections (P0)

- [ ] **"How It Works" section** — `src/components/HowItWorks.tsx` — 4-step visual flow: Open app → Scan QR → Points land → Streak tracked
- [ ] **Social Proof / Stats Bar** — `src/components/SocialProof.tsx` — animated counters: cafes, customers rewarded, rewards redeemed
- [ ] **Testimonials** — `src/components/Testimonials.tsx` — card carousel with cafe owner quotes, Framer Motion transitions
- [ ] **CTA Section** — `src/components/CTA.tsx` — "Ready to boost your cafe's loyalty?" with email capture / "Book a Demo"
- [ ] **FAQ Section** — `src/components/FAQ.tsx` — accordion with Framer Motion expand/collapse
- [ ] **App Preview** — `src/components/AppPreview.tsx` — phone mockup showing customer app screens (points card, spin wheel, stamp card)
- [ ] **Update page composition** — `src/app/page.tsx` — integrate all new sections in order

---

## Phase 3 — Additional Pages (P1)

- [ ] **About page** — `src/app/about/page.tsx` — company story, mission, team
- [ ] **Pricing page (dedicated)** — `src/app/pricing/page.tsx` — expanded comparison table, annual/monthly toggle
- [ ] **Contact page** — `src/app/contact/page.tsx` — form (name, email, cafe name, message)
- [ ] **Demo Request page** — `src/app/demo/page.tsx` — form with cafe details, preferred time
- [ ] **Blog** — `src/app/blog/page.tsx` + `src/app/blog/[slug]/page.tsx` — MDX-powered, seed 2-3 posts
- [ ] **Legal pages** — `src/app/privacy/page.tsx`, `src/app/terms/page.tsx`
- [ ] **Shared layout** — `src/components/PageLayout.tsx` — wrapper with Header, Footer, breadcrumbs

---

## Phase 4 — Animations & Interactions (P1)

- [ ] **Scroll reveal** — `src/components/motion/FadeInWhenVisible.tsx` — Framer Motion `useInView` wrapper
- [ ] **Hero animations** — word-by-word headline reveal, floating phone mockup
- [ ] **Header scroll behavior** — shrink on scroll, active section highlighting via IntersectionObserver
- [ ] **Hover effects** — feature cards lift + shadow, pricing cards scale, CTA spring animation
- [ ] **Mobile menu animation** — Framer Motion slide-down + staggered links + backdrop overlay
- [ ] **Counter animation** — animate numbers from 0 to target when scrolled into view

---

## Phase 5 — Forms & Integration (P1)

- [ ] **Contact form** — `src/components/forms/ContactForm.tsx` + `src/app/api/contact/route.ts`
- [ ] **Demo request form** — `src/components/forms/DemoRequestForm.tsx` + `src/app/api/demo/route.ts`
- [ ] **Newsletter signup** — `src/components/forms/NewsletterForm.tsx` + `src/app/api/newsletter/route.ts`
- [ ] **Form infrastructure** — Zod validation schemas, email sending utility, honeypot spam prevention
- [ ] **Loading/success/error states** with toast notifications

---

## Phase 6 — SEO & Performance (P1)

- [ ] **SEO** — `src/app/robots.ts`, `src/app/sitemap.ts`, `src/app/opengraph-image.tsx`, JSON-LD structured data
- [ ] **Performance** — `next/image` for all images, `next/font` for fonts, lazy-load below-fold sections, keep Server Components where possible
- [ ] **Accessibility** — ARIA labels, color contrast (WCAG AA), skip-to-content link, keyboard nav, focus rings

---

## Phase 7 — Mobile Responsiveness (P1)

- [ ] **Audit existing components** — verify text scaling, grid stacking, button layouts on small screens
- [ ] **Build new components mobile-first** — single-card testimonials on mobile, full-width FAQ, centered phone mockup
- [ ] **Touch optimizations** — 44px minimum touch targets, swipe gestures for carousel

---

## Phase 8 — Analytics & Integrations (P2)

- [ ] **Analytics** — Google Analytics / Plausible / PostHog, track CTAs, form submissions, scroll depth, UTM params
- [ ] **Email marketing** — Mailchimp / ConvertKit / Resend integration for newsletter + demo requests
- [ ] **Chat widget** — Intercom / Crisp (P2)
- [ ] **Social media** — meta images, share buttons on blog posts

---

## Phase 9 — Content Polish (P2)

- [ ] **Copywriting** — conversion-focused messaging, benefit-first features, ROI calculator
- [ ] **Visual assets** — `public/` images: hero illustration, Lucide feature icons, testimonial headshots, app screenshots, logo SVG
- [ ] **Blog content** — "5 Ways to Increase Retention", "Why Paper Cards Cost You Customers", "Daily Offers Case Study"

---

## Dependencies to Add

```
zod                    # form validation
@next/mdx             # blog content
resend                 # email sending
```

---

## New Files Summary

```
src/components/HowItWorks.tsx
src/components/SocialProof.tsx
src/components/Testimonials.tsx
src/components/CTA.tsx
src/components/FAQ.tsx
src/components/AppPreview.tsx
src/components/PageLayout.tsx
src/components/Analytics.tsx
src/components/forms/ContactForm.tsx
src/components/forms/DemoRequestForm.tsx
src/components/forms/NewsletterForm.tsx
src/components/motion/FadeInWhenVisible.tsx
src/lib/validation.ts
src/lib/email.ts
src/app/about/page.tsx
src/app/pricing/page.tsx
src/app/contact/page.tsx
src/app/demo/page.tsx
src/app/blog/page.tsx
src/app/blog/[slug]/page.tsx
src/app/privacy/page.tsx
src/app/terms/page.tsx
src/app/api/contact/route.ts
src/app/api/demo/route.ts
src/app/api/newsletter/route.ts
src/app/robots.ts
src/app/sitemap.ts
src/app/opengraph-image.tsx
```
