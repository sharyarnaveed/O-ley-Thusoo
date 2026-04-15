import { animate } from "animejs";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let hasRegisteredPlugin = false;

function ensureScrollTrigger() {
  if (typeof window === "undefined" || hasRegisteredPlugin) {
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  hasRegisteredPlugin = true;
}

export function animateCtaPulse(element: HTMLElement | null) {
  if (!element || typeof window === "undefined") {
    return () => {};
  }

  const pulse = animate(element, {
    boxShadow: [
      "0 0 0 rgba(245,166,35,0.25)",
      "0 0 32px rgba(245,166,35,0.78)",
    ],
    scale: [1, 1.02],
    direction: "alternate",
    loop: true,
    duration: 1400,
    ease: "inOutSine",
  });

  return () => pulse.pause();
}

export function initScrollAnimations() {
  if (typeof window === "undefined") {
    return () => {};
  }

  ensureScrollTrigger();

  const revealElements = gsap.utils.toArray<HTMLElement>(".reveal");
  const tweens: gsap.core.Tween[] = [];

  revealElements.forEach((element, index) => {
    const tween = gsap.fromTo(
      element,
      {
        opacity: 0,
        y: 48,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        delay: index * 0.03,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 84%",
          once: true,
        },
      },
    );

    tweens.push(tween);
  });

  const dealMotion = gsap.to(".deal-banner", {
    boxShadow: "0 18px 40px rgba(245, 166, 35, 0.28)",
    scale: 1.01,
    yoyo: true,
    ease: "sine.inOut",
    repeat: -1,
    duration: 1.6,
    stagger: 0.2,
  });

  return () => {
    tweens.forEach((tween) => tween.kill());
    dealMotion.kill();
    ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
  };
}
