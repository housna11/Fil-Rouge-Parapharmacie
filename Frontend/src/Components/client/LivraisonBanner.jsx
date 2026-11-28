export default function LivraisonBanner({ sousTotal = 0 }) {
  const seuil = 500;
  const montant = Number(sousTotal) || 0;
  const reste = Math.max(0, seuil - montant);
  const pourcentage = Math.min(100, (montant / seuil) * 100);
  const estGratuit = montant >= seuil;

  return (
    <div className="bg-sky-50 border border-sky-200 rounded-xl p-3.5 mb-4 space-y-2">
      <div className="flex items-center gap-2 text-xs sm:text-sm">
        <i
          className={`fa-solid ${
            estGratuit ? "fa-circle-check text-[#0284C7]" : "fa-truck text-[#36A9E1]"
          }`}
        ></i>
        {estGratuit ? (
          <span className="font-semibold text-[#0284C7]">
            Livraison gratuite débloquée (dès 500 DH) !
          </span>
        ) : (
          <span className="text-slate-700">
            Plus que{" "}
            <strong className="text-[#0284C7]">{reste.toFixed(2)} DH</strong>{" "}
            pour la <strong>livraison gratuite</strong>
          </span>
        )}
      </div>

      <div className="w-full h-2 bg-sky-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#36A9E1] to-[#0284C7] transition-all duration-300"
          style={{ width: `${pourcentage}%` }}
        />
      </div>
    </div>
  );
}