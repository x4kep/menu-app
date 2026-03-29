# CVET Cafe Dashboard — Implementation Plan

> Generated 2026-03-29
> Next.js 15 · React 19 · Tailwind v4 · Zustand · Recharts · Lucide

## Current State

Basic shell: sidebar navigation, home page with hardcoded stats/orders/popular-items, menu list page with availability toggle, loyalty cards page. All data is mock. No auth, no API, no real CRUD. Only 3 of 7 sidebar routes have pages.

**Key gap:** Shared types define tiers as Bronze/Silver/Gold/Platinum but CVET uses Bronze/Silver/Gold/VIP. Must align early.

---

## Phase 0 — Foundation (P0)

### Shared Types & Constants Alignment
- [ ] Update `packages/shared/src/constants.ts` — rename Platinum → VIP, adjust thresholds (100/250/500/1000), switch to EUR
- [ ] Update `packages/shared/src/types.ts` — change tier union to `"bronze" | "silver" | "gold" | "vip"`
- [ ] Add new shared types: `SpinWheelPrize`, `StreakConfig`, `SubscriptionPlan`, `DailyOffer`, `Referral`, `PreOrder`, `PickupSlot`, `PushNotification`, `StaffAccount`
- [ ] Add `formatEuro()` helper, update `getLoyaltyTier` for VIP tier

### API Layer
- [ ] Create `src/lib/api.ts` — typed fetch wrapper with base URL from env
- [ ] Create `src/lib/api/` modules: `menu.ts`, `loyalty.ts`, `orders.ts`, `customers.ts`, `analytics.ts`, `settings.ts`, `offers.ts`, `referrals.ts`, `subscriptions.ts`
- [ ] Add `.env.local` template

### Authentication
- [ ] Add NextAuth.js in `src/app/api/auth/`
- [ ] Create `src/middleware.ts` for route protection
- [ ] Create login page at `src/app/login/page.tsx`
- [ ] Roles: Owner (full access), Manager (no billing), Staff (orders + menu only)

### Zustand Stores
- [ ] `src/stores/useMenuStore.ts` — menu items + categories CRUD
- [ ] `src/stores/useLoyaltyStore.ts` — programs, rules, rewards
- [ ] `src/stores/useOrderStore.ts` — order queue, status transitions
- [ ] `src/stores/useUIStore.ts` — sidebar collapsed, modals, toasts

### Reusable UI Components
- [ ] `src/components/ui/` — Modal, Drawer, Toggle, Select, Input, Textarea, Button, Tabs, DataTable, EmptyState, ConfirmDialog, Toast, DatePicker, TimePicker, FileUpload
- [ ] `src/components/layout/PageHeader.tsx` — reusable title + description + action button
- [ ] Upgrade Sidebar: Lucide icons, collapsible state, sub-nav for Loyalty

---

## Phase 1 — Menu Management (P0)

- [ ] Refactor `src/app/menu/page.tsx` to fetch from API
- [ ] Create `MenuItemForm.tsx` — modal form: name, description, price (EUR), category, image upload, allergens, availability
- [ ] Wire "Add Item" and "Edit" buttons to form modal
- [ ] Add delete confirmation with ConfirmDialog
- [ ] Drag-and-drop reordering (`@dnd-kit/core`)
- [ ] Bulk availability toggle
- [ ] Category management page — CRUD with drag-and-drop reordering
- [ ] Menu item image upload with crop/resize

---

## Phase 2 — Loyalty Program Configuration (P0)

### Points Rules
- [ ] `src/app/loyalty/points/page.tsx` — points-per-euro ratio, bonus rules (2x Mondays, birthday), expiration policy, rewards catalog

### Stamp Cards
- [ ] `src/app/loyalty/stamps/page.tsx` — stamps to complete, reward on completion, visual preview

### Tier Configuration
- [ ] `src/app/loyalty/tiers/page.tsx` — 4 tiers (Bronze/Silver/Gold/VIP), thresholds, discounts, benefits, upgrade/downgrade rules

### Spin Wheel
- [ ] `src/app/loyalty/spin-wheel/page.tsx` — add/edit prize slots (label, value, probability, color), probability calculator, daily eligibility rules, visual preview, enable/disable toggle

### Streak System
- [ ] `src/app/loyalty/streaks/page.tsx` — day thresholds + bonus points config, define "visit" criteria, enable/disable toggle

---

## Phase 3 — Pre-order Management (P0)

### Orders Queue
- [ ] `src/app/orders/page.tsx` — real-time order list with status filters (Pending/Preparing/Ready/Completed/Cancelled)
- [ ] Order detail view (items, customer, loyalty points, notes)
- [ ] Status transition buttons
- [ ] Audio/visual notification for new orders
- [ ] WebSocket or polling for live updates

### Pickup Time Slots
- [ ] `src/app/orders/time-slots/page.tsx` — configure slots per day, capacity per slot, block-out times, lead time

---

## Phase 4 — Customer Management (P1)

### Members List
- [ ] `src/app/customers/page.tsx` — paginated, searchable, sortable table (name, email, tier, points, visits, spend, join date)
- [ ] Filter by tier, date range, activity status
- [ ] Export to CSV

### Customer Detail
- [ ] `src/app/customers/[id]/page.tsx` — profile summary, points history timeline, order history, stamp card progress, streak history, manual point adjustment, notes/tags

### Referral Program
- [ ] `src/app/customers/referrals/page.tsx` — referral chains, configure rewards, code management, stats (total referrals, conversion rate, top referrers)

---

## Phase 5 — Analytics (P1)

### Revenue
- [ ] `src/app/analytics/page.tsx` — revenue chart (daily/weekly/monthly) with Recharts, period comparison, category breakdown, AOV trend

