import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { NavbarFrame } from "@/components/layout/navbar-frame";
import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";

export function Navbar() {
  // Always pinned to the top with a solid background, so content scrolling
  // underneath doesn't show through. On hero pages, while at the very top, it is
  // a gold glow that fades from the top edge down, with a very light blur
  // (see NavbarFrame and the `on-hero` variant in globals.css).
  return (
    <NavbarFrame className="on-hero:border-transparent on-hero:bg-transparent on-hero:from-brand-light/55 on-hero:via-brand-light/20 on-hero:bg-linear-to-b on-hero:bg-no-repeat on-hero:to-transparent on-hero:backdrop-blur-[2px] on-hero:shadow-none z-40 w-full border-b border-gray-100 bg-white shadow-sm transition-[background-color,border-color,box-shadow] duration-300">
      <Container className="flex h-20 max-w-none items-center justify-between gap-6 lg:px-6">
        <SiteLogo />

        {/* Desktop menu */}
        <DesktopNav />

        {/* Mobile / tablet menu */}
        <div className="xl:hidden">
          <MobileDrawer />
        </div>
      </Container>
    </NavbarFrame>
  );
}
