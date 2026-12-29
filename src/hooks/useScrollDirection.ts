"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollState {
  isVisible: boolean;
  isAtTop: boolean;
}

const HIDE_OFFSET = 80;
const SCROLL_DELTA = 8;

export function useScrollDirection(): ScrollState {
  const [state, setState] = useState<ScrollState>({
    isVisible: true,
    isAtTop: true,
  });
  const lastScrollY = useRef(0);

  useEffect(() => {
    let ticking = false;

    const updateScrollState = () => {
      const currentY = Math.max(window.scrollY, 0);
      const isAtTop = currentY <= 10;
      const delta = currentY - lastScrollY.current;

      setState((prev) => {
        if (isAtTop) {
          return prev.isVisible && prev.isAtTop
            ? prev
            : { isVisible: true, isAtTop: true };
        }

        if (Math.abs(delta) < SCROLL_DELTA) {
          return prev.isAtTop ? { ...prev, isAtTop: false } : prev;
        }

        const isVisible = delta < 0 || currentY < HIDE_OFFSET;
        if (prev.isVisible === isVisible && !prev.isAtTop) {
          return prev;
        }

        return { isVisible, isAtTop: false };
      });

      lastScrollY.current = currentY;
      ticking = false;
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(updateScrollState);
    };

    lastScrollY.current = window.scrollY;
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return state;
}
