import React from "react";
import LivraisonBanner from "../client/LivraisonBanner";
import ListeArticlesPanier from "../client/ListeArticlesPanier";
export default function ModalPanierCentre({
  isOpen,
  onClose,
  items = [],
  onContinueShopping,
  sousTotal = 0,
  fraisLivraison = 0,
  isFreeShipping = false,
  onUpdateQuantity,
  onRemoveItem,
  onGoCheckout,
}) {
  if (!isOpen) return null;
  const total = Number(sousTotal) + Number(fraisLivraison);
  return (
    <div
      onClick={onClose}
      style={{ zIndex: 10000 }}
      className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-2xl max-h-[88vh] bg-white rounded-2xl border border-sky-100 shadow-2xl flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <h3 className="text-lg sm:text-xl font-extrabold text-[#0284C7]">
              Détails du panier
            </h3>
            <span className="text-xs font-semibold bg-sky-50 text-[#0284C7] border border-sky-200 px-3 py-1 rounded-full">
              {items.reduce((sum, i) => sum + (i.quantity || 1), 0)} article(s)
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl text-gray-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition cursor-pointer"
            aria-label="Fermer"
          >
            <i className="fa-solid fa-xmark text-lg"></i>
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          <LivraisonBanner sousTotal={sousTotal} variant="modal" />
          <ListeArticlesPanier
            items={items}
            onUpdateQuantity={onUpdateQuantity}
            onRemoveItem={onRemoveItem}
          />
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-gray-100 space-y-3">
          <div className="flex justify-between text-sm text-slate-600">
            <span>Sous-total</span>
            <span className="font-semibold">{Number(sousTotal).toFixed(2)} DH</span>
          </div>
          <div className="flex justify-between text-sm text-slate-600">
            <span>Livraison</span>
            <span className={isFreeShipping ? "text-[#0284C7] font-semibold" : ""}>
              {isFreeShipping
                ? "Gratuit"
                : `${Number(fraisLivraison).toFixed(2)} DH`}
            </span>
          </div>
          <div className="flex justify-between text-base sm:text-lg font-extrabold text-[#0284C7] pt-1 border-t border-slate-200/70">
            <span>Total</span>
            <span>{total.toFixed(2)} DH</span>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={onContinueShopping}
              className="flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold bg-white text-slate-700 border border-gray-200 hover:bg-slate-100 transition cursor-pointer"
            >
              Continuer mes achats
            </button>
            <button
              type="button"
              onClick={onGoCheckout}
              className="flex-1 py-2.5 px-4 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#36A9E1] to-[#0284C7] hover:opacity-95 transition cursor-pointer"
            >
              Passer au Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}