"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./cart-provider";

type HeadlineIcon = "pizza" | "sandwich" | "fries" | "wrap" | "pasta" | "steak" | "burger" | "bbq";

type HeadlineItem = {
  name: string;
  icon: HeadlineIcon;
};

const headlineItems: HeadlineItem[] = [
  { name: "Pizza", icon: "pizza" },
  { name: "Sandwiches", icon: "sandwich" },
  { name: "Fries", icon: "fries" },
  { name: "Wraps", icon: "wrap" },
  { name: "Pasta", icon: "pasta" },
  { name: "Steaks", icon: "steak" },
  { name: "Burgers", icon: "burger" },
  { name: "BBQ", icon: "bbq" },
];

const BRAND_LOGO_SRC = "/ChatGPT Image Apr 16, 2026, 02_30_45 AM.png";

const navLinkClass =
  "relative px-0.5 py-1 text-[0.78rem] font-semibold uppercase tracking-[0.06em] text-[var(--foreground)] transition-colors duration-200 after:pointer-events-none after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:rounded-full after:bg-[#b8672c] after:transition-transform after:duration-200 hover:text-[#b8672c] hover:after:scale-x-100 motion-reduce:transition-none motion-reduce:after:transition-none motion-reduce:hover:after:scale-x-0";

function HeadlineFoodIcon({ icon }: { icon: HeadlineIcon }) {
  switch (icon) {
    case "pizza":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M12 3 3 20h18L12 3Z" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <circle cx="11" cy="12" r="1" fill="currentColor" />
          <circle cx="14.5" cy="14.2" r="1" fill="currentColor" />
          <circle cx="9" cy="15.3" r="1" fill="currentColor" />
        </svg>
      );
    case "sandwich":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <rect x="4" y="6" width="16" height="4" rx="1.5" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <path d="M4 12h16v6H4z" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <path d="M7 10v2m5-2v2m5-2v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "fries":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M7 4v6m3-6v6m3-6v6m3-6v6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M5 10h14l-1.7 9H6.7L5 10Z" stroke="currentColor" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case "wrap":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="m6 5 12 7-6 7-6-7Z" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <path d="M9 10h6m-5 3h4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case "pasta":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M4 14c1.7 0 1.7-2 3.4-2s1.7 2 3.3 2 1.7-2 3.4-2 1.7 2 3.3 2 1.7-2 3.4-2"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          />
          <path
            d="M4 17c1.7 0 1.7-2 3.4-2s1.7 2 3.3 2 1.7-2 3.4-2 1.7 2 3.3 2 1.7-2 3.4-2"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
            strokeLinecap="round"
          />
        </svg>
      );
    case "steak":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path
            d="M14.5 5c-3.9 0-8.2 2.8-8.2 7.2 0 3.8 3.1 6.3 6.5 6.3 3.6 0 6.9-2.5 6.9-6.7S17.7 5 14.5 5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="none"
          />
          <circle cx="12" cy="12" r="1.6" stroke="currentColor" strokeWidth="1.4" fill="none" />
        </svg>
      );
    case "burger":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M5 10a7 4 0 0 1 14 0H5Z" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <path d="M4 13h16M6 16h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M6 16v2h12v-2" stroke="currentColor" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case "bbq":
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M6 7h12l-2.2 7.5H8.2L6 7Z" stroke="currentColor" strokeWidth="1.6" fill="none" />
          <path d="M10 14.5v3.5m4-3.5v3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M7.5 19h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
  }
}

export function CartIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M6 7h15l-1.5 9.2a2 2 0 0 1-2 1.8H8.5a2 2 0 0 1-2-1.7L5 4H3"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="10" cy="20" r="1.25" fill="currentColor" />
      <circle cx="17" cy="20" r="1.25" fill="currentColor" />
    </svg>
  );
}

