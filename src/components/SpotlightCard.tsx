"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "article" | "div";
}

export default function SpotlightCard({
  children,
  className = "",
  id,
  as = "article",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const sharedClass = `spotlight-card relative overflow-hidden ${className}`;
  const inner = (
    <>
      <div aria-hidden="true" className="spotlight-surface" />
      <div aria-hidden="true" className="spotlight-border" />
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </>
  );

  if (as === "div") {
    return (
      <div ref={ref} id={id} onMouseMove={handleMouseMove} className={sharedClass}>
        {inner}
      </div>
    );
  }

  return (
    <article ref={ref} id={id} onMouseMove={handleMouseMove} className={sharedClass}>
      {inner}
    </article>
  );
}
