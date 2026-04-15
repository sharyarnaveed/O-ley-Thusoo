"use client";

import { CartIcon } from "./site-navbar";
import { useCart } from "./cart-provider";

export default function MobileCartFab() {
  const { cartCount, openCart } = useCart();

  return (
    <button
      type="button"
      className="mobile-cart-fab"
      onClick={openCart}
      aria-label="Open cart"
    >
      <CartIcon className="block size-[1.45rem]" />
      {cartCount > 0 ? (
        <span className="mobile-cart-fab-badge">{cartCount}</span>
      ) : null}
    </button>
  );
}
