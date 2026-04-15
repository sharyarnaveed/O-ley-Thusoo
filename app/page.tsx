"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import SiteNavbar from "./components/site-navbar";
import { RestaurantHero } from "./components/restaurant-hero";
import MenuSection from "./components/menu-section";
import { animateCtaPulse, initScrollAnimations } from "./lib/animations";
import { useCart } from "./components/cart-provider";
import type { MenuData } from "./lib/menu-types";
import menuJson from "../public/food.json";

const menuData = menuJson as MenuData;

const LOADER_LOGO_SRC = "/ChatGPT Image Apr 16, 2026, 02_30_45 AM.png";

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);
  const { addToCart } = useCart();
  const ctaRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const loaderTimer = window.setTimeout(() => setIsLoading(false), 1100);
    return () => window.clearTimeout(loaderTimer);
  }, []);

  useEffect(() => {
    const stopPulse = animateCtaPulse(ctaRef.current);
    const stopScroll = initScrollAnimations();

    return () => {
      stopPulse();
      stopScroll();
    };
  }, []);

  const scrollToMenu = () => {
    document.getElementById("full-menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="site-shell">
      <div
        className={`loader-screen ${isLoading ? "show" : "hide"}`}
        aria-hidden={!isLoading}
        role="status"
        aria-live="polite"
        aria-busy={isLoading}
      >
        <div className="loader-screen__wash" aria-hidden />
        <div className="loader-screen__inner">
          <div className="loader-screen__logo-ring">
            <Image
              src={LOADER_LOGO_SRC}
              alt=""
              width={200}
              height={78}
              className="loader-screen__logo"
              priority
            />
          </div>
          <p className="loader-screen__brand">O&apos;ley &amp; Thusoo</p>
          <p className="loader-screen__line">Desi + Fast food</p>
          <div className="loader-screen__track" aria-hidden>
            <span className="loader-screen__bar" />
          </div>
        </div>
        {isLoading ? <span className="sr-only">Loading the menu</span> : null}
      </div>

      <SiteNavbar />

      <main>
        <RestaurantHero primaryCtaRef={ctaRef} onOrderNow={scrollToMenu} onViewMenu={scrollToMenu} />

        <MenuSection data={menuData} onAddToCart={addToCart} />
      </main>

      <footer className="site-footer" id="contact">
        <div className="site-container footer-inner">
          <div className="footer-brand">
            <div className="footer-logo-wrap">
              <Image
                src="/ChatGPT Image Apr 16, 2026, 02_30_45 AM.png"
                alt="O'ley and Thusoo"
                width={720}
                height={280}
                className="footer-logo-img"
                sizes="(max-width: 768px) 88vw, 22rem"
              />
            </div>
            <p className="footer-tagline">Desi + Fast food under one roof</p>
            <p className="footer-location">Islamabad Faisal town</p>
          </div>

          <div className="footer-actions">
            <a
              className="footer-insta"
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="OLEY × THUSOO on Instagram"
            >
              <svg className="footer-insta-icon" viewBox="0 0 24 24" aria-hidden>
                <path
                  fill="currentColor"
                  d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 11-2.881.001 1.44 1.44 0 011.881-1.385z"
                />
              </svg>
            </a>
          </div>
        </div>
      </footer>

    </div>
  );
}
