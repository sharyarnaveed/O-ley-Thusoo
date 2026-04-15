import type { CartEntry } from "./cart-types";

export type CustomerInfo = {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  notes: string;
};

export type OrderRecord = {
  id: string;
  createdAt: string;
  customer: CustomerInfo;
  payment: "cod" | "card";
  items: CartEntry[];
  total: number;
};

export const ORDER_STORAGE_KEY = "oley-last-order";
