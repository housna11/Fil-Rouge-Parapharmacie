import React from "react";
import { Link } from "react-router-dom";
const avantages = [
  {
    num: "01",
    icon: "fa-solid fa-circle-check",
    titre: "Produits Certifiés",
    description: "Tous nos produits sont certifiés et approuvés",
  },
  {
    num: "02",
    icon: "fa-solid fa-headset",
    titre: "Service Client Disponible",
    description: "Réponse rapide et assistance pour vos questions",
  },
  {
    num: "03",
    icon: "fa-solid fa-award",
    titre: "Qualité Garantie",
    description: "Produits sélectionnés avec soin",
  },
  {
    num: "04",
    icon: "fa-solid fa-cart-shopping",
    titre: "Large Choix",
    description: "Une grande variété de catégories et articles",
  },
];

export default function HeroSection() {
  return (
    <div className="w-full">
      <section
        className="h-[100vh] bg-cover bg-center"
        style={{ backgroundImage: "url('/pharmacien.jpg')" }}
      >
        <div className="w-full h-full flex items-center bg-slate-950/25">
          <div className="max-w-4xl mx-auto px-6 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Bienvenue sur ParaPlus
            </h1>
            <p className="max-w-xl text-xl">
              Votre parapharmacie en ligne de confiance. Des produits de qualité
              pour votre santé et votre bien-être.
            </p>
            <Link to="/catalogues">
              <button
                type="button"
                className="cursor-pointer ml-39 mt-11 bg-[#D3F0FF] text-slate-800 px-8 py-3 rounded-lg font-medium hover:brightness-95 transition"
              >
                Découvrir nos produits
              </button>
            </Link>
          </div>
        </div>
      </section>
      <section
        id="avantages"
        className="w-full py-16 px-4 sm:px-8 lg:px-10 bg-white text-slate-800 border-t border-sky-200/70"
      >
        <div className="w-full">
          <div className="text-center mb-10 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-sky-50/95 text-[#0284C7] border border-sky-200/70">
              <i className="fa-solid fa-shield-heart text-[11px] text-[#36A9E1]"></i>
              Pourquoi choisir ParaPlus
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
              Nos <span className="text-[#0284C7]">avantages</span>
            </h2>
          </div>
          <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {avantages.map((item) => (
              <div
                key={item.num}
                className="group w-full bg-white rounded-2xl border border-sky-200/70 shadow-md hover:shadow-xl transform hover:-translate-y-1.5 transition flex flex-col overflow-hidden text-left"
              >
                <div className="p-6 flex flex-col flex-1">
                  <div className="w-full flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-sky-50/95 border border-sky-200/70 flex items-center justify-center group-hover:scale-105 transition">
                      <i
                        className={`${item.icon} text-xl text-[#0284C7]`}
                      ></i>
                    </div>
                    <span className="text-xs font-extrabold text-[#0284C7] bg-sky-50/95 border border-sky-200/70 px-2.5 py-0.5 rounded-full">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="font-bold text-base text-slate-800 mb-1.5">
                    {item.titre}
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="h-1.5 w-full bg-gradient-to-r from-[#36A9E1] to-[#0284C7] opacity-85 group-hover:opacity-100 transition"></div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}