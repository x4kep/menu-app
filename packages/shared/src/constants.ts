export const APP_NAME = "MenuApp";

export const ORDER_STATUS = {
  PENDING: "pending",
  PREPARING: "preparing",
  READY: "ready",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
} as const;

export const LOYALTY_TIERS = {
  BRONZE: { name: "Bronze", minPoints: 0, discount: 0 },
  SILVER: { name: "Silver", minPoints: 500, discount: 5 },
  GOLD: { name: "Gold", minPoints: 1500, discount: 10 },
  PLATINUM: { name: "Platinum", minPoints: 5000, discount: 15 },
} as const;

export const POINTS_PER_DOLLAR = 1;

export const ALLERGENS = [
  "Gluten",
  "Dairy",
  "Nuts",
  "Eggs",
  "Soy",
  "Fish",
  "Shellfish",
  "Sesame",
] as const;
