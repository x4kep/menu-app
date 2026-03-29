# CVET Cafe Customer App — Implementation Plan

> Generated 2026-03-29
> Expo SDK 52 · React Native 0.76 · expo-router 4 · Zustand 5 · Reanimated 3

## Current State

Five tab screens with **hardcoded dummy data** and no state management, navigation sub-routes, or backend integration:

| Tab | File | Status |
|-----|------|--------|
| Home | `app/index.tsx` | Static greeting, points card, streak banner, spin CTA, offer, stamp card, quick actions |
| Menu | `app/menu.tsx` | Category filter, 10 items, non-functional add button |
| Order | `app/order.tsx` | Hardcoded cart, pickup times, past orders |
| Rewards | `app/rewards.tsx` | Stamp card, spin grid (not wheel), tier list, points history |
| Profile | `app/profile.tsx` | Static user, stats, subscription plans, referral link, settings list |

**Key gaps:** Shared constants use dollar/Platinum (need EUR/VIP), no Zustand stores, no sub-routes, no animations, no auth, no API layer.

---

## 1. Core Infrastructure

### 1.1 Design Tokens & Theme [P0]
- [ ] Create `theme/tokens.ts` — colors, spacing, typography, border radii
- [ ] Create `theme/ThemeProvider.tsx` — light/dark mode context
- [ ] Centralize all inline colors from 5 screens into token references

### 1.2 Shared Constants Alignment [P0]
- [ ] Align `LOYALTY_TIERS` to CVET spec: Bronze=100, Silver=250, Gold=500, VIP=1000
- [ ] Add `POINTS_RULES` (coffee=10, specialty=15, food=8, first_purchase=+50, birthday=+30)
- [ ] Add `STREAK_MILESTONES`, `SPIN_PRIZES`, `SUBSCRIPTION_PLANS`
- [ ] Update `formatPrice` from `$` to `€`

### 1.3 Shared Types Extension [P0]
- [ ] Extend `Customer`: add streak, stamps, spinsRemaining, birthday, subscriptionId, referralCode, qrCode
- [ ] Add types: `Streak`, `StampCard`, `SpinResult`, `DailyOffer`, `Subscription`, `Referral`, `Notification`
- [ ] Change tier enum to `"bronze" | "silver" | "gold" | "vip"`

### 1.4 Zustand State Stores [P0]
- [ ] `stores/useAuthStore.ts` — session, token, login state
- [ ] `stores/useUserStore.ts` — profile, points, tier, streak, stamps, spins
- [ ] `stores/useCartStore.ts` — items, add/remove/update qty, pickup time, subtotal, estimated points
- [ ] `stores/useOrderStore.ts` — order history, active order, status polling
- [ ] `stores/useRewardsStore.ts` — available rewards, redeemed, spin state, daily offers
- [ ] `stores/useNotificationStore.ts` — notifications list, unread count, push token
- [ ] Add Zustand persist with `expo-secure-store` (auth) and `AsyncStorage` (rest)

### 1.5 API Layer [P0]
- [ ] `api/client.ts` — base HTTP client, auth header injection, error handling
- [ ] `api/auth.ts` — login, register, refresh token, logout
- [ ] `api/menu.ts` — fetch menu, categories, item details
- [ ] `api/orders.ts` — create order, get status, history
- [ ] `api/loyalty.ts` — points, redeem, stamp card, spin, streak
- [ ] `api/user.ts` — profile, update, referral, subscription
- [ ] `api/notifications.ts` — register push token, get notifications

### 1.6 Navigation Structure [P0]
- [ ] Restructure to nested routes:
  - `app/(tabs)/` — bottom tab navigator (Home, Menu, Order, Rewards, Profile)
  - `app/(auth)/` — login, register, forgot-password
  - `app/(modals)/` — qr, spin, item-detail, checkout, subscription, referral
- [ ] Auth gating in root layout

### 1.7 Reusable RN Components [P1]
- [ ] `components/CVETCard.tsx`, `CVETBadge.tsx`, `CVETButton.tsx`
- [ ] `components/PointsChip.tsx`, `SectionHeader.tsx`, `EmptyState.tsx`

---

## 2. Authentication

- [ ] **Login screen** [P0] — email + password, "Continue as Guest", social login placeholders
- [ ] **Registration** [P0] — name, email, password, birthday, optional referral code, first-purchase bonus messaging
- [ ] **Session management** [P0] — auto-refresh token, redirect on 401, logout clears stores
- [ ] **Forgot password** [P1] — email-based reset flow

