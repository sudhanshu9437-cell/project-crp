import { DesktopNav } from "@/components/layout/desktop-nav";
import { MobileDrawer } from "@/components/layout/mobile-drawer";
import { NavbarFrame } from "@/components/layout/navbar-frame";
import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";
import { cn } from "@/lib/utils";

export function Navbar() {
  return (
    <NavbarFrame
      className={cn(
        // Sticky on normal pages; fixed on hero pages so it floats over the photo
        "sticky top-0 z-40 w-full transition-[background-color,box-shadow] duration-300 data-hero-page:fixed",
        // Solid white bar on standard pages and once the hero is scrolled past
        "border-b border-gray-200/80 bg-white shadow-sm",
        // At the top of the hero: no background, just a faint shade for legibility
        "on-hero:border-transparent on-hero:bg-transparent on-hero:shadow-none on-hero:bg-linear-to-b on-hero:bg-origin-border on-hero:from-black/45 on-hero:to-transparent"
      )}
    >
      <Container className="flex h-20 max-w-none items-center justify-between gap-4 lg:px-8">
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
