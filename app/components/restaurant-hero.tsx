"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const HERO_BG =
  "https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1920";
const HERO_FLOAT =
  "https://images.pexels.com/photos/1639557/pexels-photo-1639557.jpeg?auto=compress&cs=tinysrgb&w=900";

export type RestaurantHeroProps = {
  primaryCtaRef?: React.RefObject<HTMLButtonElement | null>;
  onOrderNow: () => void;
  onViewMenu: () => void;
};

export function RestaurantHero({ primaryCtaRef, onOrderNow, onViewMenu }: RestaurantHeroProps) {
  const [ready, setReady] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const id = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const handleHeroMediaMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 6;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * -6;
    setTilt({ x, y });
  };

  const handleHeroMediaLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section
      className="relative isolate flex w-full flex-col overflow-hidden rounded-b-[clamp(1.25rem,3vw,2rem)] pt-[calc(var(--headline-height)+var(--nav-height)+env(safe-area-inset-top,0px)+0.85rem)] pb-6 shadow-[0_30px_80px_rgba(16,8,5,0.35)] max-lg:max-h-[min(56dvh,26rem)] sm:pt-[calc(var(--headline-height)+var(--nav-height)+env(safe-area-inset-top,0px)+1rem)] lg:max-h-[60vh] lg:min-h-[55vh] lg:pb-0 lg:pt-[calc(var(--headline-height)+var(--nav-height)+env(safe-area-inset-top,0px)+0.65rem)] xl:min-h-[57vh]"
      aria-labelledby="hero-heading"
      id="home"
    >
      <div className="pointer-events-none absolute inset-0 -z-10">
        <Image
          src={HERO_BG}
          alt=""
          fill
          priority
          className="scale-[1.09] object-cover object-center blur-[2.5px]"
          sizes="100vw"
          style={{
            transform: `translate3d(${tilt.x * 0.45}px, ${tilt.y * 0.45}px, 0) scale(1.09)`,
            transition: "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0f0805]/92 via-[#27150d]/78 via-45% to-[#7a4428]/48"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_86%_68%_at_74%_18%,rgba(255,153,73,0.24),transparent_58%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_60%_48%_at_20%_78%,rgba(189,64,43,0.16),transparent_65%)]"
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_120%_90%_at_50%_45%,transparent_52%,rgba(0,0,0,0.34)_100%)]"
          aria-hidden
        />
        <div
          className="absolute left-[-18%] top-[18%] h-[260px] w-[260px] rounded-full bg-orange-500/18 blur-3xl sm:h-[320px] sm:w-[320px]"
          aria-hidden
        />
        <div
          className="absolute right-[8%] top-[12%] h-[220px] w-[220px] rounded-full bg-amber-300/12 blur-3xl sm:h-[280px] sm:w-[280px]"
          aria-hidden
        />
        <div
          className="absolute inset-0 opacity-[0.08] mix-blend-soft-light [background-image:radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.8)_1px,transparent_0)] [background-size:3px_3px]"
          aria-hidden
        />
      </div>

      <div className="site-container relative flex min-h-0 w-full flex-1 items-start py-3 sm:py-4 md:py-6 lg:items-center lg:py-7">
        <div className="grid min-h-0 w-full items-start gap-3.5 sm:gap-5 md:gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 xl:gap-14">
          <div className="flex flex-col justify-center max-lg:justify-start">
            <p
              className={`m-0 text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-amber-100/85 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:text-[0.72rem] ${
                ready ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
              style={{ transitionDelay: ready ? "140ms" : "0ms" }}
            >
              Abbottabad · since day one
            </p>

            <h1
              id="hero-heading"
              className={`mt-1.5 max-w-[14ch] font-[var(--font-display)] text-[clamp(1.72rem,6.2vw,3.75rem)] font-extrabold leading-[1.02] tracking-[0.018em] text-white drop-shadow-[0_6px_28px_rgba(0,0,0,0.5)] transition-all duration-[820ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:mt-2.5 sm:max-w-[16ch] lg:mt-3 lg:text-[clamp(2.05rem,5.4vw,3.75rem)] ${
                ready ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
              }`}
              style={{ transitionDelay: ready ? "180ms" : "0ms" }}
            >
              O&apos;ley &amp;{" "}
              <span className="bg-gradient-to-r from-[#ffd17b] via-[#ffad4a] to-[#ef7a2f] bg-clip-text text-transparent">
                Thusoo
              </span>
            </h1>

            <p
              className={`mt-2 max-w-[37ch] text-[0.88rem] font-medium leading-snug text-[#ffe2ca]/88 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none sm:mt-3 sm:text-[0.95rem] lg:mt-4 lg:text-[1.03rem] lg:leading-relaxed ${
                ready ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
              style={{ transitionDelay: ready ? "240ms" : "0ms" }}
            >
              Flame-kissed comfort food, plated with calm confidence — delivery that still feels like dining out.
            </p>

            <div
              className={`mt-4 flex w-full max-w-md flex-col items-stretch gap-3 sm:mt-5 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 lg:mt-7 lg:gap-4 ${
                ready ? "" : "pointer-events-none"
              }`}
            >
              <button
                ref={primaryCtaRef}
                type="button"
                onClick={onOrderNow}
                className={`group relative min-h-[2.75rem] w-full overflow-hidden rounded-full bg-gradient-to-r from-[#ff9f3a] via-[#ff8b2f] to-[#f6c357] px-5 py-2.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[#3f2516] shadow-[0_14px_34px_rgba(255,140,43,0.42)] transition-[transform,box-shadow,filter] duration-300 hover:-translate-y-0.5 hover:scale-[1.03] hover:brightness-[1.04] hover:shadow-[0_18px_44px_rgba(255,140,43,0.56)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-100 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:scale-100 sm:min-h-0 sm:w-auto sm:px-6 sm:py-3 sm:text-[0.76rem] lg:px-7 lg:py-3.5 lg:text-[0.8rem] ${
                  ready ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-95 opacity-0"
                }`}
                style={{
                  transitionProperty: "transform, box-shadow, filter, opacity",
                  transitionDuration: "520ms",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: ready ? "260ms" : "0ms",
                }}
              >
                <span
                  className="pointer-events-none absolute inset-y-0 left-[-55%] w-[40%] rotate-12 bg-gradient-to-r from-transparent via-white/45 to-transparent opacity-0 transition-all duration-700 group-hover:left-[125%] group-hover:opacity-100"
                  aria-hidden
                />
                Order now
              </button>
              <button
                type="button"
                onClick={onViewMenu}
                className={`min-h-[2.75rem] w-full rounded-full border border-white/35 bg-white/10 px-5 py-2.5 text-[0.72rem] font-bold uppercase tracking-[0.12em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] backdrop-blur-md transition-[transform,background-color,border-color,box-shadow] duration-300 hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/18 hover:shadow-[0_8px_24px_rgba(4,4,4,0.24)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-200 active:translate-y-0 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:min-h-0 sm:w-auto sm:px-6 sm:py-3 sm:text-[0.76rem] lg:px-7 lg:py-3.5 lg:text-[0.8rem] ${
                  ready ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
                }`}
                style={{
                  transitionDuration: "520ms",
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: ready ? "320ms" : "0ms",
                }}
              >
                View menu
              </button>
            </div>
          </div>

          <div
            className={`relative mx-auto flex w-full max-w-[min(100%,380px)] justify-center lg:mx-0 lg:max-w-none lg:justify-end ${
              ready ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
            } transition-all duration-[880ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none`}
            style={{ transitionDelay: ready ? "180ms" : "0ms" }}
          >
            <div
              className="motion-safe:animate-[hero-float_6s_ease-in-out_infinite] relative aspect-square w-[min(62vw,188px)] sm:w-[min(54vw,260px)] md:w-[min(48vw,340px)] lg:w-[min(42vw,400px)]"
              style={{ perspective: "1200px" }}
              onMouseMove={handleHeroMediaMove}
              onMouseLeave={handleHeroMediaLeave}
            >
              <div
                className="pointer-events-none absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(255,164,71,0.48)_0%,rgba(255,132,38,0.18)_42%,transparent_74%)] blur-2xl"
                aria-hidden
              />
              <div
                className="absolute inset-[10%] rounded-[2rem] border border-white/20 bg-white/10 shadow-[0_34px_64px_rgba(14,7,5,0.48),0_14px_30px_rgba(255,145,61,0.18)] backdrop-blur-lg"
                aria-hidden
                style={{
                  transform: `rotateY(${tilt.x * 0.6}deg) rotateX(${tilt.y * 0.6}deg)`,
                  transition: "transform 320ms cubic-bezier(0.22, 1, 0.36, 1)",
                }}
              />
              <div
                className="relative z-[1] flex h-full items-center justify-center p-[12%] transition-transform duration-300 ease-out sm:p-[11%]"
                style={{
                  transform: `translate3d(${tilt.x * 0.65}px, ${tilt.y * 0.65}px, 0) rotateY(${tilt.x}deg) rotateX(${tilt.y}deg)`,
                }}
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-[1.65rem] shadow-[0_26px_64px_rgba(0,0,0,0.5),0_10px_24px_rgba(255,154,65,0.22)] ring-2 ring-white/20">
                  <Image
                    src={HERO_FLOAT}
                    alt="Signature dish — flame-seared burger with premium garnish"
                    width={720}
                    height={720}
                    priority
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-[1.05] motion-reduce:transition-none motion-reduce:hover:scale-100"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a0d08]/55 via-transparent to-transparent"
                    aria-hidden
                  />
                  <span className="pointer-events-none absolute right-3 top-3 rounded-full border border-[#ffd7a0]/60 bg-[#1c1009]/65 px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] text-amber-100 shadow-[0_8px_22px_rgba(0,0,0,0.35)] backdrop-blur-md sm:right-4 sm:top-4 sm:text-[0.64rem]">
                    🔥 Popular
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}
