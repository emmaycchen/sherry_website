"use client";

import { useEffect, useState, type ReactNode } from "react";

type StickyHeaderProps = {
  children: ReactNode;
};

// Smaller movements are ignored so the header does not flicker.
const minDistance = 8;

export function StickyHeader({ children }: StickyHeaderProps) {
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    // Clamped so the bounce at the ends of the page on iOS is not a direction.
    const getScrollY = () =>
      Math.max(
        0,
        Math.min(window.scrollY, root.scrollHeight - window.innerHeight),
      );
    let lastScrollY = getScrollY();

    const handleScroll = () => {
      const scrollY = getScrollY();
      // The page is moving itself (see holdEdge in ServiceAccordion).
      if (root.dataset.holdingScroll !== undefined) {
        lastScrollY = scrollY;
        return;
      }

      const distance = scrollY - lastScrollY;
      if (scrollY > 0 && Math.abs(distance) < minDistance) return;
      lastScrollY = scrollY;
      setIsHidden(scrollY > 0 && distance > 0);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Stays visible while the mobile menu is open or a link has keyboard focus.
  return (
    <header
      className={`sticky top-0 z-50 bg-primary transition-transform duration-300 has-focus-visible:translate-y-0 has-aria-expanded:translate-y-0 motion-reduce:transition-none ${isHidden ? "-translate-y-full" : "translate-y-0"}`}
    >
      {children}
    </header>
  );
}
