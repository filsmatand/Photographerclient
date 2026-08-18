import { useState } from "react";

interface Photo {
  id: number;
  src: string;
  title: string;
  category: string;
  location: string;
}

const photos: Photo[] = [
  {
    id: 1,
    src: "/images/gallery/photo-1.jpg",
    title: "Golden Hour",
    category: "Portrait",
    location: "Lubumbashi",
  },
  {
    id: 2,
    src: "/images/gallery/photo-2.jpg",
    title: "Urban Stories",
    category: "Lifestyle",
    location: "Kinshasa",
  },
  {
    id: 3,
    src: "/images/gallery/photo-3.jpg",
    title: "The Wedding Day",
    category: "Wedding",
    location: "Lubumbashi",
  },
  {
    id: 4,
    src: "/images/gallery/photo-4.jpg",
    title: "Natural Light",
    category: "Portrait",
    location: "Lubumbashi",
  },
  {
    id: 5,
    src: "/images/gallery/photo-5.jpg",
    title: "Modern Love",
    category: "Couple",
    location: "Kinshasa",
  },
  {
    id: 6,
    src: "/images/gallery/photo-6.jpg",
    title: "Black & White",
    category: "Portrait",
    location: "Lubumbashi",
  },
  {
    id: 7,
    src: "/images/gallery/photo-7.jpg",
    title: "Forever",
    category: "Wedding",
    location: "Kolwezi",
  },
  {
    id: 8,
    src: "/images/gallery/photo-8.jpg",
    title: "City Lights",
    category: "Lifestyle",
    location: "Kinshasa",
  },
  {
    id: 9,
    src: "/images/gallery/photo-9.jpg",
    title: "Timeless",
    category: "Portrait",
    location: "Lubumbashi",
  },
];

