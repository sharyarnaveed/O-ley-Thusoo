"use client";

import type { ReactNode } from "react";
import { CartProvider } from "./cart-provider";
import CartDrawer from "./cart-drawer";
import MobileCartFab from "./mobile-cart-fab";

export default function AppCartShell({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      {children}
      <CartDrawer />
      <MobileCartFab />
    </CartProvider>
  );
}
