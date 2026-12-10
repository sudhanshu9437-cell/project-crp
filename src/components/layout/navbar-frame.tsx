"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { heroPaths } from "@/config/navigation";
import { cn } from "@/lib/utils";

// How far the page scrolls before the navbar over the hero turns solid.
const SCROLL_THRESHOLD = 24;

// The navbar's <header>. On pages with a full-bleed hero it is `fixed` over the
// hero and, while the page is at the top, sets `data-over-hero`, which turns on
// the `on-hero` styles (transparent, white text) for everything inside. Once the
// page scrolls, the attribute goes away and the navbar is solid white.
// Other pages use `sticky`, so the navbar keeps its place in the layout.
// Hero pages are decided from the URL (not a CSS :has check) because Next keeps
// recently visited pages hidden in the DOM, where their hero would still match.
export function NavbarFrame({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const heroPage = heroPaths.includes(pathname);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > SCROLL_THRESHOLD);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const overHero = heroPage && !scrolled;

  return (
    <header
      data-over-hero={overHero ? "" : undefined}
      className={cn(
        heroPage ? "fixed inset-x-0 top-0" : "sticky top-0",
        className
      )}
    >
      {children}
    </header>
  );
}
