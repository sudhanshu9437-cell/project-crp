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
            className="on-hero:text-white on-hero:hover:bg-white/10 on-hero:hover:text-white"
          />
        }
      >
        <Menu className="size-6" />
      </SheetTrigger>
      <SheetContent side="right" className="w-4/5">
        <SheetHeader className="border-b">
          <SheetTitle className="text-xl font-semibold tracking-tight">
            {siteConfig.shortName}{" "}
            <span className="text-primary">{siteConfig.year}</span>
          </SheetTitle>
        </SheetHeader>
        <nav className="flex-1 overflow-y-auto px-4">
          {navLinks.map((link) =>
            link.children ? (
              <div key={link.href} className="border-b border-gray-100 py-2">
                <p className="text-brand-light px-3 py-1 text-xs font-medium tracking-[0.18em] uppercase">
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
                      "hover:text-primary hover:bg-muted block rounded-md py-2.5 pr-3 pl-6 text-base font-normal text-gray-700",
                      child.href === activeHref && "text-primary"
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
                  "hover:text-primary hover:bg-muted block rounded-md border-b border-gray-100 px-3 py-3 text-base font-normal text-gray-700",
                  isNavLinkActive(link, activeHref) && "text-primary"
                )}
              >
                {link.label}
              </Link>
            )
          )}
        </nav>
        <div className="p-4">
          <Link
            href={registerLink.href}
            onClick={close}
            className="bg-primary text-primary-foreground hover:bg-brand-hover shadow-primary/40 block rounded-full px-4 py-3.5 text-center font-medium tracking-wide shadow-lg transition-colors"
          >
            {registerLink.label}
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
