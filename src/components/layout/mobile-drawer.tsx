"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";

import {
  isNavLinkActive,
  useActiveNavHref,
} from "@/components/layout/use-active-nav-href";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navLinks, registerLink } from "@/config/navigation";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const activeHref = useActiveNavHref();

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label="Open menu"
            className="on-hero:text-white on-hero:hover:bg-white/10 on-hero:hover:text-[#E5A94C]"
          />
        }
      >
        <Menu className="size-6" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-4/5 border-l border-white/10 bg-[#0B1324] text-white"
      >
        <SheetHeader className="border-b border-white/10">
          <SheetTitle className="text-xl font-bold tracking-tight text-white">
            {siteConfig.shortName}{" "}
            <span className="text-[#E5A94C]">{siteConfig.year}</span>
          </SheetTitle>
        </SheetHeader>
        <nav className="flex-1 overflow-y-auto px-4 py-2">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.href} className="border-b border-white/10 py-2">
                <p className="px-3 py-1 text-xs font-semibold tracking-[0.18em] text-[#E5A94C] uppercase">
                  {link.label}
                </p>
                {link.children.map((child) => (
                  <Link
                    key={child.href}
                    href={child.href}
                    onClick={close}
                    aria-current={
                      child.href === activeHref ? "page" : undefined
                    }
                    className={cn(
                      "block rounded-md py-2.5 pr-3 pl-6 text-base font-normal text-slate-300 transition-colors hover:bg-white/5 hover:text-[#E5A94C]",
                      child.href === activeHref && "text-[#E5A94C]"
                    )}
                  >
                    {child.label}
                  </Link>
                ))}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href}
                onClick={close}
                aria-current={
                  isNavLinkActive(link, activeHref) ? "page" : undefined
                }
                className={cn(
                  "block rounded-md border-b border-white/10 px-3 py-3 text-base font-normal text-slate-200 transition-colors hover:bg-white/5 hover:text-[#E5A94C]",
                  isNavLinkActive(link, activeHref) && "text-[#E5A94C]"
                )}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
        <div className="border-t border-white/10 p-4">
          <Link
            href={registerLink.href}
            onClick={close}
            className="block rounded-lg border border-[#F0BC68] bg-[#E5A94C] px-4 py-3 text-center text-sm font-semibold tracking-wide text-[#0B1324] shadow-lg transition-colors hover:bg-[#EEB65D]"
          >
            {registerLink.label}
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
