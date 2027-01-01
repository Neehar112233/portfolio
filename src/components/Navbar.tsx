import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "../data/portfolio";

interface NavbarProps {
  activeSection: string;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 12);
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0
      );
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [mobileOpen]);

  const handleBrandClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (window.location.hash) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full bg-[#FBF9F5] transition-colors duration-200 ${
        scrolled || mobileOpen
          ? "border-b border-[#E5DDD2]"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between px-5 sm:px-6 lg:px-8">
        <a
          href="#top"
          onClick={handleBrandClick}
          className="inline-flex min-h-[44px] items-center text-[15px] font-semibold tracking-[-0.015em] text-[#231B15] transition-colors duration-150 hover:text-[#7C4A27]"
        >
          {SITE_CONFIG.name}
        </a>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                className={`relative inline-flex min-h-[44px] items-center text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "text-[#231B15]"
                    : "text-[#625348] hover:text-[#231B15]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-[10px] h-[1.5px] rounded-full bg-[#7C4A27]"
                  />
                )}
              </a>
            );
          })}

          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[38px] items-center gap-1 rounded-[8px] border border-[#E5DDD2] bg-[#FFFFFF] px-3.5 text-sm font-medium text-[#231B15] transition-colors duration-150 hover:border-[#7C4A27] hover:text-[#7C4A27]"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </nav>

        {/* Mobile compact actions */}
        <div className="flex items-center gap-2 md:hidden">
          <a
            href={SITE_CONFIG.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1 rounded-[8px] border border-[#E5DDD2] bg-[#FFFFFF] px-3 text-sm font-medium text-[#231B15] transition-colors duration-150 hover:border-[#7C4A27] hover:text-[#7C4A27]"
          >
            Resume
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((open) => !open)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-[8px] border border-[#E5DDD2] bg-[#FFFFFF] text-[#231B15] transition-colors duration-150 hover:border-[#7C4A27] hover:text-[#7C4A27]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Subtle scroll progress indicator */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full origin-left bg-[#7C4A27]/80 transition-transform duration-75"
        style={{
          transform: `scaleX(${scrolled ? progress : 0})`,
        }}
      />

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="fade-in border-t border-[#E5DDD2] bg-[#FFFFFF] md:hidden"
        >
          <div className="mx-auto flex max-w-[1120px] flex-col px-5 py-2 sm:px-6">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex min-h-[48px] items-center justify-between border-b border-[#E5DDD2] text-[15px] font-medium last:border-b-0 ${
                    isActive ? "text-[#7C4A27]" : "text-[#231B15]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#7C4A27]"
                    />
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
