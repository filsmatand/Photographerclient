import { useState } from "react";
import {
  Menu,
  X,
  Search,
  ChevronDown,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Pages", href: "#pages", dropdown: true },
  { label: "Service", href: "#services", dropdown: true },
  { label: "Gallery", href: "#gallery", dropdown: true },
  { label: "Blog", href: "#blog", dropdown: true },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#111114]/95 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10">

        {/* LOGO */}
        <a
          href="#home"
          className="flex items-center gap-2.5"
        >
          <div className="relative flex h-9 w-9 items-center justify-center">
            <div className="absolute h-6 w-6 rotate-45 rounded-[4px] border-[2px] border-[#f47b20]" />

            <div className="absolute h-3.5 w-3.5 rotate-45 rounded-[2px] border-[2px] border-[#f47b20]" />
          </div>

          <div className="flex flex-col leading-none">
            <span className="text-lg font-bold tracking-tight">
              WONDER PRO
            </span>

            <span className="mt-1 text-[7px] font-medium tracking-[0.35em] text-[#f47b20]">
              CREATIVE STUDIO
            </span>
          </div>
        </a>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-7 lg:flex">
          {navItems.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() =>
                item.dropdown &&
                setOpenDropdown(item.label)
              }
              onMouseLeave={() =>
                item.dropdown &&
                setOpenDropdown(null)
              }
            >
              <a
                href={item.href}
                className={`flex items-center gap-1 text-[11px] font-medium transition-colors ${
                  item.label === "Home"
                    ? "text-[#f47b20]"
                    : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}

                {item.dropdown && (
                  <ChevronDown size={11} />
                )}
              </a>

              {/* DROPDOWN */}
              {item.dropdown &&
                openDropdown === item.label && (
                  <div className="absolute left-1/2 top-full w-44 -translate-x-1/2 pt-4">
                    <div className="rounded-xl border border-white/10 bg-[#1a1a1e] p-2 shadow-2xl">
                      <a
                        href="#"
                        className="block rounded-lg px-3 py-2.5 text-xs text-white/60 transition hover:bg-white/5 hover:text-[#f47b20]"
                      >
                        Portfolio
                      </a>

                      <a
                        href="#"
                        className="block rounded-lg px-3 py-2.5 text-xs text-white/60 transition hover:bg-white/5 hover:text-[#f47b20]"
                      >
                        Gallery
                      </a>

                      <a
                        href="#"
                        className="block rounded-lg px-3 py-2.5 text-xs text-white/60 transition hover:bg-white/5 hover:text-[#f47b20]"
                      >
                        Details
                      </a>
                    </div>
                  </div>
                )}
            </div>
          ))}
        </nav>

        {/* RIGHT */}
        <div className="hidden items-center gap-4 lg:flex">
          <button
            type="button"
            className="text-white/70 transition hover:text-[#f47b20]"
          >
            <Search size={16} />
          </button>

          <a
            href="#contact"
            className="rounded-full border border-white/30 px-5 py-2.5 text-[10px] font-semibold transition-all hover:border-[#f47b20] hover:bg-[#f47b20] hover:text-white"
          >
            Get Quote
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 lg:hidden"
          aria-label="Menu"
        >
          {mobileOpen ? (
            <X size={20} />
          ) : (
            <Menu size={20} />
          )}
        </button>
      </div>

      {/* MOBILE MENU */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#111114] px-5 pb-6 lg:hidden">
          <nav className="flex flex-col">

            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`border-b border-white/5 py-4 text-sm ${
                  item.label === "Home"
                    ? "text-[#f47b20]"
                    : "text-white/70"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>{item.label}</span>

                  {item.dropdown && (
                    <ChevronDown size={14} />
                  )}
                </div>
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-5 flex items-center justify-center rounded-full bg-[#f47b20] px-5 py-3 text-xs font-semibold text-white"
            >
              Get Quote
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}