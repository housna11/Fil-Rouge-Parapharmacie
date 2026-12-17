import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import useCartStore from "../../Store/Store";
import useAuthStore from "../../Store/authStore";
import LivraisonBanner from "../client/LivraisonBanner";
import ListeArticlesPanier from "../client/ListeArticlesPanier";
import FormulaireCommande from "../client/FormulaireCommande";
import ResumeTiroirPanier from "../client/ResumeTiroirPanier";
import ModalPanierCentre from "../client/ModalPanierCentre";

export default function TiroirPanier() {
  const location = useLocation();
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const isOpen = useCartStore((state) => state.isOpen);
  const openCart = useCartStore((state) => state.openCart);
  const closeCart = useCartStore((state) => state.closeCart);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token) || user?.token;
  const [showCheckout, setShowCheckout] = useState(false);
  const [showCenterModal, setShowCenterModal] = useState(false);
  useEffect(() => {
    if (location.state?.openCheckout && (user || token) && items.length > 0) {
      openCart();
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setShowCheckout(true);
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [
    location.state,
    user,
    token,
    items.length,
    openCart,
    navigate,
    location.pathname,
  ]);
  if (!isOpen) return null;

  const sousTotal = items.reduce(
    (sum, item) => sum + Number(item.prix) * Number(item.quantity),
    0
  );
  
  const isFreeShipping = sousTotal >= 500;
  const fraisLivraison = 0;
  const handleContinuerAchats = () => {
  setShowCenterModal(false);
  setShowCheckout(false);
  closeCart();
  navigate("/catalogues");
};

  const handleClose = () => {
    setShowCheckout(false);
    setShowCenterModal(false);
    closeCart();
  };

  const handleViewCart = () => {
    setShowCheckout(false);
    setShowCenterModal(true);
  };
 const handleCheckoutClick = () => {
    setShowCenterModal(false);
    if (!user && !token) {
      toast.error("Vous devez être connecté pour commander !");
      handleClose();
      navigate("/connexion", {
        state: {
          from: location.pathname,
          openCheckout: true,
        },
      });
      return;
    }
    if (items.length === 0) {
      toast.error("Votre panier est vide !");
      return;
    }
    setShowCheckout(true);
  };

  return (
    <>
      <div
        onClick={handleClose}
        style={{ zIndex: 9999 }}
        className="fixed inset-0 bg-slate-900/40"
      >
        <aside
          onClick={(e) => e.stopPropagation()}
          className="fixed top-0 right-0 h-screen w-full max-w-lg bg-white shadow-2xl border-l border-sky-100 flex flex-col justify-between p-6 sm:p-7 overflow-y-auto text-sm sm:text-base"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-gray-100 pb-4">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-extrabold text-[#0284C7]">
                  {showCheckout ? "Checkout" : "Mon Panier"}
                </h2>
                <span className="text-xs font-semibold bg-sky-50 text-[#0284C7] border border-sky-200 px-3 py-1 rounded-full">
                  {items.reduce((sum, i) => sum + (i.quantity || 1), 0)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-9 h-9 rounded-xl text-gray-400 hover:text-slate-700 hover:bg-slate-100 flex items-center justify-center transition cursor-pointer"
                aria-label="Fermer"
              >
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>

            {items.length === 0 ? (
              <div className="py-16 text-center space-y-2">
                <i className="fa-solid fa-cart-shopping text-4xl text-sky-200"></i>
                <p className="text-sm sm:text-base text-gray-500">
                  Votre panier est vide.
                </p>
              </div>
            ) : (
              <>
                <LivraisonBanner sousTotal={sousTotal} variant="drawer" />
                {!showCheckout ? (
                  <ListeArticlesPanier
                    items={items}
                    onUpdateQuantity={updateQuantity}
                    onRemoveItem={removeItem}
                  />
                ) : (
                  <FormulaireCommande
                    onBack={() => setShowCheckout(false)}
                    onSuccess={handleClose}
                  />
                )}
              </>
            )}
          </div>
          {items.length > 0 && (
            <ResumeTiroirPanier
              sousTotal={sousTotal}
              fraisLivraison={fraisLivraison}
              isFreeShipping={isFreeShipping}
              showCheckout={showCheckout}
              onViewCart={handleViewCart}
              onCheckout={handleCheckoutClick}
            />
          )}
        </aside>
      </div>
      <ModalPanierCentre
        isOpen={showCenterModal}
        onClose={() => setShowCenterModal(false)}
        onContinueShopping={handleContinuerAchats}
        items={items}
        sousTotal={sousTotal}
        fraisLivraison={fraisLivraison}
        isFreeShipping={isFreeShipping}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onGoCheckout={handleCheckoutClick}
      />
    </>
  );
}