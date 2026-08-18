// src/pages/Contact.tsx

import {
  ArrowRight,
  CheckCircle2,

  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);

    setTimeout(() => {
      setSent(false);
    }, 5000);
  };

  return (
    <main className="min-h-screen bg-[#f5f3ef] text-[#1d1d1b]">

      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="relative overflow-hidden px-5 pb-20 pt-28 sm:px-8 md:pb-28 md:pt-36 lg:px-12">

        <div className="mx-auto max-w-[1400px]">

          <div className="grid items-end gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">

            <div>

              <p className="mb-6 text-[10px] font-medium uppercase tracking-[0.3em] text-black/50 sm:text-xs">
                Contact
              </p>

              <h1 className="max-w-4xl text-[clamp(3.2rem,8vw,8rem)] font-light leading-[0.88] tracking-[-0.06em]">
                Créons quelque
                <br />
                <span className="italic">chose de beau.</span>
              </h1>

            </div>

            <div className="max-w-md pb-2 lg:pb-4">

              <p className="text-sm leading-7 text-black/60 sm:text-base">
                Vous avez un projet, une séance photo ou simplement une
                idée que vous aimeriez concrétiser ? Écrivez-moi et
                discutons-en.
              </p>

              <div className="mt-7 flex items-center gap-3">
                <span className="h-px w-10 bg-black/30" />
                <span className="text-[10px] uppercase tracking-[0.2em] text-black/40">
                  Disponible pour vos projets
                </span>
              </div>

            </div>

          </div>

        </div>
      </section>


      {/* =====================================================
          CONTACT CONTENT
      ===================================================== */}
      <section className="px-5 pb-24 sm:px-8 lg:px-12">

        <div className="mx-auto grid max-w-[1400px] gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:gap-24">

          {/* =================================================
              INFOS
          ================================================= */}
          <div>

            <div className="border-t border-black/10 pt-6">

              <p className="text-[10px] uppercase tracking-[0.25em] text-black/40">
                Parlons de votre projet
              </p>

              <h2 className="mt-5 max-w-md text-3xl font-light leading-tight tracking-[-0.04em] sm:text-4xl">
                Une idée en tête ?
                <br />
                <span className="italic">
                  Je suis à votre écoute.
                </span>
              </h2>

            </div>


            {/* CONTACT DETAILS */}
            <div className="mt-12 space-y-7">

              <a
                href="mailto:hello@photographer.com"
                className="group flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white transition group-hover:bg-black group-hover:text-white">
                  <Mail size={16} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/40">
                    Email
                  </p>

                  <p className="mt-1 text-sm">
                    hello@photographer.com
                  </p>
                </div>
              </a>


              <a
                href="tel:+243000000000"
                className="group flex items-start gap-4"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white transition group-hover:bg-black group-hover:text-white">
                  <Phone size={16} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/40">
                    Téléphone
                  </p>

                  <p className="mt-1 text-sm">
                    +243 000 000 000
                  </p>
                </div>
              </a>


              <div className="flex items-start gap-4">

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white">
                  <MapPin size={16} strokeWidth={1.5} />
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/40">
                    Localisation
                  </p>

                  <p className="mt-1 text-sm">
                    Lubumbashi, RDC
                  </p>
                </div>

              </div>


              <a
                href="#"
                className="group flex items-start gap-4"
              >

                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/10 bg-white transition group-hover:bg-black group-hover:text-white">
                
                </div>

                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-black/40">
                    Instagram
                  </p>

                  <p className="mt-1 text-sm">
                    @photographer
                  </p>
                </div>

              </a>

            </div>

          </div>


          {/* =================================================
              FORMULAIRE
          ================================================= */}
          <div className="rounded-[2rem] bg-white p-6 shadow-[0_20px_70px_rgba(0,0,0,0.05)] sm:p-8 md:p-10">

            {sent ? (

              <div className="flex min-h-[500px] flex-col items-center justify-center text-center">

                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-black text-white">
                  <CheckCircle2 size={28} strokeWidth={1.5} />
                </div>

                <h2 className="mt-7 text-3xl font-light tracking-[-0.04em]">
                  Message envoyé.
                </h2>

                <p className="mt-3 max-w-sm text-sm leading-6 text-black/50">
                  Merci pour votre message. Je reviendrai vers vous
                  très prochainement.
                </p>

                <button
                  type="button"
                  onClick={() => setSent(false)}
                  className="mt-8 text-[10px] font-medium uppercase tracking-[0.2em] underline underline-offset-4"
                >
                  Envoyer un autre message
                </button>

              </div>

            ) : (

              <form
                onSubmit={handleSubmit}
                className="space-y-7"
              >

                <div className="mb-10">

                  <p className="text-[10px] uppercase tracking-[0.25em] text-black/40">
                    Votre demande
                  </p>

                  <h2 className="mt-3 text-3xl font-light tracking-[-0.04em] sm:text-4xl">
                    Parlons de votre projet.
                  </h2>

                </div>


                {/* NOM + EMAIL */}
                <div className="grid gap-7 sm:grid-cols-2">

                  <div className="relative">
                    <label
                      htmlFor="name"
                      className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-black/40"
                    >
                      Nom
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Votre nom"
                      className="h-12 w-full border-b border-black/15 bg-transparent text-sm outline-none transition placeholder:text-black/25 focus:border-black"
                    />
                  </div>


                  <div className="relative">
                    <label
                      htmlFor="email"
                      className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-black/40"
                    >
                      Email
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="votre@email.com"
                      className="h-12 w-full border-b border-black/15 bg-transparent text-sm outline-none transition placeholder:text-black/25 focus:border-black"
                    />
                  </div>

                </div>


                {/* TELEPHONE */}
                <div>

                  <label
                    htmlFor="phone"
                    className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-black/40"
                  >
                    Téléphone
                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    placeholder="+243 ..."
                    className="h-12 w-full border-b border-black/15 bg-transparent text-sm outline-none transition placeholder:text-black/25 focus:border-black"
                  />

                </div>


                {/* TYPE DE PROJET */}
                <div>

                  <label
                    htmlFor="project"
                    className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-black/40"
                  >
                    Type de projet
                  </label>

                  <select
                    id="project"
                    name="project"
                    required
                    defaultValue=""
                    className="h-12 w-full border-b border-black/15 bg-transparent text-sm outline-none transition focus:border-black"
                  >

                    <option value="" disabled>
                      Sélectionnez un projet
                    </option>

                    <option value="mariage">
                      Mariage
                    </option>

                    <option value="portrait">
                      Portrait
                    </option>

                    <option value="evenement">
                      Événement
                    </option>

                    <option value="mode">
                      Mode / Éditorial
                    </option>

                    <option value="entreprise">
                      Entreprise
                    </option>

                    <option value="autre">
                      Autre
                    </option>

                  </select>

                </div>


                {/* DATE */}
                <div>

                  <label
                    htmlFor="date"
                    className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-black/40"
                  >
                    Date souhaitée
                  </label>

                  <input
                    id="date"
                    name="date"
                    type="date"
                    className="h-12 w-full border-b border-black/15 bg-transparent text-sm outline-none transition focus:border-black"
                  />

                </div>


                {/* MESSAGE */}
                <div>

                  <label
                    htmlFor="message"
                    className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-black/40"
                  >
                    Votre message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Parlez-moi de votre projet..."
                    className="w-full resize-none border-b border-black/15 bg-transparent py-3 text-sm leading-6 outline-none transition placeholder:text-black/25 focus:border-black"
                  />

                </div>


                {/* SUBMIT */}
                <button
                  type="submit"
                  className="group mt-2 flex w-full items-center justify-between rounded-full bg-black px-6 py-4 text-xs font-medium text-white transition hover:bg-black/85 active:scale-[0.99]"
                >

                  <span>
                    Envoyer ma demande
                  </span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 transition group-hover:translate-x-1">
                    <ArrowRight size={15} />
                  </span>

                </button>


                <p className="text-center text-[9px] leading-4 text-black/35">
                  Je réponds généralement aux demandes dans les
                  24 à 48 heures.
                </p>

              </form>

            )}

          </div>

        </div>

      </section>


      {/* =====================================================
          CTA
      ===================================================== */}
      <section className="border-t border-black/10 px-5 py-20 sm:px-8 md:py-28 lg:px-12">

        <div className="mx-auto max-w-[1400px] text-center">

          <p className="text-[10px] uppercase tracking-[0.3em] text-black/40">
            Vous pouvez aussi
          </p>

          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-light leading-tight tracking-[-0.05em] sm:text-5xl md:text-6xl">
            Découvrir mon univers
            <span className="italic"> photographique.</span>
          </h2>

          <Link
            to="/gallery"
            className="group mx-auto mt-8 flex w-fit items-center gap-3 rounded-full border border-black/15 bg-white px-5 py-3 text-[10px] uppercase tracking-[0.15em] transition hover:border-black hover:bg-black hover:text-white"
          >
            Voir la galerie

            <ArrowRight
              size={14}
              className="transition group-hover:translate-x-1"
            />
          </Link>

        </div>

      </section>

    </main>
  );
}