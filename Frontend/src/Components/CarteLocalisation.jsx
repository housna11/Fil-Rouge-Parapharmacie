import React from "react";

const MAP_EMBED_URL =
  "https://www.google.com/maps?q=Gare+de+Kenitra,+Morocco&output=embed";

export default function CarteLocalisation() {
  return (
    <div className="rounded-2xl overflow-hidden border border-slate-200/80 bg-white shadow-xs">
      <iframe
        title="Localisation ParaPlus"
        src={MAP_EMBED_URL}
        className="w-full h-56 border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}