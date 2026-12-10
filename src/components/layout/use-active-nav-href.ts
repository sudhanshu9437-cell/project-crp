"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import { navLinks } from "@/config/navigation";
import type { NavLink } from "@/types/navigation";

// Section ids the navbar links to on the home page ("/#themes" -> "themes").
const homeSectionIds = navLinks
  .flatMap((link) => [link, ...(link.children ?? [])])
  .filter((link) => link.href.startsWith("/#"))
  .map((link) => link.href.slice(2));

// Which navbar href matches where the user is: the current page, or on the home
// page the linked section being read ("/#themes", "/#dates"), else "/".
export function useActiveNavHref(): string {
  const pathname = usePathname();
  const [section, setSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    let frame = 0;
    const update = () => {
      frame = 0;
      // A section is current once its top passes 40% down the screen.
      const line = window.innerHeight * 0.4;
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      let current: string | null = null;
      for (const id of homeSectionIds) {
        const rect = document.getElementById(id)?.getBoundingClientRect();
        if (!rect) continue;
        const reached = atBottom
          ? rect.top < window.innerHeight
          : rect.top <= line;
        if (reached && (atBottom || rect.bottom > line)) current = id;
      }
      setSection(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  if (pathname === "/" && section) return `/#${section}`;
  return pathname;
}

// A link is active if it, or one of its dropdown children, is the active href.
export function isNavLinkActive(link: NavLink, activeHref: string): boolean {
  return (
    link.href === activeHref ||
    (link.children?.some((child) => child.href === activeHref) ?? false)
  );
}