---

## 3. Home Screen

- [ ] **Dynamic data binding** [P0] — replace hardcoded values with `useUserStore`, time-aware greeting, skeleton loaders
- [ ] **QR Code modal** [P0] — `(modals)/qr.tsx`, `react-native-qrcode-svg`, brightness boost with `expo-brightness`
- [ ] **Points card** [P0] — live points, animated counter (Reanimated), tier badge, progress to next tier
- [ ] **Streak banner** [P0] — dynamic count, milestone preview (Day 2=+10, Day 3=+25, Day 7=+75, Day 14=+150, Day 30=free drink)
- [ ] **Daily spin CTA** [P0] — spins count, navigate to spin modal, countdown to midnight reset
- [ ] **Daily offer card** [P1] — fetch time-based offers, "Claim Now" adds to wallet, countdown timer
- [ ] **Stamp card preview** [P0] — synced stamp count, animated fill on new stamp
- [ ] **Quick actions** [P1] — Pre-Order → Menu tab, Refer Friend → referral modal

---

## 4. Menu & Ordering

- [ ] **Menu from API** [P0] — fetch categories/items, pull-to-refresh, search bar, allergen info
- [ ] **Item detail modal** [P0] — `(modals)/item-detail.tsx`, size selection, milk alternatives, quantity, points preview, "Add to Cart"
- [ ] **Cart management** [P0] — `useCartStore`, badge count on tab, swipe-to-delete, running subtotal + points
- [ ] **Pickup time selection** [P0] — dynamic time slots from API, "ASAP" default, 15-min increments
- [ ] **Checkout flow** [P0] — `(modals)/checkout.tsx`, apply rewards/offers, payment (Stripe placeholder), order confirmation
- [ ] **Order tracking** [P0] — real-time status polling, push on status change, "Ready for pickup" banner
- [ ] **Order history** [P1] — paginated list, tap for details, "Reorder" button
- [ ] **Subscription integration** [P1] — show remaining coffees, auto-apply at checkout

---

## 5. Loyalty & Points

- [ ] **Points engine** [P0] — coffee=10, specialty=15, food=8, first purchase=+50, birthday=+30
- [ ] **Tier system** [P0] — Bronze (0-99), Silver (100-249), Gold (250-499), VIP (500+), tier upgrade celebration (confetti + haptic)
- [ ] **Streak tracker** [P0] — server-driven, display current + next milestone + bonus preview
- [ ] **Stamp card** [P0] — visual 10-stamp grid with fill animation, auto-redeem prompt at 10
- [ ] **Points history** [P1] — paginated list, filter by earned/redeemed/expired

---

## 6. Rewards & Spin Wheel

### Animated Spin Wheel [P0]
- [ ] `(modals)/spin.tsx` — fullscreen animated wheel using `react-native-reanimated`
- [ ] 6 segments: Free Coffee, -20% Off, Free Mug, +50 Pts, Spin Again, -10% Off
- [ ] Weighted probability (server determines result, animation is cosmetic)
- [ ] Haptic feedback on spin and result, prize reveal celebration
- [ ] "Spin Again" grants immediate extra spin

### Spin Economy [P0]
- [ ] 1 free spin daily, resets midnight
- [ ] Extra spins: purchase=+1, 7-day streak=+1, referral=+3
- [ ] Countdown timer to next free spin

### Rewards Catalogue [P0]
- [ ] Tier rewards with progress bars, redeem button when sufficient points
- [ ] Redeem confirmation dialog

### Reward Wallet [P1]
- [ ] Active rewards (spin prizes, tier rewards, offers) with expiry dates
- [ ] Apply reward at checkout

---

## 7. Subscriptions

- [ ] **Plans screen** [P1] — `(modals)/subscription.tsx`, detailed comparison (Starter €19, Daily €29, VIP €49)
- [ ] **Purchase** [P1] — `react-native-purchases` (RevenueCat), confirmation + activation
- [ ] **Status** [P1] — profile shows plan + renewal date, home shows quota remaining, auto-apply at checkout

---

## 8. Social Features

- [ ] **Referral system** [P1] — personal link `cvet.cafe/r/{username}`, deep link via `expo-linking`, native share sheet, tracking (friend=free coffee, referrer=+100pts+3spins, 5th purchase bonus)
- [ ] **Social sharing** [P2] — share achievements (tier upgrades, streaks), shareable stamp card image

---

## 9. Notifications

