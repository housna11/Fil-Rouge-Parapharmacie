import LivraisonBanner from "../client/LivraisonBanner";
export default function ResumePanier({ sousTotal = 0, onCommander }) {
  return (
    <div className="space-y-4 pt-2">
      <LivraisonBanner sousTotal={sousTotal} />

      <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
        <span className="text-sm font-semibold text-slate-600">
          Sous-total :
        </span>
        <span className="text-xl font-extrabold text-[#0284C7]">
          {Number(sousTotal).toFixed(2)} DH
        </span>
      </div>

      <button
        type="button"
        onClick={onCommander}
        className="w-full bg-gradient-to-r from-[#36A9E1] to-[#0284C7] text-white py-3 rounded-xl font-semibold hover:opacity-95 transition cursor-pointer"
      >
        Valider ma commande
      </button>
    </div>
  );
}