export default function SiteNavbar() {
  const { cartCount, openCart } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={[
        "fixed top-0 left-0 z-50 w-full overflow-visible border-b border-[rgba(191,115,55,0.2)] bg-[rgba(255,241,220,0.92)] shadow-[0_8px_28px_rgba(191,115,55,0.08)] transition-[background-color,border-color,backdrop-filter,box-shadow] duration-300 ease-out",
        isScrolled
          ? "border-[rgba(191,115,55,0.32)] bg-[rgba(255,223,179,0.88)] shadow-[0_10px_26px_rgba(163,98,49,0.17)] backdrop-blur-[14px]"
          : "",
      ].join(" ")}
    >
      <div
        className="relative h-[var(--headline-height)] w-full overflow-hidden border-b border-[rgba(146,77,69,0.35)] bg-gradient-to-r from-[#f8ebd8] via-[#f2dec1] via-40% to-[#f6e7d1] text-[#8a4f32] after:pointer-events-none after:absolute after:inset-0 after:bg-[linear-gradient(90deg,rgba(248,235,216,0.92)_0%,transparent_18%,transparent_82%,rgba(246,231,209,0.92)_100%)]"
        aria-label="Featured categories marquee"
      >
        <div className="flex h-full w-max animate-[headlineSlide_38s_linear_infinite] items-center gap-[1.4rem] whitespace-nowrap px-[1.1rem] will-change-transform motion-reduce:animate-none">
          {[...headlineItems, ...headlineItems].map((item, index) => (
            <span className="inline-flex items-center gap-[0.44rem] text-[0.72rem] font-bold uppercase tracking-[0.08em]" key={`${item.name}-${index}`}>
              <span className="inline-grid size-[1.1rem] place-items-center [&_svg]:h-full [&_svg]:w-full" aria-hidden="true">
                <HeadlineFoodIcon icon={item.icon} />
              </span>
              {item.name}
            </span>
          ))}
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[var(--nav-height)] w-[min(1160px,92vw)] max-[700px]:w-[min(1160px,94vw)] items-center overflow-visible">
        <Link
          className="relative z-10 inline-flex shrink-0 items-center overflow-visible text-[var(--foreground)]"
          href="/#home"
          aria-label="O'ley and Thusoo home"
        >
          <Image
            src={encodeURI(BRAND_LOGO_SRC)}
            alt=""
            width={400}
            height={140}
            priority
            className="block h-8 w-auto max-w-[min(260px,46vw)] origin-left scale-[1.38] object-contain object-left sm:h-9 sm:max-w-[min(300px,48vw)] sm:scale-[1.42] min-[981px]:h-9 min-[981px]:max-w-[min(340px,40vw)] min-[981px]:scale-[1.48]"
            sizes="(max-width: 700px) 260px, 380px"
          />
        </Link>

        <nav
          className="absolute left-1/2 top-1/2 hidden min-[981px]:flex -translate-x-1/2 -translate-y-1/2 items-center gap-7"
          aria-label="Primary"
        >
          <a href="/#full-menu" className={navLinkClass}>
            Menu
          </a>
          <a href="/#contact" className={navLinkClass}>
            Contact
          </a>
        </nav>

        <div className="ml-auto shrink-0 max-[700px]:hidden">
          <button
            type="button"
            className="relative inline-flex items-center justify-center gap-2 rounded-full border border-[var(--masala-gold)] bg-[var(--sizzle-orange)] px-2.5 py-2 text-[var(--foreground)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(232,98,26,0.32)] motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none min-[981px]:px-3.5 min-[981px]:py-2.5"
            onClick={openCart}
            aria-label="Open cart"
          >
            <span className="relative inline-flex shrink-0 items-center justify-center">
              <CartIcon className="block size-[1.4rem] min-[981px]:size-[1.45rem]" />
              {cartCount > 0 ? (
                <span className="absolute -right-1.5 -top-1 grid min-h-[1.35rem] min-w-[1.35rem] place-items-center rounded-full bg-[var(--flame-red)] px-1 text-[0.68rem] font-bold leading-none text-[var(--cream)] shadow-[0_2px_6px_rgba(74,47,31,0.35)]">
                  {cartCount}
                </span>
              ) : null}
            </span>
            <span className="hidden min-[981px]:inline text-[0.82rem] font-semibold uppercase tracking-[0.06em]">
              Cart
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
