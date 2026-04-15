"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import SiteNavbar from "../components/site-navbar";
import type { OrderRecord } from "../lib/order-types";
import { ORDER_STORAGE_KEY } from "../lib/order-types";

export default function ThankYouPage() {
  const [order, setOrder] = useState<OrderRecord | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(ORDER_STORAGE_KEY);
      if (!raw) {
        setOrder(null);
        return;
      }
      const parsed = JSON.parse(raw) as OrderRecord;
      if (
        parsed &&
        typeof parsed.id === "string" &&
        Array.isArray(parsed.items) &&
        typeof parsed.total === "number"
      ) {
        setOrder(parsed);
      } else {
        setOrder(null);
      }
    } catch {
      setOrder(null);
    } finally {
      setHydrated(true);
    }
  }, []);

  if (!hydrated) {
    return (
      <div className="thankyou-flow">
        <SiteNavbar />
        <main className="thankyou-main thankyou-main--loading">
          <div className="thankyou-loader" aria-hidden />
          <p>Loading your confirmation…</p>
        </main>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="thankyou-flow">
        <SiteNavbar />
        <main className="thankyou-main">
          <div className="thankyou-card thankyou-card--simple">
            <h1 className="thankyou-title">Nothing to show yet</h1>
            <p className="thankyou-muted">
              We couldn&apos;t find a recent order in this browser session.
            </p>
            <Link href="/" className="thankyou-cta">
              Return home
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const created = new Date(order.createdAt);

  return (
    <div className="thankyou-flow">
      <SiteNavbar />

      <main className="thankyou-main">
        <div className="thankyou-hero">
          <p className="thankyou-kicker">You&apos;re all set</p>
          <h1 className="thankyou-display">Thank you</h1>
          <p className="thankyou-sub">
            {order.customer.fullName ? (
              <>
                <span className="thankyou-name">{order.customer.fullName}</span>, your order is
                in.
              </>
            ) : (
              <>Your order is in.</>
            )}
          </p>
        </div>

        <div className="thankyou-card">
          <div className="thankyou-meta">
            <div>
              <span className="thankyou-meta-label">Order</span>
              <span className="thankyou-meta-value">{order.id}</span>
            </div>
            <div>
              <span className="thankyou-meta-label">Placed</span>
              <span className="thankyou-meta-value">
                {Number.isNaN(created.getTime())
                  ? "—"
                  : created.toLocaleString(undefined, {
                      dateStyle: "medium",
                      timeStyle: "short",
                    })}
              </span>
            </div>
            <div>
              <span className="thankyou-meta-label">Payment</span>
              <span className="thankyou-meta-value">
                {order.payment === "cod" ? "Cash on delivery" : "Card on delivery"}
              </span>
            </div>
          </div>

          <div className="thankyou-divider" />

          <h2 className="thankyou-section-title">Items</h2>
          <ul className="thankyou-items">
            {order.items.map((item, index) => (
              <li key={`${item.name}-${item.sizeLabel ?? ""}-${index}`}>
                <div>
                  <span className="thankyou-item-name">
                    {item.name}
                    {item.sizeLabel ? (
                      <span className="thankyou-item-size"> ({item.sizeLabel})</span>
                    ) : null}
                  </span>
                  <span className="thankyou-item-qty">×{item.quantity}</span>
                </div>
                <span className="thankyou-item-price">
                  PKR {(item.price * item.quantity).toLocaleString()}
                </span>
              </li>
            ))}
          </ul>

          <div className="thankyou-total-row">
            <span>Total</span>
            <strong>PKR {order.total.toLocaleString()}</strong>
          </div>

          {order.customer.address ? (
            <>
              <div className="thankyou-divider" />
              <h2 className="thankyou-section-title">Delivery</h2>
              <p className="thankyou-address">{order.customer.address}</p>
            </>
          ) : null}

          {order.customer.notes ? (
            <p className="thankyou-notes">
              <span className="thankyou-notes-label">Notes</span>
              {order.customer.notes}
            </p>
          ) : null}
        </div>

        <div className="thankyou-actions">
          <Link href="/" className="thankyou-cta">
            Back to menu
          </Link>
          <Link href="/#contact" className="thankyou-cta thankyou-cta--ghost">
            Contact us
          </Link>
        </div>
      </main>
    </div>
  );
}
