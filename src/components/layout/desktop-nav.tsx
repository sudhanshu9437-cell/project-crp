"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import {
  isNavLinkActive,
  useActiveNavHref,
} from "@/components/layout/use-active-nav-href";
import { navLinks } from "@/config/navigation";
import { cn } from "@/lib/utils";

const linkClass =
  "hover:text-primary on-hero:text-[#F5DEC6] on-hero:hover:text-[#F3C69F] text-sm font-medium whitespace-nowrap text-gray-700 transition-colors 2xl:text-base";

// The link for the current page/section keeps its hover colour.
const activeLinkClass = "text-primary on-hero:text-[#F3C69F]";

export function DesktopNav() {
  const activeHref = useActiveNavHref();

  return (
    <nav className="hidden items-center gap-4 xl:flex 2xl:gap-6">
      {navLinks.map((link) => {
        const active = isNavLinkActive(link, activeHref);

        return link.children ? (
          // Opens on hover, or when the link is focused with the keyboard.
          <div key={link.href} className="group/dropdown relative">
            <Link
              href={link.href}
              className={cn(
                linkClass,
                "flex items-center gap-1",
                active && activeLinkClass
              )}
            >
              {link.label}
              <ChevronDown className="size-3.5 transition-transform duration-200 group-focus-within/dropdown:rotate-180 group-hover/dropdown:rotate-180" />
            </Link>
            <div className="invisible absolute top-full left-1/2 z-50 -translate-x-1/2 translate-y-1 pt-3 opacity-0 transition-all duration-200 group-focus-within/dropdown:visible group-focus-within/dropdown:translate-y-0 group-focus-within/dropdown:opacity-100 group-hover/dropdown:visible group-hover/dropdown:translate-y-0 group-hover/dropdown:opacity-100">
              <ul className="min-w-48 overflow-hidden rounded-xl border border-[#E8C39E]/20 bg-[#2B1714]/85 p-1.5 shadow-xl backdrop-blur-lg">
                {link.children.map((child) => {
                  const childActive = child.href === activeHref;
                  return (
                    <li key={child.href}>
                      <Link
                        href={child.href}
                        aria-current={childActive ? "page" : undefined}
                        className={cn(
                          "block rounded-lg px-3 py-2 text-sm whitespace-nowrap text-[#F5DEC6] transition-colors hover:bg-white/10 hover:text-[#F3C69F] focus-visible:bg-white/10",
                          childActive && "text-[#F3C69F]"
                        )}
                      >
                        {child.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        ) : (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(linkClass, active && activeLinkClass)}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
