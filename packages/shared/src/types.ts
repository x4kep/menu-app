export type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  available: boolean;
  allergens?: string[];
};

export type MenuCategory = {
  id: string;
  name: string;
  description?: string;
  sortOrder: number;
};

export type LoyaltyProgram = {
  id: string;
  name: string;
  type: "points" | "stamps" | "tier";
  active: boolean;
  rules: LoyaltyRule[];
};

export type LoyaltyRule = {
  id: string;
  action: string;
  pointsEarned: number;
  condition?: string;
};

export type LoyaltyReward = {
  id: string;
  name: string;
  description: string;
  pointsCost: number;
  available: boolean;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  loyaltyPoints: number;
  tier: "bronze" | "silver" | "gold" | "platinum";
  joinedAt: string;
};

export type Order = {
  id: string;
  customerId: string;
  items: OrderItem[];
  total: number;
  status: "pending" | "preparing" | "ready" | "completed" | "cancelled";
  createdAt: string;
  loyaltyPointsEarned: number;
};

export type OrderItem = {
  menuItemId: string;
  name: string;
  quantity: number;
  price: number;
  notes?: string;
};

export type Restaurant = {
  id: string;
  name: string;
  description: string;
  address: string;
  phone: string;
  hours: BusinessHours[];
  logo?: string;
};

export type BusinessHours = {
  day: string;
  open: string;
  close: string;
  closed: boolean;
};
