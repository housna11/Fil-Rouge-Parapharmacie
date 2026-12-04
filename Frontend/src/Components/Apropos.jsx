import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const galeries = [
  {
    id: 1,
    image: "/cosm.jpeg",
    badge: "Soins & Beauté",
    titre: "Soin du visage & dermo-cosmétique",
    description:
      "Des formules adaptées à chaque type de peau pour préserver l'éclat et l'équilibre au quotidien.",
  },
  {
    id: 2,
    image: "/image.jpeg",
    badge: "Santé & Vitalité",
    titre: "Compléments alimentaires & bien-être",
    description:
      "Une sélection rigoureuse pour accompagner votre énergie, votre immunité et votre hygiène de vie.",
  },
  {
    id: 3,
    image: "/skin.jpeg",
    badge: "Confiance & Conseil",
    titre: "Routines & soins essentiels",
    description:
      "Des produits dermo-cosmétiques et de soin sélectionnés avec précision pour répondre aux besoins de chaque peau en toute confiance.",
  },
];

const engagements = [
  {
    num: "01",
    icon: "fa-solid fa-sliders",
    titre: "Filtrage intelligent & rapide",
    texte:
      "Trouvez en quelques clics les produits adaptés à vos besoins selon la catégorie, la marque ou l'usage.",
  },
  {
    num: "02",
    icon: "fa-solid fa-award",
    titre: "Produits authentiques & certifiés",
    texte:
      "Une sélection rigoureuse de grandes marques dermo-cosmétiques et de compléments issus de circuits officiels.",
  },
  {
    num: "03",
    icon: "fa-solid fa-layer-group",
    titre: "Navigation claire & organisée",
    texte:
      "Explorez nos gammes et accédez aux infos essentielles de chaque produit en un clic.",
  },
  {
    num: "04",
    icon: "fa-solid fa-shield-heart",
    titre: "Sécurité & qualité",
    texte:
      "Une plateforme pensée pour allier simplicité d'utilisation, fiabilité et confort d'achat.",
  },
];

