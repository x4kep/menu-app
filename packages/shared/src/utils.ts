import { POINTS_PER_DOLLAR, LOYALTY_TIERS } from "./constants";

export function calculateLoyaltyPoints(orderTotal: number): number {
  return Math.floor(orderTotal * POINTS_PER_DOLLAR);
}

export function getLoyaltyTier(points: number) {
  if (points >= LOYALTY_TIERS.PLATINUM.minPoints) return LOYALTY_TIERS.PLATINUM;
  if (points >= LOYALTY_TIERS.GOLD.minPoints) return LOYALTY_TIERS.GOLD;
  if (points >= LOYALTY_TIERS.SILVER.minPoints) return LOYALTY_TIERS.SILVER;
  return LOYALTY_TIERS.BRONZE;
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
