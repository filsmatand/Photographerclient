import {
  ArrowRight,

  Camera,
  Check,
  MapPin,
} from "lucide-react";

import Navbar from "../components/Navbar";


export default function About() {
  return (
    <div className="min-h-screen bg-white text-[#151515]">
      <Navbar />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden bg-[#111114] pt-[72px] text-white">
        <div className="absolute inset-0">
          <img
            src="/images/about-hero.jpg"
            alt="Photographe professionnel"
            className="h-full w-full object-cover opacity-60"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/20 to-black/5" />
        </div>

        <div className="relative mx-auto flex min-h-[55vh] max-w-7xl items-center px-5 py-20 sm:px-8 lg:px-10">
          <div className="max-w-2xl">

            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#f47b20]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f47b20]">
                About me
              </span>
            </div>

            <h1 className="mt-6 text-5xl font-bold uppercase leading-[0.95] tracking-[-0.05em] sm:text-6xl md:text-7xl">
              Behind
              <br />
              <span className="text-white/40">
                the camera.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-sm leading-6 text-white/55 sm:text-[15px]">
              Je suis photographe professionnel et je transforme
              les moments, les émotions et les histoires en images
              qui restent.
            </p>

          </div>
        </div>
      </section>

      {/* =====================================================
          INTRO
      ===================================================== */}

      <section
        id="about"
        className="bg-white py-20 sm:py-24 lg:py-32"
      >
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-10">

          {/* IMAGE */}

          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">

            <div className="aspect-[4/5] overflow-hidden bg-[#eeeeee]">
              <img
                src="/images/about.jpg"
                alt="Photographe avec son appareil"
                className="h-full w-full object-cover grayscale transition duration-700 hover:scale-105 hover:grayscale-0"
              />
            </div>

            <div className="absolute -bottom-5 -right-3 bg-[#111114] px-5 py-4 text-white shadow-xl sm:-right-5 sm:px-7 sm:py-5">

              <p className="text-2xl font-bold text-[#f47b20] sm:text-3xl">
                10+
              </p>

              <p className="mt-1 text-[9px] uppercase tracking-[0.15em] text-white/50">
                Years of experience
              </p>

            </div>

          </div>

          {/* TEXT */}

          <div className="flex flex-col justify-center">

            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#f47b20]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#f47b20]">
                My story
              </span>
            </div>

            <h2 className="mt-5 text-4xl font-bold leading-[1] tracking-[-0.04em] sm:text-5xl">
              We don't just
              <br />
              <span className="text-black/35">
                take pictures.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-7 text-black/55">
              <p>
                La photographie est pour moi bien plus qu'une
                simple image. C'est une manière de raconter une
                histoire, de capturer une émotion et de conserver
                un souvenir.
              </p>

              <p>
                Mon approche repose sur des images naturelles,
                élégantes et authentiques. Chaque séance est
                pensée pour mettre en valeur la personnalité,
                l'énergie et l'identité de chaque client.
              </p>

              <p>
                Que ce soit pour un portrait, un événement, une
                marque ou un projet créatif, mon objectif reste
                toujours le même : créer des images qui ont du
                caractère.
              </p>
            </div>

            {/* CHECK LIST */}

            <div className="mt-8 grid gap-3 sm:grid-cols-2">

              {[
                "Approche naturelle",
                "Direction artistique",
                "Retouche professionnelle",
                "Livraison haute qualité",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-2.5"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f47b20]/10 text-[#f47b20]">
                    <Check size={12} strokeWidth={3} />
                  </span>

                  <span className="text-xs font-medium">
                    {item}
                  </span>
                </div>
              ))}

            </div>

            <a
              href="/contact"
              className="mt-9 flex w-fit items-center gap-2 rounded-full bg-[#111114] px-6 py-3.5 text-[11px] font-bold text-white transition hover:bg-[#f47b20]"
            >
              Travaillons ensemble
              <ArrowRight size={14} />
            </a>

          </div>
        </div>
      </section>

      {/* =====================================================
          STATS
      ===================================================== */}

      <section className="bg-[#111114] py-16 text-white sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-y-10 px-5 sm:px-8 md:grid-cols-4 lg:px-10">

          <Stat
            value="10+"
            label="Années d'expérience"
          />

          <Stat
            value="250+"
            label="Projets réalisés"
          />

          <Stat
            value="150+"
            label="Clients satisfaits"
          />

          <Stat
            value="15"
            label="Récompenses"
          />

        </div>
      </section>

      {/* =====================================================
          PHILOSOPHY
      ===================================================== */}

      <section className="bg-[#f5f5f3] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">

          <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f47b20]">
            My philosophy
          </span>

          <h2 className="mt-5 text-3xl font-bold text-black/35  sm:text-5xl">
            "Une bonne photographie ne montre
            <span className="text-black/35">
              {" "}pas seulement ce que vous êtes,
            </span>
            elle montre ce que vous ressentez."
          </h2>

          <div className="mx-auto mt-8 flex h-12 w-12 items-center justify-center rounded-full bg-[#111114] text-[#f47b20]">
            <Camera size={18} />
          </div>

        </div>
      </section>

      {/* =====================================================
          INFO
      ===================================================== */}

     

    </div>
  );
}


/* =========================================================
   STAT
========================================================= */

function Stat({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  return (
    <div className="text-center md:text-left">
      <p className="text-3xl font-bold tracking-tight sm:text-4xl">
        {value}
      </p>

      <p className="mt-2 text-[9px] uppercase tracking-[0.15em] text-white/35">
        {label}
      </p>
    </div>
  );
}