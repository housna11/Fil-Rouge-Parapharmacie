import React from "react";

export default function ResumeTiroirPanier({
  sousTotal = 0,
  fraisLivraison = 0,
  isFreeShipping = false,
  showCheckout = false,
  onViewCart,
  onCheckout,
}) {
  const total = Number(sousTotal) + Number(fraisLivraison);

  return (
    <div className="border-t border-sky-100 pt-4 mt-4 space-y-2.5 text-sm bg-white">
      <div className="flex justify-between text-slate-600 font-medium">
        <span>Sous-total</span>
        <span className="font-semibold text-slate-800">
          {Number(sousTotal).toFixed(2)} DH
        </span>
      </div>

      <div className="flex justify-between text-slate-600 font-medium">
        <span>Livraison</span>
        <span
          className={
            isFreeShipping
              ? "text-[#0284C7] bg-sky-50 border border-sky-200 px-2.5 py-0.5 rounded-full text-xs font-bold"
              : "font-semibold text-slate-800"
          }
        >
          {isFreeShipping
            ? "Gratuite"
            : `${Number(fraisLivraison).toFixed(2)} DH`}
        </span>
      </div>

      <div className="flex justify-between items-center text-base sm:text-lg font-extrabold text-[#0284C7] pt-2 border-t border-slate-100">
        <span>Total</span>
        <span>{total.toFixed(2)} DH</span>
      </div>

      {!showCheckout && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
          <button
            type="button"
            onClick={onViewCart}
            className="py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold bg-sky-50 text-[#0284C7] border border-sky-200 hover:bg-sky-100/70 transition cursor-pointer flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-eye"></i>
            <span>View Cart</span>
          </button>

          <button
            type="button"
            onClick={onCheckout}
            className="py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#36A9E1] to-[#0284C7] hover:opacity-95 transition cursor-pointer flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-bag-shopping"></i>
            <span>Commander maintenant</span>
          </button>
        </div>
      )}
    </div>
  );
}