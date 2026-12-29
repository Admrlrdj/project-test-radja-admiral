"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useScrollDirection } from "@/hooks/useScrollDirection";

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Ideas", href: "/ideas" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
] as const;

export default function Header() {
  const pathname = usePathname();
  const { isVisible, isAtTop } = useScrollDirection();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const visibilityClass =
    isVisible || mobileMenuOpen ? "translate-y-0" : "-translate-y-full";
  const surfaceClass = isAtTop
    ? "bg-[#FF6600]"
    : "bg-[#FF6600]/85 backdrop-blur-sm shadow-md";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${visibilityClass} ${surfaceClass}`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-18 lg:px-8">
        <Link
          href="/ideas"
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex min-h-[44px] items-center rounded-md px-1 focus-visible:outline-white"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/suitmedia-white.png"
            alt="Suitmedia"
            width={120}
            height={48}
            fetchPriority="high"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`border-b-[3px] py-2 text-sm transition-colors focus-visible:outline-white ${
                  isActive
                    ? "border-white font-bold text-white"
                    : "border-transparent font-medium text-white/90 hover:border-white/50 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <button
          ref={toggleBtnRef}
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          className="inline-flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-md border border-white/30 px-3 text-sm font-semibold text-white transition-colors hover:bg-white/15 active:bg-white/25 focus-visible:outline-white md:hidden"
        >
          <span>{mobileMenuOpen ? "Close" : "Menu"}</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            strokeLinecap="round"
            className="h-5 w-5"
          >
            {mobileMenuOpen ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/20 bg-[#D95300] px-4 py-3 shadow-lg md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex min-h-[44px] items-center rounded-md border-s-4 px-3 text-sm transition-colors focus-visible:outline-white ${
                      isActive
                        ? "border-white bg-white/20 font-bold text-white"
                        : "border-transparent font-medium text-white/95 hover:bg-white/10 active:bg-white/20"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
