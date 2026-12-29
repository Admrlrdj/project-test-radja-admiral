"use client";

import { useEffect, useState } from "react";

interface BannerProps {
  title: string;
  subtitle: string;
  imageUrl: string;
  imageAlt: string;
}

export default function Banner({
  title,
  subtitle,
  imageUrl,
  imageAlt,
}: BannerProps) {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        setScrollY(Math.min(window.scrollY, 480));
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const imageOffset = scrollY * 0.32;
  const textOffset = scrollY * 0.14;
  const textOpacity = Math.max(1 - scrollY / 380, 0.15);

  return (
    // Diagonal bottom edge uses CSS clip-path so any raw rectangular CMS image retains the slant.
    <section
      aria-label={title}
      className="relative h-[300px] w-full overflow-hidden bg-neutral-900 pt-16 [clip-path:polygon(0_0,100%_0,100%_84%,0_100%)] sm:h-[400px] sm:pt-18 sm:[clip-path:polygon(0_0,100%_0,100%_76%,0_100%)]"
    >
      {/* Hero image loads eagerly with high priority so CMS URLs render without client delay. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageUrl}
        alt={imageAlt}
        width={1600}
        height={900}
        fetchPriority="high"
        decoding="async"
        style={{ transform: `translate3d(0, ${imageOffset}px, 0) scale(1.12)` }}
        className="absolute inset-0 h-full w-full object-cover will-change-transform"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-neutral-950/60 via-neutral-950/45 to-neutral-950/65"
      />

      <div
        style={{
          transform: `translate3d(0, ${textOffset}px, 0)`,
          opacity: textOpacity,
        }}
        className="relative z-10 flex h-full flex-col items-center justify-center px-4 pb-10 text-center text-white will-change-transform sm:pb-14"
      >
        <h1 className="text-[clamp(2rem,5vw,3rem)] font-bold tracking-tight">
          {title}
        </h1>
        <p className="mt-2 max-w-xl text-sm text-white/95 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
