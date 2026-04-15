"use client";

import { useRef } from "react";

const orbitItems = ["Burger", "Pizza", "Wrap", "Chaat", "BBQ", "Fries"];

export default function HeroOrbit() {
  const shellRef = useRef<HTMLDivElement | null>(null);

  const onMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const shell = shellRef.current;
    if (!shell) {
      return;
    }

    const bounds = shell.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 14;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * -14;

    shell.style.setProperty("--orbit-x", `${x.toFixed(2)}deg`);
    shell.style.setProperty("--orbit-y", `${y.toFixed(2)}deg`);
  };

  const onLeave = () => {
    const shell = shellRef.current;
    if (!shell) {
      return;
    }

    shell.style.setProperty("--orbit-x", "0deg");
    shell.style.setProperty("--orbit-y", "0deg");
  };

  return (
    <div className="hero-orbit-shell" ref={shellRef} onMouseMove={onMove} onMouseLeave={onLeave}>
      <div className="hero-orbit-core">
        <span>O&apos;ley</span>
        <strong>Live Kitchen</strong>
      </div>

      <div className="hero-orbit-ring">
        {orbitItems.map((item, index) => (
          <span key={item} className={`hero-orbit-node hero-orbit-node-${index + 1}`}>
            {item}
          </span>
        ))}
      </div>

      <div className="hero-orbit-grid" aria-hidden />
    </div>
  );
}
