import React from "react";
export default function CoordonneesContact() {
  return (
    <div className="rounded-2xl bg-white border border-slate-200/80 p-6 space-y-5">
      <div className="flex items-start gap-3.5">
        <span className="w-10 h-10 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0">
          <i className="fa-solid fa-location-dot"></i>
        </span>
        <div>
          <p className="text-xs font-bold uppercase text-slate-400">
            Localisation
          </p>
          <p className="text-sm font-bold text-slate-800 mt-0.5">
            Kénitra, Maroc
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3.5">
        <span className="w-10 h-10 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0">
          <i className="fa-solid fa-phone"></i>
        </span>
        <div>
          <p className="text-xs font-bold uppercase text-slate-400">
            Téléphone / WhatsApp
          </p>
          <p className="text-sm font-bold text-slate-800 mt-0.5">
            +212 6 00 00 00 00
          </p>
        </div>
      </div>
      <div className="flex items-start gap-3.5">
        <span className="w-10 h-10 rounded-xl bg-sky-50 text-[#0284C7] flex items-center justify-center shrink-0">
          <i className="fa-solid fa-envelope"></i>
        </span>
        <div>
          <p className="text-xs font-bold uppercase text-slate-400">
            Email
          </p>
          <p className="text-sm font-bold text-slate-800 mt-0.5">
            contact@paraplus.ma
          </p>
        </div>
      </div>
    </div>
  );
}