export default function LivraisonBanner({ sousTotal = 0, variant = "drawer" }) {
  const seuil = 500;
  const montant = Number(sousTotal) || 0;
  const reste = Math.max(0, seuil - montant);
  const pourcentage = Math.min(100, (montant / seuil) * 100);
  const estGratuit = montant >= seuil;
  const isModal = variant === "modal";
  return (
    <div className="rounded-2xl p-4 mb-4 bg-sky-50/90 border border-sky-200 text-slate-800 space-y-2.5">
      <div className="flex items-start gap-2.5">
        <span className="w-7 h-7 rounded-lg bg-sky-100 text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
          <i
            className={`fa-solid ${
              isModal ? "fa-award" : "fa-bolt"
            } text-sm`}
          ></i>
        </span>

        <div className="text-xs sm:text-sm font-bold text-[#0284C7] leading-snug">
          {isModal ? (
            <p>
              Offre spéciale : Livraison gratuite partout au Maroc dès 500 DH —
              prenez soin de vous sans frais !
            </p>
          ) : (
            <p>Privilège ParaPlus : 500 DH atteints = 0 DH de frais</p>
          )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 text-xs font-semibold bg-white/80 border border-sky-100 rounded-xl px-3 py-2 text-slate-700">
        <span className="flex items-center gap-1.5">
          <i
            className={`fa-solid ${
              estGratuit ? "fa-circle-check text-[#0284C7]" : "fa-box-open text-[#36A9E1]"
            }`}
          ></i>
          {estGratuit ? (
            <span className="text-[#0284C7] font-bold">Avantage activé : 0 DH</span>
          ) : (
            <span>Reste {reste.toFixed(2)} DH pour 0 DH</span>
          )}
        </span>
        <span className="font-bold text-[#0284C7]">{Math.round(pourcentage)}%</span>
      </div>

      <div className="w-full h-2 bg-sky-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-[#36A9E1] rounded-full transition-all duration-300"
          style={{ width: `${pourcentage}%` }}
        />
      </div>
    </div>
  );
}