### Visits & Engagement
- [ ] Daily/weekly visit counts, peak hours heatmap, new vs returning ratio, visit frequency distribution

### Loyalty Analytics
- [ ] Points issued vs redeemed, tier distribution, stamp completion rate, spin engagement, streak analytics, referral funnel

### Dashboard Home Upgrades
- [ ] Replace hardcoded StatsCards with live data, add date range picker, add quick-action cards (out of stock, pending orders, milestones)

---

## Phase 6 — Subscription Plans Management (P1)

- [ ] `src/app/settings/subscription/page.tsx` — display plans (Starter €19, Daily €29, VIP €49), comparison table, upgrade/downgrade, billing history
- [ ] `src/lib/features.ts` — feature flag map per tier
- [ ] `src/components/FeatureGate.tsx` — gate advanced features with upgrade prompts

---

## Phase 7 — Daily Offers & Notifications (P1)

### Daily Offers
- [ ] `src/app/offers/page.tsx` — CRUD offers (title, discount type/value, dates, applicable items), calendar view, toggle active, performance metrics

### Push Notifications
- [ ] `src/app/offers/notifications/page.tsx` — compose (title, body, image, deep link), schedule/send immediately, target audience (all/tier/segment), history with delivery/open stats, templates

---

## Phase 8 — Settings (P1)

- [ ] **Cafe Profile** — `src/app/settings/page.tsx` — name, description, address, phone, email, logo, cover image, social links
- [ ] **Business Hours** — `src/app/settings/hours/page.tsx` — open/close per day, closed days, holiday overrides
- [ ] **Staff Accounts** — `src/app/settings/staff/page.tsx` — invite by email, roles (Owner/Manager/Staff), deactivate/remove, activity log

---

## Phase 9 — Polish & UX (P2)

- [ ] **Responsive design** — mobile sidebar (hamburger/bottom nav), responsive tables (card view on small screens)
- [ ] **Dark mode** — CSS variables, theme toggle, localStorage persistence
- [ ] **Real-time** — WebSocket for live orders, customer count, revenue ticker
- [ ] **Onboarding** — first-time setup wizard (profile → menu → loyalty → done), tooltip tours, sample data
- [ ] **Accessibility** — keyboard nav, ARIA labels, screen reader testing, WCAG AA contrast
- [ ] **i18n** — `next-intl`, support EN/FR/DE/NL, EUR formatting per locale

---

## Dependencies to Add

```
@dnd-kit/core @dnd-kit/sortable    # drag-and-drop
next-auth                           # authentication
swr                                 # data fetching
date-fns                            # date manipulation
sonner                              # toast notifications
@radix-ui/react-dialog              # accessible modals
@radix-ui/react-dropdown-menu       # dropdowns
@radix-ui/react-tabs                # tabs
react-hook-form + zod               # forms + validation
```

---

## Implementation Order

| Week | Focus | Phases |
|------|-------|--------|
| 1 | Foundation: shared types, API layer, auth, stores, UI kit | 0 |
| 2 | Menu CRUD (full), sidebar upgrade | 1 |
| 3 | Loyalty: points, stamps, tiers | 2.1-2.3 |
| 4 | Loyalty: spin wheel, streaks | 2.4-2.5 |
| 5 | Orders queue + pickup slots | 3 |
| 6 | Customer management + referrals | 4 |
| 7 | Analytics | 5 |
| 8 | Subscriptions, offers, notifications | 6, 7 |
| 9 | Settings, feature gating | 8, 6.2 |
| 10 | Polish, responsive, dark mode, onboarding | 9 |

---

## Target File Structure

```
src/
  app/
    login/page.tsx
    page.tsx                          (home dashboard)
    menu/
      page.tsx
      categories/page.tsx
      components/MenuItemForm.tsx, CategoryForm.tsx
    loyalty/
      page.tsx (overview)
      points/page.tsx
      stamps/page.tsx
      tiers/page.tsx
      spin-wheel/page.tsx
      streaks/page.tsx
      components/TierCard.tsx, SpinWheelPreview.tsx, StreakConfig.tsx
    orders/
      page.tsx
      time-slots/page.tsx
      components/OrderCard.tsx, StatusBadge.tsx, TimeSlotGrid.tsx
    customers/
      page.tsx
      [id]/page.tsx
      referrals/page.tsx
      components/CustomerTable.tsx, PointsHistory.tsx
    analytics/
      page.tsx
      components/RevenueChart.tsx, VisitsChart.tsx, LoyaltyMetrics.tsx, PeakHoursHeatmap.tsx
    offers/
      page.tsx
      notifications/page.tsx
      components/OfferForm.tsx, NotificationComposer.tsx
    settings/
      page.tsx
      hours/page.tsx
      staff/page.tsx
      subscription/page.tsx
      components/ProfileForm.tsx, HoursEditor.tsx, StaffTable.tsx
    api/auth/[...nextauth]/route.ts
    layout.tsx
    globals.css
  components/
    layout/PageHeader.tsx, Sidebar.tsx
    ui/Modal, Drawer, Button, Input, Select, Toggle, Tabs, DataTable, ConfirmDialog, Toast, DatePicker, FileUpload, EmptyState
    FeatureGate.tsx
  lib/
    api.ts, auth.ts, features.ts
    api/menu.ts, loyalty.ts, orders.ts, customers.ts, analytics.ts, settings.ts, offers.ts, referrals.ts, subscriptions.ts
    hooks/useMenu.ts, useLoyalty.ts, useOrders.ts, useCustomers.ts, useAnalytics.ts
  stores/
    useMenuStore.ts, useLoyaltyStore.ts, useOrderStore.ts, useUIStore.ts
  middleware.ts
```
