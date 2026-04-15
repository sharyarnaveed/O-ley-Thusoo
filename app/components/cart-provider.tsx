"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { CartEntry } from "../lib/cart-types";
import { CART_STORAGE_KEY } from "../lib/cart-types";
import type { MenuItemData } from "../lib/menu-types";
import { getStartingPrice, PIZZA_SIZES } from "../lib/menu-types";

type CartContextValue = {
  cart: CartEntry[];
  cartCount: number;
  cartTotal: number;
  addToCart: (
    item: MenuItemData,
    quantity: number,
    sizeIndex?: number,
    categoryName?: string,
  ) => void;
  updateCartQty: (index: number, delta: number) => void;
  removeCartEntry: (index: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(CART_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as CartEntry[];
        if (Array.isArray(parsed)) setCart(parsed);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      sessionStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* ignore */
    }
  }, [cart, hydrated]);

  const cartCount = useMemo(() => cart.reduce((sum, e) => sum + e.quantity, 0), [cart]);
  const cartTotal = useMemo(
    () => cart.reduce((sum, e) => sum + e.price * e.quantity, 0),
    [cart],
  );

  const addToCart = useCallback(
    (item: MenuItemData, quantity: number, sizeIndex?: number, categoryName?: string) => {
      const price =
        sizeIndex !== undefined && Array.isArray(item.price)
          ? item.price[sizeIndex]
          : getStartingPrice(item.price);
      const sizeLabel = sizeIndex !== undefined ? PIZZA_SIZES[sizeIndex] : undefined;
      const cartKey = `${item.name}${sizeLabel ? `-${sizeLabel}` : ""}`;

      setCart((prev) => {
        const existing = prev.findIndex(
          (e) => `${e.name}${e.sizeLabel ? `-${e.sizeLabel}` : ""}` === cartKey,
        );
        if (existing >= 0) {
          const next = [...prev];
          next[existing] = {
            ...next[existing],
            quantity: next[existing].quantity + quantity,
          };
          return next;
        }
        return [
          ...prev,
          {
            name: item.name,
            categoryName: categoryName ?? "",
            price,
            sizeLabel,
            quantity,
          },
        ];
      });
      setIsCartOpen(true);
    },
    [],
  );

  const updateCartQty = useCallback((index: number, delta: number) => {
    setCart((prev) => {
      const next = [...prev];
      const newQty = next[index].quantity + delta;
      if (newQty <= 0) {
        next.splice(index, 1);
      } else {
        next[index] = { ...next[index], quantity: newQty };
      }
      return next;
    });
  }, []);

  const removeCartEntry = useCallback((index: number) => {
    setCart((prev) => {
      if (index < 0 || index >= prev.length) return prev;
      const next = [...prev];
      next.splice(index, 1);
      return next;
    });
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      cartTotal,
      addToCart,
      updateCartQty,
      removeCartEntry,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
    }),
    [
      cart,
      cartCount,
      cartTotal,
      addToCart,
      updateCartQty,
      removeCartEntry,
      clearCart,
      isCartOpen,
      openCart,
      closeCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
