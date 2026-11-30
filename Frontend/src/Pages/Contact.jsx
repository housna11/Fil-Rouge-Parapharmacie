import React from "react";
import CoordonneesContact from "../Components/CoordonneesContact";
import CarteLocalisation from "../Components/CarteLocalisation";
import FormContact from "../Components/FormContact";
export default function Contact() {
  return (
    <section className="py-16 sm:py-20 bg-slate-50/70 px-4 sm:px-8 min-h-[75vh]">
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#0284C7]">
            Contactez-nous
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Nous sommes à votre écoute
          </h1>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Une question sur un soin, un conseil personnalisé ou le suivi de votre
            commande ? Notre équipe ParaPlus vous accompagne avec plaisir.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-4">
            <CoordonneesContact />
            <CarteLocalisation />
          </div>
          <div className="lg:col-span-7">
            <FormContact />
          </div>
        </div>
      </div>
    </section>
  );
}