export default function Apropos() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % galeries.length);
    }, 4200);
    return () => clearInterval(timer);
  }, []);

  return (
    <div
      id="apropos"
      className="w-full bg-gradient-to-b from-sky-50/50 to-sky-50/60 text-slate-800 pt-24 pb-16"
    >
      <section className="w-full px-4 sm:px-8 lg:px-12 pb-12">
        <div className="max-w-7xl mx-auto text-center space-y-3">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold bg-white text-[#0284C7] border border-sky-200/80 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-[#36A9E1] animate-ping"></span>
            À propos de ParaPlus
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-800 tracking-tight">
            Notre <span className="text-[#0284C7]">parapharmacie</span> en ligne
          </h1>
          <p className="max-w-2xl mx-auto text-sm sm:text-base text-slate-700 leading-relaxed">
            Un espace moderne, clair et rassurant dédié à la santé, aux soins
            de la peau et au bien-être quotidien.
          </p>
        </div>
      </section>
      <section className="w-full px-4 sm:px-8 lg:px-12 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 bg-white rounded-2xl border border-sky-200/70 shadow-md p-6 sm:p-10 space-y-5 text-left transition-all duration-300 hover:shadow-xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
              <i className="fa-solid fa-seedling text-[#36A9E1]"></i>
              Notre vision
            </div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-800">
              Santé, bien-être et simplicité réunis au même endroit
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-8">
              Chez ParaPlus, nous sommes convaincus que chaque produit de
              parapharmacie mérite d’être facilement accessible et que chaque
              client mérite une expérience d’achat fluide et sécurisée. Notre
              plateforme a été conçue comme un espace pratique et intuitif, où
              la santé et le bien-être se rencontrent avec simplicité.
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-8">
              Que vous souhaitiez découvrir de nouveaux soins, Vous trouverez
              ici une expérience en ligne claire et agréable. Nous avons
              développé un système de navigation et de filtrage performant qui
              vous permet de trouver rapidement les produits correspondant à vos
              besoins, qu’il s’agisse de soins de la peau, de compléments
              alimentaires ou d’autres produits de cosmétique.
            </p>
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <Link
                to="/catalogues"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#36A9E1] to-[#0284C7] hover:opacity-95 hover:-translate-y-0.5 transition-all duration-300 shadow-sm"
              >
                <span>Explorer le catalogue</span>
                <i className="fa-solid fa-arrow-right text-xs"></i>
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-slate-800 bg-sky-50 border border-sky-200/80 hover:text-[#0284C7] hover:bg-white transition-all duration-300"
              >
                <i className="fa-regular fa-envelope text-sm text-[#0284C7]"></i>
                <span>Nous écrire</span>
              </Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="group relative rounded-2xl overflow-hidden bg-white border border-sky-200/70 shadow-lg">
              <div className="relative h-80 sm:h-[430px] overflow-hidden bg-sky-100">
                <img
                  src={galeries[activeSlide].image}
                  alt={galeries[activeSlide].titre}
                  className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/55 via-transparent to-transparent"></div>

                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="inline-block px-3 py-1 rounded-full text-[11px] font-bold bg-[#0284C7]/90 backdrop-blur-xs">
                    {galeries[activeSlide].badge}
                  </span>
                  <p className="text-base font-bold leading-snug">
                    {galeries[activeSlide].titre}
                  </p>
                </div>
              </div>

            <div className="p-4 bg-white flex items-center justify-center gap-2 border-t border-sky-200/70">
              <div className="flex items-center gap-1.5">
                {galeries.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Photo ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      activeSlide === idx
                        ? "w-7 bg-[#0284C7]"
                        : "w-2.5 bg-sky-200 hover:bg-[#36A9E1]"
                    }`}
                  ></button>
                ))}
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full px-4 sm:px-8 lg:px-12 py-12">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
              Nos univers en <span className="text-[#0284C7]">images</span>
            </h2>
            <p className="text-sm text-slate-700">
              Survolez une carte ou cliquez dessus pour l’afficher en grand.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {galeries.map((item, idx) => (
              <div
                key={item.id}
                onClick={() => setActiveSlide(idx)}
                className={`group cursor-pointer bg-white rounded-2xl overflow-hidden border transition-all duration-500 hover:-translate-y-2 shadow-md hover:shadow-xl flex flex-col ${
                  activeSlide === idx
                    ? "border-[#0284C7] ring-2 ring-[#36A9E1]/30"
                    : "border-sky-200/70"
                }`}
              >
                <div className="relative h-56 overflow-hidden bg-sky-100">
                  <img
                    src={item.image}
                    alt={item.titre}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-110"
                  />
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-[11px] font-bold bg-white/95 text-[#0284C7] border border-sky-200/80 shadow-2xs">
                    {item.badge}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between text-left space-y-2">
                  <div>
                    <h3 className="font-bold text-base text-slate-800 group-hover:text-[#0284C7] transition-colors">
                      {item.titre}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed mt-1.5">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="h-1.5 w-full bg-gradient-to-r from-[#36A9E1] to-[#0284C7] opacity-80 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-4 sm:px-8 lg:px-12 pt-4">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
              Ce qui fait la différence chez{" "}
              <span className="text-[#0284C7]">ParaPlus</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagements.map((eng) => (
              <div
                key={eng.num}
                className="group bg-white rounded-2xl border border-sky-200/70 shadow-md hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 flex flex-col overflow-hidden text-left"
              >
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-11 h-11 rounded-xl bg-sky-50 border border-sky-200/70 text-[#0284C7] flex items-center justify-center group-hover:bg-[#0284C7] group-hover:text-white transition-colors duration-300">
                      <i className={`${eng.icon} text-base`}></i>
                    </div>
                    <span className="text-xs font-extrabold text-[#0284C7] bg-sky-50 border border-sky-200/70 px-2.5 py-0.5 rounded-full">
                      {eng.num}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-800 mb-1.5">
                    {eng.titre}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {eng.texte}
                  </p>
                </div>
                <div className="h-1.5 w-full bg-gradient-to-r from-[#36A9E1] to-[#0284C7] opacity-85 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}