const categories = [
  "All",
  "Portrait",
  "Wedding",
  "Lifestyle",
  "Couple",
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);

  const filteredPhotos =
    activeCategory === "All"
      ? photos
      : photos.filter(
          (photo) => photo.category === activeCategory
        );

  return (
    <main
      id="gallery"
      className="min-h-screen bg-[#111114] text-white"
    >
      {/* =====================================================
          HERO
      ===================================================== */}

      <section className="relative overflow-hidden px-5 pb-16 pt-32 sm:px-8 sm:pb-20 sm:pt-36 lg:px-10 lg:pb-24 lg:pt-40">
        {/* Background decoration */}

        <div className="pointer-events-none absolute left-1/2 top-0 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-[#f47b20]/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-3xl">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#f47b20]" />

              <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#f47b20] sm:text-[10px]">
                Selected Work
              </span>
            </div>

            <h1 className="text-4xl text-center  font-bold leading-[0.95] tracking-[-0.05em] sm:text-5xl md:text-6xl lg:text-7xl">
              Every frame
              <br />
              tells a{" "}
              <span className="text-[#f47b20]">
                story.
              </span>
            </h1>

            <p className="mt-6 ml-28 max-w-xl text-sm leading-6 text-white/45 sm:text-base sm:leading-7">
              Découvrez une sélection de mes projets
              photographiques. Des portraits aux mariages,
              chaque image capture un instant unique.
            </p>
          </div>

          {/* Stats */}

          <div className="mt-10 flex flex-wrap gap-8 border-t border-white/10 pt-6 sm:gap-12">
            <div>
              <p className="text-2xl font-bold sm:text-3xl">
                120+
              </p>

              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/35">
                Sessions
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold sm:text-3xl">
                08
              </p>

              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/35">
                Awards
              </p>
            </div>

            <div>
              <p className="text-2xl font-bold sm:text-3xl">
                05+
              </p>

              <p className="mt-1 text-[9px] uppercase tracking-[0.2em] text-white/35">
                Years
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          GALLERY
      ===================================================== */}

      <section className="px-5 pb-20 sm:px-8 lg:px-10 lg:pb-28">
        <div className="mx-auto max-w-7xl">

          {/* FILTER */}

          <div className="mb-8 flex flex-wrap items-center gap-2 sm:mb-10">
            {categories.map((category) => {
              const active =
                activeCategory === category;

              return (
                <button
                  key={category}
                  type="button"
                  onClick={() =>
                    setActiveCategory(category)
                  }
                  className={`rounded-full px-4 py-2.5 text-[9px] font-semibold uppercase tracking-[0.12em] transition-all sm:px-5 sm:text-[10px] ${
                    active
                      ? "bg-[#f47b20] text-white shadow-[0_8px_25px_rgba(244,123,32,0.2)]"
                      : "border border-white/10 bg-white/[0.03] text-white/45 hover:border-white/20 hover:bg-white/[0.06] hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* EMPTY */}

          {filteredPhotos.length === 0 && (
            <div className="flex min-h-[300px] items-center justify-center rounded-3xl border border-white/10 bg-white/[0.02]">
              <div className="text-center">
                <p className="text-sm font-semibold">
                  Aucune photo
                </p>

                <p className="mt-2 text-xs text-white/35">
                  Cette catégorie ne contient aucune
                  photo pour le moment.
                </p>
              </div>
            </div>
          )}

          {/* GRID */}

          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
            {filteredPhotos.map((photo) => (
              <article
                key={photo.id}
                className="group mb-4 break-inside-avoid cursor-pointer"
                onClick={() =>
                  setSelectedPhoto(photo)
                }
              >
                <div className="relative overflow-hidden rounded-2xl bg-[#1a1a1e]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    loading="lazy"
                    className="block h-auto w-full object-cover transition duration-700 ease-out group-hover:scale-[1.04] group-hover:opacity-75"
                  />

                  {/* Overlay */}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Content */}

                  <div className="absolute inset-x-0 bottom-0 translate-y-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    <div className="flex items-end justify-between gap-4">
                      <div>
                        <span className="text-[8px] font-semibold uppercase tracking-[0.25em] text-[#f47b20]">
                          {photo.category}
                        </span>

                        <h2 className="mt-1 text-lg font-semibold">
                          {photo.title}
                        </h2>

                        <p className="mt-1 text-[9px] text-white/50">
                          {photo.location}
                        </p>
                      </div>

                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-md">
                        ↗
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="border-t border-white/10 px-5 py-20 sm:px-8 sm:py-24 lg:px-10 lg:py-32">
        <div className="mx-auto max-w-4xl text-center">
          <span className="text-[9px] font-semibold uppercase tracking-[0.35em] text-[#f47b20]">
            Let's create
          </span>

          <h2 className="mt-4 text-3xl font-bold tracking-[-0.04em] sm:text-4xl md:text-5xl">
            Votre histoire mérite
            <br />
            d’être immortalisée.
          </h2>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-white/40">
            Vous avez un projet, une cérémonie ou
            simplement une idée ? Parlons-en et créons
            quelque chose d'unique.
          </p>

          <a
            href="#contact"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#f47b20] px-7 py-3.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white transition-all hover:-translate-y-1 hover:bg-white hover:text-black hover:shadow-[0_15px_40px_rgba(255,255,255,0.08)]"
          >
            Réserver une séance

            <span className="text-sm">
              →
            </span>
          </a>
        </div>
      </section>

      {/* =====================================================
          LIGHTBOX
      ===================================================== */}

      {selectedPhoto && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setSelectedPhoto(null)}
        >
          {/* CLOSE */}

          <button
            type="button"
            onClick={() => setSelectedPhoto(null)}
            aria-label="Fermer"
            className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/10 text-xl text-white transition hover:bg-[#f47b20] sm:right-8 sm:top-8"
          >
            ×
          </button>

          {/* IMAGE */}

          <div
            className="relative flex max-h-[90vh] max-w-6xl flex-col items-center"
            onClick={(event) =>
              event.stopPropagation()
            }
          >
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.title}
              className="max-h-[75vh] max-w-full rounded-xl object-contain shadow-2xl"
            />

            <div className="mt-5 flex w-full flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <span className="text-[8px] font-semibold uppercase tracking-[0.3em] text-[#f47b20]">
                  {selectedPhoto.category}
                </span>

                <h3 className="mt-1 text-lg font-semibold">
                  {selectedPhoto.title}
                </h3>

                <p className="mt-1 text-[10px] text-white/40">
                  {selectedPhoto.location}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  setSelectedPhoto(null)
                }
                className="self-start rounded-full border border-white/15 px-5 py-2.5 text-[9px] font-semibold uppercase tracking-wider text-white/70 transition hover:border-[#f47b20] hover:bg-[#f47b20] hover:text-white sm:self-auto"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================
          GLOBAL STYLE
      ===================================================== */}

      <style>{`
        * {
          box-sizing: border-box;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          margin: 0;
          overflow-x: hidden;
          background: #111114;
        }

        button,
        a {
          -webkit-tap-highlight-color: transparent;
        }

        ::selection {
          background: #f47b20;
          color: white;
        }
      `}</style>
    </main>
  );
}