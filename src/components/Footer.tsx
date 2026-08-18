import {
  ArrowUpRight,

  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer
      id="contact"
      className="w-full bg-[#111114] text-white"
    >
      {/* =====================================================
          MAIN FOOTER
      ===================================================== */}

      <div className="mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10 lg:py-24">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.7fr_0.9fr_1fr] lg:gap-10">

          {/* =================================================
              BRAND
          ================================================= */}

          <div className="max-w-sm">
            {/* Logo */}

            <a
              href="#home"
              className="inline-flex items-center gap-3"
            >
              <div className="relative flex h-10 w-10 items-center justify-center">
                <div className="absolute h-7 w-7 rotate-45 rounded-[5px] border-2 border-[#f47b20]" />

                <div className="absolute h-3.5 w-3.5 rotate-45 rounded-[2px] border-2 border-[#f47b20]" />
              </div>

              <div className="flex flex-col leading-none">
                <span className="text-lg font-bold tracking-tight sm:text-xl">
                  PHOTOGRAPHER
                </span>

                <span className="mt-1 text-[7px] font-medium tracking-[0.35em] text-[#f47b20]">
                  CREATIVE STUDIO
                </span>
              </div>
            </a>

            <p className="mt-7 text-sm leading-7 text-white/40">
              Capturer les moments qui comptent.
              Une approche artistique, naturelle et
              intemporelle pour raconter votre histoire
              à travers l'image.
            </p>

            {/* Instagram */}

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/60 transition-all duration-300 hover:border-[#f47b20] hover:bg-[#f47b20] hover:text-white"
              aria-label="Instagram"
            >
             
            </a>
          </div>

          {/* =================================================
              NAVIGATION
          ================================================= */}

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f47b20]">
              Navigation
            </p>

            <nav className="mt-6 flex flex-col gap-4">
              <a
                href="#home"
                className="group flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
              >
                Home
                <ArrowUpRight
                  size={12}
                  className="opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>

              <a
                href="#about"
                className="group flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
              >
                About
                <ArrowUpRight
                  size={12}
                  className="opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>

              <a
                href="#services"
                className="group flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
              >
                Services
                <ArrowUpRight
                  size={12}
                  className="opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>

              <a
                href="#gallery"
                className="group flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
              >
                Gallery
                <ArrowUpRight
                  size={12}
                  className="opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>

              <a
                href="#contact"
                className="group flex items-center gap-2 text-sm text-white/45 transition hover:text-white"
              >
                Contact
                <ArrowUpRight
                  size={12}
                  className="opacity-0 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                />
              </a>
            </nav>
          </div>

          {/* =================================================
              SERVICES
          ================================================= */}

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f47b20]">
              Services
            </p>

            <div className="mt-6 flex flex-col gap-4">
              <span className="text-sm text-white/45">
                Portrait
              </span>

              <span className="text-sm text-white/45">
                Mariage
              </span>

              <span className="text-sm text-white/45">
                Événement
              </span>

              <span className="text-sm text-white/45">
                Mode
              </span>

              <span className="text-sm text-white/45">
                Photographie commerciale
              </span>
            </div>
          </div>

          {/* =================================================
              CONTACT
          ================================================= */}

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f47b20]">
              Contact
            </p>

            <div className="mt-6 flex flex-col gap-5">

              {/* Location */}

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-[#f47b20]">
                  <MapPin size={14} />
                </div>

                <div>
                  <p className="text-xs font-medium text-white/70">
                    Studio
                  </p>

                  <p className="mt-1 text-xs leading-5 text-white/35">
                    Lubumbashi
                    <br />
                    République démocratique du Congo
                  </p>
                </div>
              </div>

              {/* Phone */}

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-[#f47b20]">
                  <Phone size={14} />
                </div>

                <div>
                  <p className="text-xs font-medium text-white/70">
                    Téléphone
                  </p>

                  <a
                    href="tel:+243000000000"
                    className="mt-1 block text-xs text-white/35 transition hover:text-[#f47b20]"
                  >
                    +243 00 000 0000
                  </a>
                </div>
              </div>

              {/* Email */}

              <div className="flex items-start gap-3">
                <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-[#f47b20]">
                  <Mail size={14} />
                </div>

                <div className="min-w-0">
                  <p className="text-xs font-medium text-white/70">
                    Email
                  </p>

                  <a
                    href="mailto:hello@photographer.com"
                    className="mt-1 block truncate text-xs text-white/35 transition hover:text-[#f47b20]"
                  >
                    hello@photographer.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            CTA
        ===================================================== */}

        <div className="mt-16 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.025] sm:mt-20">
          <div className="flex flex-col items-start justify-between gap-7 p-6 sm:p-8 md:flex-row md:items-center lg:p-10">

            <div className="max-w-xl">
              <span className="text-[9px] font-bold uppercase tracking-[0.3em] text-[#f47b20]">
                Votre histoire
              </span>

              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
                Créons quelque chose
                <span className="text-white/35">
                  {" "}d'inoubliable.
                </span>
              </h2>

              <p className="mt-3 max-w-lg text-xs leading-6 text-white/35 sm:text-sm">
                Vous avez un projet en tête ?
                Parlons-en et donnons vie à vos idées
                à travers la photographie.
              </p>
            </div>

            <a
              href="#contact"
              className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-[#f47b20] px-6 py-3.5 text-xs font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:text-black hover:shadow-[0_15px_40px_rgba(244,123,32,0.15)]"
            >
              Parlons de votre projet

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </div>
      </div>

      {/* =====================================================
          BOTTOM BAR
      ===================================================== */}

      <div className="border-t border-white/[0.06]">
        <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-5 py-5 sm:px-8 md:flex-row md:items-center md:justify-between lg:px-10">

          <p className="text-center text-[10px] text-white/25 md:text-left">
            © {new Date().getFullYear()} Photographer Creative Studio.
            Tous droits réservés.
          </p>

          <div className="flex items-center justify-center gap-5">
            <a
              href="#"
              className="text-[10px] text-white/25 transition hover:text-white/60"
            >
              Privacy
            </a>

            <a
              href="#"
              className="text-[10px] text-white/25 transition hover:text-white/60"
            >
              Terms
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-[10px] font-medium text-white/40 transition hover:text-[#f47b20]"
            >
              Retour en haut

              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 transition group-hover:border-[#f47b20]">
                <ArrowUpRight
                  size={12}
                  className="-rotate-45"
                />
              </span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}