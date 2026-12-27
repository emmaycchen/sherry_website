"use client";

import { cancelFrame, frame } from "motion/react";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { ServiceItem, type Service } from "@/components/home/ServiceItem";

type ServiceAccordionProps = {
  services: Service[];
};

type Edge = "top" | "bottom";

// Scrolling down, an item opens when its top passes the middle of the screen.
// Near the end of the page the line drops, so the last item can still reach it.
function getDownLine() {
  const viewport = window.innerHeight;
  const remaining =
    document.documentElement.scrollHeight - viewport - window.scrollY;
  return Math.max(viewport / 2, viewport - remaining);
}

// Scrolling up, the line sits a little lower so that small back-and-forth
// movements do not keep switching items.
function getUpLine() {
  return getDownLine() + window.innerHeight * 0.1;
}

// Keeps one edge of an element still on screen while the items around it resize.
function holdEdge(
  element: HTMLElement,
  edge: Edge,
  onScrollBy: (distance: number) => void,
) {
  const root = document.documentElement;
  const getPagePosition = () =>
    element.getBoundingClientRect()[edge] + window.scrollY;
  let position = getPagePosition();

  const compensate = () => {
    const nextPosition = getPagePosition();
    const shift = nextPosition - position;
    position = nextPosition;
    if (shift === 0) return;

    const before = window.scrollY;
    window.scrollBy({ top: shift, behavior: "instant" });
    onScrollBy(window.scrollY - before);
  };

  // The browser's own scroll anchoring would compensate a second time.
  root.style.overflowAnchor = "none";
  // Tells StickyHeader that these scrolls do not come from the visitor.
  root.dataset.holdingScroll = "";
  frame.postRender(compensate, true);

  return () => {
    cancelFrame(compensate);
    root.style.overflowAnchor = "";
    delete root.dataset.holdingScroll;
  };
}

export function ServiceAccordion({ services }: ServiceAccordionProps) {
  const [openName, setOpenName] = useState<string | null>(null);
  const items = useRef(new Map<string, HTMLDivElement>());
  const pastLine = useRef(new Set<string>());
  const pending = useRef(new Set<string>());
  const opening = useRef<string | null>(null);
  const releaseEdge = useRef<(() => void) | null>(null);
  // Scrolling down only opens items after this one, scrolling up only before it.
  const currentIndex = useRef(-1);
  const lastScrollY = useRef(0);
  const isScrollingUp = useRef(false);

  const getRect = (index: number) =>
    items.current.get(services[index]?.name)?.getBoundingClientRect();

  const updatePastLine = (queueNewItems: boolean) => {
    const line = getDownLine();

    for (const [name, element] of items.current) {
      if (element.getBoundingClientRect().top > line) {
        pastLine.current.delete(name);
        pending.current.delete(name);
      } else if (!pastLine.current.has(name)) {
        pastLine.current.add(name);
        if (queueNewItems) pending.current.add(name);
      }
    }
  };

  const open = (index: number, heldEdge: Edge) => {
    const { name } = services[index];
    const element = items.current.get(name);
    if (!element) return;

    currentIndex.current = index;
    pending.current.delete(name);
    // Already open, so there is no animation to wait for.
    if (name === openName) return;

    releaseEdge.current?.();
    releaseEdge.current = holdEdge(element, heldEdge, (distance) => {
      lastScrollY.current += distance;
    });
    opening.current = name;
    setOpenName(name);
  };

  const openNext = () => {
    for (const [index, { name }] of services.entries()) {
      if (opening.current) return;
      if (!pending.current.has(name)) continue;

      const isAboveScreen = (getRect(index)?.bottom ?? 0) <= 0;
      if (index <= currentIndex.current || isAboveScreen) {
        pending.current.delete(name);
      } else {
        open(index, "top");
      }
    }
  };

  const openPrevious = () => {
    if (opening.current) return;

    const line = getUpLine();
    const target = services.findLastIndex((_, index) => {
      const rect = getRect(index);
      return rect !== undefined && rect.top <= line;
    });
    if (target === -1 || (getRect(target)?.bottom ?? 0) <= 0) return;

    const current = currentIndex.current;
    // After a jump past the list, the current item can be far above the screen.
    const isCurrentAboveScreen =
      current === -1 || (getRect(current)?.bottom ?? 0) <= 0;
    if (target < current || (target !== current && isCurrentAboveScreen)) {
      open(target, "bottom");
    }
  };

  const openForDirection = () => {
    if (isScrollingUp.current) openPrevious();
    else openNext();
  };

  const handleScroll = useEffectEvent(() => {
    const distance = window.scrollY - lastScrollY.current;
    lastScrollY.current = window.scrollY;
    // Ignores the sub-pixel leftovers of our own scroll compensation.
    if (Math.abs(distance) >= 1) isScrollingUp.current = distance < 0;

    // Start over once the whole list is back below the screen.
    if ((getRect(0)?.top ?? 0) > window.innerHeight) currentIndex.current = -1;

    if (isScrollingUp.current) pending.current.clear();
    updatePastLine(!isScrollingUp.current);
    openForDirection();
  });

  useEffect(() => {
    const onScroll = () => handleScroll();
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      releaseEdge.current?.();
    };
  }, []);

  const handleSettled = (name: string) => {
    if (opening.current === name) {
      opening.current = null;
      releaseEdge.current?.();
      releaseEdge.current = null;
    }
    // Items moved by the animation, not by scrolling, should not open.
    updatePastLine(false);
    openForDirection();
  };

  const handleToggle = (index: number) => {
    pending.current.clear();
    // Keeps an earlier upward scroll from switching items after the click.
    isScrollingUp.current = false;
    if (services[index].name === openName) setOpenName(null);
    else open(index, "top");
  };

  return services.map((service, index) => {
    const { name } = service;

    return (
      <ServiceItem
        key={name}
        ref={(element) => {
          if (element) items.current.set(name, element);
          else items.current.delete(name);
        }}
        service={service}
        isOpen={name === openName}
        onToggle={() => handleToggle(index)}
        onSettled={() => handleSettled(name)}
      />
    );
  });
}
