"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import SiteNavbar from "../components/site-navbar";
import { useCart } from "../components/cart-provider";
import type { OrderRecord } from "../lib/order-types";
import { ORDER_STORAGE_KEY } from "../lib/order-types";

function shortOrderId() {
  return `OL-${Date.now().toString(36).toUpperCase().slice(-6)}`;
}

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useCart();
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [payment, setPayment] = useState<OrderRecord["payment"]>("cod");
  const [submitting, setSubmitting] = useState(false);

  const isEmpty = cart.length === 0;

  const linePreview = useMemo(
    () =>
      cart.map((e) => ({
        key: `${e.name}-${e.sizeLabel ?? ""}`,
        label: e.sizeLabel ? `${e.name} (${e.sizeLabel})` : e.name,
        qty: e.quantity,
        sub: e.price * e.quantity,
      })),
    [cart],
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isEmpty || submitting) return;
    setSubmitting(true);

    const order: OrderRecord = {
      id: shortOrderId(),
      createdAt: new Date().toISOString(),
      customer: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        address: address.trim(),
        notes: notes.trim(),
      },
      payment,
      items: cart.map((c) => ({ ...c })),
      total: cartTotal,
    };

    try {
      sessionStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(order));
    } catch {
      /* ignore */
    }
    clearCart();
    router.push("/thank-you");
  };

  return (
    <div className="checkout-flow">
      <SiteNavbar />

      <main className="checkout-main">
        <div className="site-container checkout-inner">
          <header className="checkout-page-head">
            <Link href="/" className="checkout-back">
              ← Back to home
            </Link>
            <p className="checkout-kicker">Almost there</p>
            <h1>Checkout</h1>
            <p className="checkout-lead">
              Share your details and we&apos;ll have everything ready for pickup or delivery.
            </p>
          </header>

          {isEmpty ? (
            <div className="checkout-empty-panel">
              <p>Your cart is empty.</p>
              <Link href="/#full-menu" className="checkout-primary-btn">
                Browse the menu
              </Link>
            </div>
          ) : (
            <div className="checkout-grid">
              <form className="checkout-form" onSubmit={handleSubmit}>
                <section className="checkout-fieldset">
                  <h2>Contact</h2>
                  <div className="checkout-fields">
                    <label className="checkout-label">
                      Full name
                      <input
                        name="fullName"
                        className="checkout-input"
                        value={fullName}
                        onChange={(ev) => setFullName(ev.target.value)}
                        required
                        autoComplete="name"
                        placeholder="e.g. Ayesha Khan"
                      />
                    </label>
                    <label className="checkout-label">
                      Phone
                      <input
                        name="phone"
                        className="checkout-input"
                        value={phone}
                        onChange={(ev) => setPhone(ev.target.value)}
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        placeholder="03xx — — — — —"
                      />
                    </label>
                    <label className="checkout-label">
                      Email <span className="checkout-optional">(optional)</span>
                      <input
                        name="email"
                        type="email"
                        className="checkout-input"
                        value={email}
                        onChange={(ev) => setEmail(ev.target.value)}
                        autoComplete="email"
                        placeholder="you@example.com"
                      />
                    </label>
                  </div>
                </section>

                <section className="checkout-fieldset">
                  <h2>Delivery</h2>
                  <label className="checkout-label">
                    Address
                    <textarea
                      name="address"
                      className="checkout-textarea"
                      value={address}
                      onChange={(ev) => setAddress(ev.target.value)}
                      required
                      rows={3}
                      placeholder="Street, area, landmark — Abbottabad"
                    />
                  </label>
                  <label className="checkout-label">
                    Order notes <span className="checkout-optional">(optional)</span>
                    <textarea
                      name="notes"
                      className="checkout-textarea"
                      value={notes}
                      onChange={(ev) => setNotes(ev.target.value)}
                      rows={2}
                      placeholder="Allergies, spice level, gate code…"
                    />
                  </label>
                </section>

                <section className="checkout-fieldset">
                  <h2>Payment</h2>
                  <div className="checkout-radio-group" role="radiogroup" aria-label="Payment method">
                    <label className="checkout-radio">
                      <input
                        type="radio"
                        name="payment"
                        checked={payment === "cod"}
                        onChange={() => setPayment("cod")}
                      />
                      <span>Cash on delivery</span>
                    </label>
                    <label className="checkout-radio">
                      <input
                        type="radio"
                        name="payment"
                        checked={payment === "card"}
                        onChange={() => setPayment("card")}
                      />
                      <span>Card on delivery</span>
                    </label>
                  </div>
                </section>

                <button type="submit" className="checkout-submit-btn" disabled={submitting}>
                  {submitting ? "Placing order…" : "Place order"}
                </button>
              </form>

              <aside className="checkout-summary" aria-label="Order summary">
                <h2>Your order</h2>
                <div className="checkout-summary-panel">
                  <ul className="checkout-summary-list">
                    {linePreview.map((line) => (
                      <li key={line.key}>
                        <div>
                          <span className="checkout-summary-name">{line.label}</span>
                          <span className="checkout-summary-qty">×{line.qty}</span>
                        </div>
                        <span className="checkout-summary-price">
                          PKR {line.sub.toLocaleString()}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="checkout-summary-total">
                    <span>Total</span>
                    <strong>PKR {cartTotal.toLocaleString()}</strong>
                  </div>
                </div>
                <p className="checkout-summary-hint">
                  You&apos;ll see a confirmation on the next screen. For now this is a demo flow —
                  no real charge is made.
                </p>
              </aside>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
