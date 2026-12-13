import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { PROFILE } from "../data/portfolioData";

const NAV_LINKS = [
  { href: "#work", label: "Work" },
  { href: "#services", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const waHref = `https://wa.me/${PROFILE.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${PROFILE.shortName}, I saw your portfolio and wanted to connect.`
  )}`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#231815]/10 bg-[#FFF7F0]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-8 sm:py-3.5">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="group flex shrink-0 items-baseline gap-1.5 outline-none focus-visible:ring-2 focus-visible:ring-[#F05A28]"
        >
          <span className="font-poster-display text-xl leading-none text-[#F05A28] transition-colors group-hover:text-[#231815] sm:text-2xl">
            {PROFILE.name}
          </span>
          <span className="font-poster-script text-base font-bold text-[#231815]/75 sm:text-lg">
            portfolio
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 text-xs font-extrabold uppercase tracking-wider text-[#231815] transition-colors hover:text-[#F05A28] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#F05A28] after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={waHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-[#231815] px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-[#FFF7F0] transition hover:bg-[#F05A28] sm:px-4 sm:py-2 sm:text-xs"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label="Toggle navigation menu"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-[#231815]/15 bg-white text-[#231815] transition hover:border-[#F05A28] hover:text-[#F05A28] sm:h-9 sm:w-9 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-[#231815]/10 bg-[#FFF7F0] px-4 py-3 md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col divide-y divide-[#231815]/10"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#231815] hover:text-[#F05A28]"
              >
                <span>{link.label}</span>
                <span className="text-xs text-[#F05A28]">→</span>
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}