### Push Setup [P1]
- [ ] `expo-notifications`, register push token, handle tap deep links, permission request screen

### Notification Types [P1]
- [ ] Order status: "Your order is ready!"
- [ ] Streak nudge: "Don't break your 5-day streak!"
- [ ] Win-back (7 days inactive): "We miss you! Free coffee waiting"
- [ ] Birthday voucher: "+30 bonus pts"
- [ ] VIP threshold: "Only 50 pts from Gold!"
- [ ] Daily spin reminder, happy hour alerts
- [ ] Respect quiet hours (10PM-8AM)

### In-App Center [P2]
- [ ] Bell icon with unread badge, notification list, swipe to dismiss

### Preferences [P1]
- [ ] Toggle per category, quiet hours config, frequency caps

---

## 10. Polish & Performance

### Animations [P1]
- [ ] Points counter increment (Reanimated), stamp fill (scale + opacity), tier confetti (`react-native-confetti-cannon`)
- [ ] Card press feedback, tab transitions, skeleton loading screens

### Haptic Feedback [P1]
- [ ] `expo-haptics` — light on press, medium on spin, heavy on reward claim, configurable in settings

### Offline Support [P2]
- [ ] Cache menu locally, show cached data with "offline" banner, queue orders for reconnect

### Performance [P1]
- [ ] `FlashList` for all lists, memoize renders, `expo-image` caching, granular Zustand selectors

### Accessibility [P1]
- [ ] `accessibilityLabel` + `accessibilityRole` on all interactive elements, Dynamic Type support, WCAG AA contrast

### Testing [P1]
- [ ] Unit tests for stores + shared utils (Jest), component tests (RNTL), E2E (Detox) for: login → browse → cart → checkout

### Error Handling [P0]
- [ ] Global error boundary, API error toasts, form validation, retry mechanisms

---

## Implementation Sequence

| Phase | Duration | Scope |
|-------|----------|-------|
| **1** | Week 1-2 | Core Infrastructure (1.1-1.7), Auth (2), Error Handling (10.7) |
| **2** | Week 3-4 | Home Screen live data (3), Menu + Cart (4.1-4.3), Loyalty engine (5.1-5.4) |
| **3** | Week 5-6 | Checkout + Order Tracking (4.4-4.6), Spin Wheel animation (6.1-6.3), QR Code (3.2) |
| **4** | Week 7-8 | Subscriptions (7), Referrals (8.1), Notifications (9.1-9.2), Daily Offers (3.6) |
| **5** | Week 9-10 | Polish (10.1-10.5), Testing (10.6), Reward Wallet (6.4), Order History (4.7), Notification Prefs (9.3-9.4) |

---

## Dependencies to Add

```json
{
  "expo-secure-store": "~14.0.0",
  "expo-haptics": "~14.0.0",
  "expo-notifications": "~0.29.0",
  "expo-brightness": "~13.0.0",
  "expo-sharing": "~13.0.0",
  "expo-image": "~2.0.0",
  "@react-native-async-storage/async-storage": "2.1.0",
  "@shopify/flash-list": "1.7.3",
  "react-native-qrcode-svg": "^6.3.0",
  "react-native-svg": "~15.8.0",
  "react-native-confetti-cannon": "^1.5.2"
}
```

---

## Target File Structure

```
apps/customer/
  app/
    _layout.tsx                   (root layout with auth check)
    (auth)/
      _layout.tsx
      login.tsx
      register.tsx
      forgot-password.tsx
    (tabs)/
      _layout.tsx                 (bottom tabs)
      index.tsx (Home)
      menu.tsx
      order.tsx
      rewards.tsx
      profile.tsx
    (modals)/
      qr.tsx
      spin.tsx
      item-detail.tsx
      checkout.tsx
      subscription.tsx
      referral.tsx
  api/
    client.ts, auth.ts, menu.ts, orders.ts, loyalty.ts, user.ts, notifications.ts
  stores/
    useAuthStore.ts, useUserStore.ts, useCartStore.ts, useOrderStore.ts, useRewardsStore.ts, useNotificationStore.ts
  components/
    CVETCard.tsx, CVETBadge.tsx, CVETButton.tsx, PointsChip.tsx, SectionHeader.tsx
    EmptyState.tsx, SkeletonLoader.tsx, SpinWheel.tsx, StampGrid.tsx
    StreakBanner.tsx, QRCodeDisplay.tsx, ErrorBoundary.tsx
  theme/
    tokens.ts, ThemeProvider.tsx
  utils/
    time.ts, points.ts
```
