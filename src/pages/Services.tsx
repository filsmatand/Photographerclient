import {
  ArrowRight,
  Camera,
  Check,
  Image,
  Aperture,
  Video,
  Mountain,
  Building2,
} from "lucide-react";

import Navbar from "../components/Navbar";


const services = [
  {
    number: "01",
    title: "Portrait Photography",
    description:
      "Des portraits naturels et professionnels qui mettent en valeur votre personnalité et votre identité.",
    icon: Camera,
    features: [
      "Portrait individuel",
      "Portrait professionnel",
      "Portrait artistique",
    ],
  },
  {
    number: "02",
    title: "Event Photography",
    description:
      "Capturez les moments importants de vos événements avec des images naturelles et authentiques.",
    icon: Image,
    features: [
      "Mariages",
      "Anniversaires",
      "Événements professionnels",
    ],
  },
  {
    number: "03",
    title: "Fashion Photography",
    description:
      "Création d'images éditoriales et artistiques pour les marques, modèles et créateurs.",
    icon: Aperture,
    features: [
      "Lookbooks",
      "Campagnes",
      "Éditorial",
    ],
  },
  {
    number: "04",
    title: "Videography",
    description:
      "Des contenus vidéo modernes pour raconter votre histoire et présenter votre activité.",
    icon: Video,
    features: [
      "Contenu social media",
      "Interviews",
      "Vidéos promotionnelles",
    ],
  },
  {
    number: "05",
    title: "Landscape",
    description:
      "Photographie de paysages et de lieux avec une attention particulière à la lumière et à la composition.",
    icon: Mountain,
    features: [
      "Paysages",
      "Architecture",
      "Travel",
    ],
  },
  {
    number: "06",
    title: "Corporate",
    description:
      "Images professionnelles pour entreprises, équipes, produits et communication de marque.",
    icon: Building2,
    features: [
      "Photos d'équipe",
      "Produits",
      "Communication",
    ],
  },
];

export default function Services() {
  return (
    <div className="min-h-screen bg-[#111114] text-white">
      <Navbar />

      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden pt-[72px]">

        <div className="absolute inset-0">
          <img
            src="/images/services-hero.jpg"
            alt="Services photographiques"
            className="h-full w-full object-cover opacity-120"
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#111114]/60 via-[#111114]/90 to-[#111114]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-10 lg:py-36">

          <div className="max-w-3xl">

            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#f47b20]" />

              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f47b20]">
                What I do
              </span>
            </div>

            <h1 className="mt-7 text-5xl ml-40 w-[20ch] font-bold uppercase leading-[0.92] tracking-[-0.05em] sm:text-6xl md:text-6xl lg:text-6xl">
              Mes Services
             
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-6 text-white/45 sm:text-[15px]">
              Des services photographiques pensés pour les
              particuliers, les créateurs, les marques et les
              entreprises.
            </p>

          </div>

        </div>
      </section>

      {/* =====================================================
          SERVICES GRID
      ===================================================== */}

      <section className="bg-[#111114] pb-24 sm:pb-32">

        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => {
              const Icon = service.icon;

              return (
                <article
                  key={service.number}
                  className="group relative overflow-hidden border border-white/[0.06] bg-[#1b1b1f] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-[#f47b20]/40 sm:p-7"
                >

                  {/* NUMBER */}

                  <div className="flex items-start justify-between">

                    <div className="flex h-11 w-11 items-center justify-center border border-[#f47b20]/30 text-[#f47b20] transition group-hover:bg-[#f47b20] group-hover:text-white">
                      <Icon size={18} />
                    </div>

                    <span className="text-[10px] font-bold text-white/15">
                      {service.number}
                    </span>

                  </div>

                  <h2 className="mt-8 text-xl font-bold tracking-tight">
                    {service.title}
                  </h2>

                  <p className="mt-4 text-xs leading-6 text-white/40">
                    {service.description}
                  </p>

                  {/* FEATURES */}

                  <div className="mt-6 space-y-2.5 border-t border-white/[0.06] pt-5">

                    {service.features.map((feature) => (
                      <div
                        key={feature}
                        className="flex items-center gap-2"
                      >
                        <Check
                          size={12}
                          className="text-[#f47b20]"
                        />

                        <span className="text-[10px] text-white/55">
                          {feature}
                        </span>
                      </div>
                    ))}

                  </div>

                  <a
                    href="/contact"
                    className="mt-7 inline-flex items-center gap-2 text-[10px] font-bold text-[#f47b20]"
                  >
                    En savoir plus
                    <ArrowRight
                      size={12}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </a>

                  {/* DECORATION */}

                  <div className="absolute -bottom-12 -right-12 h-28 w-28 rounded-full border border-[#f47b20]/5 transition group-hover:border-[#f47b20]/20" />

                </article>
              );
            })}

          </div>

        </div>
      </section>

      {/* =====================================================
          PROCESS
      ===================================================== */}

      <section className="bg-white py-20 text-[#111114] sm:py-24">

        <div className=" text-center items-center mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

          <div className="max-w-2xl ml-28 text-center items-center justify-center">

            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#f47b20]">
              How it works
            </span>

            <h2 className="mt-4 text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
              Simple.
              <br />
              <span className="text-black/30">
                Creative. Effective.
              </span>
            </h2>

          </div>

          <div className="mt-14 grid gap-8 md:grid-cols-3">

            <Process
              number="01"
              title="Parlons du projet"
              text="Nous échangeons sur vos besoins, vos idées et le résultat que vous souhaitez obtenir."
            />

            <Process
              number="02"
              title="Créons ensemble"
              text="La séance est préparée pour créer des images naturelles, fortes et adaptées à votre identité."
            />

            <Process
              number="03"
              title="Recevez vos images"
              text="Après retouche, vos photos finales vous sont livrées dans une galerie privée."
            />

          </div>

        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

     

    </div>
  );
}


/* =========================================================
   PROCESS
========================================================= */

function Process({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div className="border-t border-black/10 pt-5">

      <span className="text-xs font-bold text-[#f47b20]">
        {number}
      </span>

      <h3 className="mt-5 text-lg font-bold">
        {title}
      </h3>

      <p className="mt-3 text-xs leading-6 text-black/45">
        {text}
      </p>

    </div>
  );
}