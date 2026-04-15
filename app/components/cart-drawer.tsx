"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useCart } from "./cart-provider";

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartTotal,
    updateCartQty,
    isCartOpen,
    closeCart,
  } = useCart();

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isCartOpen]);

  return (
    <>
      <div
        className={`cart-overlay ${isCartOpen ? "show" : ""}`}
        onClick={closeCart}
        aria-hidden={!isCartOpen}
      />
      <aside
        className={`cart-drawer ${isCartOpen ? "open" : ""}`}
        aria-label="Shopping cart"
        aria-hidden={!isCartOpen}
      >
        <header className="cart-head">
          <h3>Your Cart</h3>
          <button type="button" onClick={closeCart} className="cart-close-btn">
            Close
          </button>
        </header>

        <div className="cart-body">
          <div className="cart-list-panel">
            {cart.map((entry, idx) => (
              <article
                key={`${entry.name}-${entry.sizeLabel ?? ""}-${idx}`}
                className="cart-item"
              >
                <div className="cart-item-copy">
                  <h4>
                    {entry.name}
                    {entry.sizeLabel ? (
                      <span className="cart-item-size">({entry.sizeLabel})</span>
                    ) : null}
                  </h4>
                  <p className="cart-item-unit">PKR {entry.price.toLocaleString()} each</p>
                  <p className="cart-item-line">
                    PKR {(entry.price * entry.quantity).toLocaleString()}
                  </p>
                </div>
                <div className="qty-controls" aria-label="Quantity">
                  <button
                    type="button"
                    onClick={() => updateCartQty(idx, -1)}
                    aria-label={`Decrease ${entry.name}`}
                  >
                    −
                  </button>
                  <span>{entry.quantity}</span>
                  <button
                    type="button"
                    onClick={() => updateCartQty(idx, 1)}
                    aria-label={`Increase ${entry.name}`}
                  >
                    +
                  </button>
                </div>
              </article>
            ))}

            {cartCount === 0 ? (
              <p className="empty-cart">
                No items yet. Add something warm and wonderful from the menu.
              </p>
            ) : null}
          </div>
        </div>

        <footer className="cart-foot">
          <div className="cart-total-row">
            <span>Total</span>
            <strong>PKR {cartTotal.toLocaleString()}</strong>
          </div>
          {cartCount > 0 ? (
            <Link
              href="/checkout"
              className="cart-checkout-link"
              onClick={closeCart}
            >
              Checkout
            </Link>
          ) : (
            <button type="button" className="cart-checkout-btn" disabled>
              Checkout
            </button>
          )}
        </footer>
      </aside>
    </>
  );
}
