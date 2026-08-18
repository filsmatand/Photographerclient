import {
  ArrowLeft,
  ArrowRight,
  Camera,
} from "lucide-react";

import { useState } from "react";

interface Slide {
  image: string;
  eyebrow: string;
  title: string;
  description: string;
}

const slides: Slide[] = [
  {
    image: "/images/hero-photographer.jpg",
    eyebrow: "Bienvenue",
    title: "Votre Photographe",
    description:
      "Je capture les moments qui racontent votre histoire avec une approche moderne, naturelle et authentique.",
  },

  {
    image: "/images/hero-photographer-2.jpg",
    eyebrow: "Portrait",
    title: "Portraits Vivants",
    description:
      "Des portraits naturels et élégants qui révèlent votre personnalité et vos émotions.",
  },

  {
    image: "/images/hero-photographer-3.jpg",
    eyebrow: "Événements",
    title: "Moments Précieux",
    description:
      "Je capture les instants importants pour créer des souvenirs qui restent.",
  },

  {
    image: "/images/hero-photographer-4.jpg",
    eyebrow: "Mode",
    title: "Style & Créativité",
    description:
      "Une photographie moderne inspirée par la mode, la lumière et les détails.",
  },

  {
    image: "/images/hero-photographer-5.jpg",
    eyebrow: "Créatif",
    title: "Créez Autrement",
    description:
      "Des images pensées pour raconter une histoire et donner une nouvelle dimension à votre projet.",
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isChanging, setIsChanging] = useState(false);

  const slide = slides[currentSlide];

  const changeSlide = (direction: "next" | "prev") => {
    if (isChanging) return;

    setIsChanging(true);

    setTimeout(() => {
      setCurrentSlide((current) => {
        if (direction === "next") {
          return (current + 1) % slides.length;
        }

        return (current - 1 + slides.length) % slides.length;
      });

      setIsChanging(false);
    }, 180);
  };

  const goToSlide = (index: number) => {
    if (index === currentSlide || isChanging) return;

    setIsChanging(true);

    setTimeout(() => {
      setCurrentSlide(index);
      setIsChanging(false);
    }, 180);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#111114] text-white"
    >
      {/* =====================================================
          BACKGROUND
      ===================================================== */}

      <div className="absolute inset-0">
        <img
          key={slide.image}
          src={slide.image}
          alt={slide.title}
          className={`
            h-full
            w-full
            object-cover
            object-center
            transition-all
            duration-700
            ease-out
            ${
              isChanging
                ? "scale-[1.04] opacity-0"
                : "scale-100 opacity-100"
            }
          `}
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/35" />

        {/* LEFT GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />

        {/* BOTTOM GRADIENT */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/20" />
      </div>

      {/* =====================================================
          DECORATIONS
      ===================================================== */}

      <div className="pointer-events-none absolute right-[-120px] top-1/3 hidden h-[430px] w-[430px] rounded-full border border-white/[0.05] lg:block" />

      <div className="pointer-events-none absolute bottom-28 right-20 hidden h-24 w-24 rotate-45 border border-[#f47b20]/20 lg:block" />

      <div className="pointer-events-none absolute left-[48%] top-[25%] hidden h-px w-24 bg-white/10 lg:block" />

      {/* =====================================================
          MAIN CONTENT
      ===================================================== */}

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 pb-28 pt-32 sm:px-8 lg:px-10">
        <div className="w-full max-w-2xl">

          {/* EYEBROW */}

          <div
            className={`
              mb-5
              flex
              items-center
              gap-3
              transition-all
              duration-500
              ${
                isChanging
                  ? "translate-y-2 opacity-0"
                  : "translate-y-0 opacity-100"
              }
            `}
          >
            <span className="h-px w-9 bg-[#f47b20]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#f47b20]">
              {slide.eyebrow}
            </span>
          </div>

          {/* =================================================
              GRAND TITRE
          ================================================= */}

          <div
            className={`
              transition-all
              duration-500
              ${
                isChanging
                  ? "translate-x-4 opacity-0"
                  : "translate-x-0 opacity-100"
              }
            `}
          >
            <h1
              className="
                max-w-xl
                text-4xl
                font-bold
                uppercase
                leading-[0.9]
                tracking-[-0.055em]
                sm:text-6xl
                md:text-7xl
                lg:text-[64px]
              "
            >
              Je suis
              <br />

              <span className="text-white">
                {slide.title}
              </span>
            </h1>
          </div>

          {/* DESCRIPTION */}

          <div
            className={`
              mt-7
              max-w-2xl
              transition-all
              duration-500
              ${
                isChanging
                  ? "-translate-x-4 opacity-0"
                  : "translate-x-0 opacity-100"
              }
            `}
          >
            <p className="max-w-xl text-sm leading-6 text-white/60 sm:text-[15px] sm:leading-7">
              {slide.description}
            </p>
          </div>

          {/* BUTTONS */}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#contact"
              className="
                inline-flex
                items-center
                justify-center
                rounded-full
                bg-white
                px-6
                py-3
                text-[11px]
                font-bold
                text-black
                transition-all
                hover:-translate-y-0.5
                hover:bg-[#f47b20]
                hover:text-white
                hover:shadow-[0_10px_30px_rgba(244,123,32,0.25)]
              "
            >
              Me contacter
            </a>

            <a
              href="#gallery"
              className="
                inline-flex
                items-center
                justify-center
                rounded-full
                border
                border-white/30
                px-6
                py-3
                text-[11px]
                font-semibold
                text-white
                transition-all
                hover:-translate-y-0.5
                hover:border-[#f47b20]
                hover:bg-[#f47b20]
              "
            >
              Voir le portfolio
            </a>
          </div>

          {/* INFO */}

          <div className="mt-12 flex flex-wrap items-center gap-7">
            <div className="flex items-center gap-3">
              <div
                className="
                  flex
                  h-9
                  w-9
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-white/10
                  bg-white/5
                "
              >
                <Camera
                  size={15}
                  className="text-[#f47b20]"
                />
              </div>

              <div>
                <p className="text-[9px] uppercase tracking-wider text-white/40">
                  Expérience
                </p>

                <p className="mt-0.5 text-xs font-semibold">
                  Photographie professionnelle
                </p>
              </div>
            </div>

            <div className="hidden h-8 w-px bg-white/10 sm:block" />

            <div>
              <p className="text-[9px] uppercase tracking-wider text-white/40">
                Basé à
              </p>

              <p className="mt-0.5 text-xs font-semibold">
                Lubumbashi · RDC
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          SLIDER CONTROLS
      ===================================================== */}

      <div
        className="
          absolute
          bottom-8
          right-5
          z-20
          flex
          items-center
          gap-2
          sm:right-8
          lg:right-10
        "
      >
        <button
          type="button"
          onClick={() => changeSlide("prev")}
          aria-label="Photo précédente"
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            border
            border-white/20
            bg-black/30
            text-white
            backdrop-blur
            transition-all
            hover:-translate-y-0.5
            hover:border-[#f47b20]
            hover:bg-[#f47b20]
            active:scale-95
          "
        >
          <ArrowLeft size={16} />
        </button>

        <button
          type="button"
          onClick={() => changeSlide("next")}
          aria-label="Photo suivante"
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            border
            border-white/20
            bg-black/30
            text-white
            backdrop-blur
            transition-all
            hover:-translate-y-0.5
            hover:border-[#f47b20]
            hover:bg-[#f47b20]
            active:scale-95
          "
        >
          <ArrowRight size={16} />
        </button>
      </div>

      {/* =====================================================
          SLIDE INDICATORS
      ===================================================== */}

      <div
        className="
          absolute
          bottom-8
          left-5
          z-20
          flex
          items-center
          gap-2
          sm:left-8
          lg:left-10
        "
      >
        {slides.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goToSlide(index)}
            aria-label={`Afficher la photo ${index + 1}`}
            className="
              group
              flex
              h-5
              items-center
              justify-center
            "
          >
            <span
              className={`
                block
                h-[2px]
                rounded-full
                transition-all
                duration-300
                ${
                  index === currentSlide
                    ? "w-8 bg-[#f47b20]"
                    : "w-3 bg-white/30 group-hover:w-5 group-hover:bg-white/70"
                }
              `}
            />
          </button>
        ))}
      </div>

      {/* =====================================================
          SLIDE NUMBER
      ===================================================== */}

      <div
        className="
          absolute
          right-5
          top-1/2
          z-20
          hidden
          -translate-y-1/2
          flex-col
          items-center
          gap-2
          lg:flex
        "
      >
        <span className="text-xs font-bold text-[#f47b20]">
          {String(currentSlide + 1).padStart(2, "0")}
        </span>

        <span className="h-16 w-px bg-white/20" />

        <span className="text-[9px] text-white/30">
          {String(slides.length).padStart(2, "0")}
        </span>
      </div>

      {/* =====================================================
          EXPLORE
      ===================================================== */}

      <div
        className="
          absolute
          bottom-8
          left-1/2
          z-20
          hidden
          -translate-x-1/2
          items-center
          gap-3
          md:flex
        "
      >
        <span className="h-px w-6 bg-white/20" />

        <span className="text-[9px] uppercase tracking-[0.2em] text-white/40">
          Explorer le portfolio
        </span>

        <span className="h-px w-6 bg-white/20" />
      </div>
    </section>
  );
}