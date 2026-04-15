"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import Image from "next/image";
import {
  type MenuItemData,
  formatPriceRange,
  getCategoryImage,
  isPopular,
  PIZZA_SIZES,
} from "../lib/menu-types";
import { useCart } from "./cart-provider";

type ItemDetailModalProps = {
  item: MenuItemData | null;
  categoryName: string;
  onClose: () => void;
  onAddToCart: (
    item: MenuItemData,
    quantity: number,
    sizeIndex?: number,
    categoryName?: string,
  ) => void;
};

export default function ItemDetailModal({
  item,
  categoryName,
  onClose,
  onAddToCart,
}: ItemDetailModalProps) {
  const { cart, removeCartEntry } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(0);
  const [isClosing, setIsClosing] = useState(false);
  /** Mobile sheet: start off-screen so CSS can animate in (avoids instant flash). */
  const [mobileEntered, setMobileEntered] = useState(false);

  const hasSizes = item ? Array.isArray(item.price) : false;

  const cartLineIndex = useMemo(() => {
    if (!item) return -1;
    const sizeLabel = hasSizes ? PIZZA_SIZES[selectedSize] : undefined;
    const key = `${item.name}${sizeLabel ? `-${sizeLabel}` : ""}`;
    return cart.findIndex(
      (e) => `${e.name}${e.sizeLabel ? `-${e.sizeLabel}` : ""}` === key,
    );
  }, [item, hasSizes, selectedSize, cart]);

  const inCartQty = cartLineIndex >= 0 ? cart[cartLineIndex].quantity : 0;

  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSelectedSize(0);
      setIsClosing(false);
      setMobileEntered(false);
      document.body.style.overflow = "hidden";
    } else {
      /* Closing clears `item` after the slide-out; without this, `mobileEntered`
         stayed true so the next open painted already-open (no bottom animation). */
      setMobileEntered(false);
      setIsClosing(false);
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [item]);

  useEffect(() => {
    if (!item) return;
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => setMobileEntered(true));
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [item]);

  const handleClose = useCallback(() => {
    setIsClosing(true);
    const isMobile =
      typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;
    const ms = isMobile ? 520 : 300;
    window.setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, ms);
  }, [onClose]);

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [item, handleClose]);

  if (!item) return null;

  const handleRemoveFromCart = () => {
    if (cartLineIndex >= 0) removeCartEntry(cartLineIndex);
  };

  const currentPrice = hasSizes
    ? (item.price as number[])[selectedSize]
    : (item.price as number);
  const totalPrice = currentPrice * quantity;
  const popular = isPopular(item.name);

  return (
    <>
      {/* Desktop Modal */}
      <div className="hidden md:block">
        <div
          className={[
            "fixed inset-0 z-[70] bg-black/40 backdrop-blur-sm transition-opacity duration-280",
            isClosing ? "opacity-0" : "opacity-100",
          ].join(" ")}
          onClick={handleClose}
        />
        <div
          className={[
            "fixed inset-0 z-[75] flex items-center justify-center p-6 transition-all duration-280",
            isClosing ? "scale-95 opacity-0" : "scale-100 opacity-100",
          ].join(" ")}
        >
          <div
            className="relative flex w-full max-w-2xl overflow-hidden rounded-3xl border border-[var(--masala-gold)]/30 bg-[#fff7ea] shadow-[0_32px_80px_rgba(74,47,31,0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full bg-[#fff7ea]/80 text-[var(--dough)] backdrop-blur-sm transition-all duration-200 hover:bg-[var(--flame-red)] hover:text-white"
              aria-label="Close"
            >
              <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="relative w-[45%] shrink-0">
              <Image
                src={getCategoryImage(categoryName)}
                alt={item.name}
                fill
                className="object-cover"
                sizes="360px"
              />
              {popular && (
                <div className="absolute left-4 top-4 rounded-full bg-[var(--flame-red)] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white shadow-md">
                  Best Seller
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex-1">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--masala-gold)]">
                  {categoryName}
                </p>
                <h2 className="mt-1 font-[var(--font-display)] text-2xl font-bold text-[var(--cream)]">
                  {item.name}
                </h2>

                {hasSizes && (
                  <div className="mt-4">
                    <p className="mb-2 text-[0.75rem] font-semibold uppercase tracking-wider text-[var(--dough)]">
                      Select Size
                    </p>
                    <div className="flex gap-2">
                      {PIZZA_SIZES.map((size, i) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(i)}
                          className={[
                            "rounded-xl border px-4 py-2 text-sm font-semibold transition-all duration-200",
                            selectedSize === i
                              ? "border-[var(--sizzle-orange)] bg-[var(--sizzle-orange)] text-white shadow-[0_4px_12px_rgba(232,98,26,0.25)]"
                              : "border-[var(--masala-gold)]/30 bg-[#ffe7c7] text-[var(--dough)] hover:border-[var(--masala-gold)]",
                          ].join(" ")}
                        >
                          <span className="block">{size}</span>
                          <span className="mt-0.5 block text-[0.7rem] opacity-80">
                            PKR {(item.price as number[])[i].toLocaleString()}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {!hasSizes && (
                  <p className="mt-3 text-lg font-bold text-[var(--sizzle-orange)]">
                    {formatPriceRange(item.price)}
                  </p>
                )}

                <div className="mt-5">
                  <p className="mb-2 text-[0.75rem] font-semibold uppercase tracking-wider text-[var(--dough)]">
                    Quantity
                  </p>
                  <div className="inline-flex items-center gap-3 rounded-xl border border-[var(--masala-gold)]/30 bg-[#ffe7c7] px-1 py-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={quantity <= 1}
                      className="grid size-9 place-items-center rounded-lg text-lg font-bold text-[var(--dough)] transition-colors hover:bg-[#ffd8a8] disabled:opacity-30"
                    >
                      −
                    </button>
                    <span className="min-w-[2rem] text-center text-lg font-bold text-[var(--cream)]">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      className="grid size-9 place-items-center rounded-lg text-lg font-bold text-[var(--dough)] transition-colors hover:bg-[#ffd8a8]"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-[var(--masala-gold)]/20 pt-5">
                <div>
                  <p className="text-[0.7rem] text-[var(--dough)]">Total</p>
                  <p className="text-xl font-bold text-[var(--sizzle-orange)]">
                    PKR {totalPrice.toLocaleString()}
                  </p>
                  {inCartQty > 0 ? (
                    <p className="mt-1 text-[0.7rem] font-medium text-[var(--dough)]">
                      {inCartQty} in cart
                    </p>
                  ) : null}
                </div>
                <div className="flex min-w-0 flex-1 flex-wrap items-center justify-end gap-2">
                  {cartLineIndex >= 0 ? (
                    <button
                      type="button"
                      onClick={handleRemoveFromCart}
                      className="inline-flex items-center gap-1.5 rounded-full border-2 border-[var(--flame-red)]/50 bg-transparent px-4 py-3 text-sm font-bold uppercase tracking-wider text-[var(--flame-red)] transition-all duration-200 hover:bg-[var(--flame-red)] hover:text-white"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <svg className="size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14ZM10 11v6M14 11v6" />
                      </svg>
                      Remove
                    </button>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(item, quantity, hasSizes ? selectedSize : undefined, categoryName);
                      handleClose();
                    }}
                    className="min-w-[8rem] flex-1 rounded-full bg-[var(--sizzle-orange)] py-3 text-sm font-bold uppercase tracking-wider text-white shadow-[0_6px_20px_rgba(232,98,26,0.3)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_28px_rgba(232,98,26,0.4)] active:translate-y-0"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Sheet — enter/exit: slow ease, no flash on open */}
      <div className="block md:hidden">
        <div
          className={[
            "fixed inset-0 z-[70] bg-black/45 backdrop-blur-[3px] transition-[opacity,backdrop-filter] duration-500 ease-out motion-reduce:transition-none",
            mobileEntered && !isClosing ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
          ].join(" ")}
          onClick={handleClose}
          aria-hidden={!mobileEntered || isClosing}
        />
        <div
          className={[
            "fixed inset-x-0 bottom-0 z-[75] will-change-transform transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:duration-150 motion-reduce:transition-none",
            mobileEntered && !isClosing ? "translate-y-0" : "translate-y-[108%]",
          ].join(" ")}
        >
          <div
            className="relative max-h-[92vh] overflow-y-auto rounded-t-3xl border-t border-[var(--masala-gold)]/30 bg-[#fff7ea] shadow-[0_-16px_60px_rgba(74,47,31,0.25)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between bg-[#fff7ea]/95 px-5 pb-2 pt-4 backdrop-blur-sm">
              <div className="mx-auto h-1 w-10 rounded-full bg-[var(--masala-gold)]/30" />
              <button
                type="button"
                onClick={handleClose}
                className="absolute right-4 top-3 grid size-9 place-items-center rounded-full bg-[#ffe7c7] text-[var(--dough)] transition-all hover:bg-[var(--flame-red)] hover:text-white"
                aria-label="Close"
              >
                <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M18 6 6 18M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="relative mx-4 mt-2 aspect-[16/10] overflow-hidden rounded-2xl">
              <Image
                src={getCategoryImage(categoryName)}
                alt={item.name}
                fill
                className="object-cover"
                sizes="100vw"
              />
              {popular && (
                <div className="absolute left-3 top-3 rounded-full bg-[var(--flame-red)] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-white shadow-md">
                  Best Seller
                </div>
              )}
            </div>

            <div className="px-5 pb-6 pt-4">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-[var(--masala-gold)]">
                {categoryName}
              </p>
              <h2 className="mt-1 text-xl font-bold text-[var(--cream)]">
                {item.name}
              </h2>

              {hasSizes && (
                <div className="mt-4">
                  <p className="mb-2 text-[0.75rem] font-semibold uppercase tracking-wider text-[var(--dough)]">
                    Select Size
                  </p>
                  <div className="flex gap-2">
                    {PIZZA_SIZES.map((size, i) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(i)}
                        className={[
                          "flex-1 rounded-xl border py-2.5 text-center text-sm font-semibold transition-all duration-200",
                          selectedSize === i
                            ? "border-[var(--sizzle-orange)] bg-[var(--sizzle-orange)] text-white shadow-[0_4px_12px_rgba(232,98,26,0.25)]"
                            : "border-[var(--masala-gold)]/30 bg-[#ffe7c7] text-[var(--dough)] hover:border-[var(--masala-gold)]",
                        ].join(" ")}
                      >
                        <span className="block">{size}</span>
                        <span className="mt-0.5 block text-[0.65rem] opacity-80">
                          PKR {(item.price as number[])[i].toLocaleString()}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {!hasSizes && (
                <p className="mt-2 text-lg font-bold text-[var(--sizzle-orange)]">
                  {formatPriceRange(item.price)}
                </p>
              )}

              <div className="mt-5">
                <p className="mb-2 text-[0.75rem] font-semibold uppercase tracking-wider text-[var(--dough)]">
                  Quantity
                </p>
                <div className="inline-flex items-center gap-3 rounded-xl border border-[var(--masala-gold)]/30 bg-[#ffe7c7] px-1 py-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    className="grid size-9 place-items-center rounded-lg text-lg font-bold text-[var(--dough)] transition-colors hover:bg-[#ffd8a8] disabled:opacity-30"
                  >
                    −
                  </button>
                  <span className="min-w-[2rem] text-center text-lg font-bold text-[var(--cream)]">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    className="grid size-9 place-items-center rounded-lg text-lg font-bold text-[var(--dough)] transition-colors hover:bg-[#ffd8a8]"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 border-t border-[var(--masala-gold)]/20 pt-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="shrink-0">
                    <p className="text-[0.7rem] text-[var(--dough)]">Total</p>
                    <p className="text-xl font-bold text-[var(--sizzle-orange)]">
                      PKR {totalPrice.toLocaleString()}
                    </p>
                    {inCartQty > 0 ? (
                      <p className="mt-1 text-[0.7rem] font-medium text-[var(--dough)]">
                        {inCartQty} in cart
                      </p>
                    ) : null}
                  </div>
                  {cartLineIndex >= 0 ? (
                    <button
                      type="button"
                      onClick={handleRemoveFromCart}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-full border-2 border-[var(--flame-red)]/50 px-3 py-2 text-xs font-bold uppercase tracking-wider text-[var(--flame-red)] transition-all duration-200 hover:bg-[var(--flame-red)] hover:text-white"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <svg className="size-3.5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                        <path d="M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6h14ZM10 11v6M14 11v6" />
                      </svg>
                      Remove
                    </button>
                  ) : null}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(item, quantity, hasSizes ? selectedSize : undefined, categoryName);
                    handleClose();
                  }}
                  className="w-full rounded-full bg-[var(--sizzle-orange)] py-3.5 text-sm font-bold uppercase tracking-wider text-white shadow-[0_6px_20px_rgba(232,98,26,0.3)] transition-all duration-200 active:scale-[0.98]"
                >
                  Add to Cart — PKR {totalPrice.toLocaleString()}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
