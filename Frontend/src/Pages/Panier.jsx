import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useCartStore from "../Store/Store";
import useAuthStore from "../Store/authStore";
import toast from "react-hot-toast";
import ListeArticlesPanier from "../Components/client/ListeArticlesPanier";
import ResumePanier from "../Components/client/ResumePanier";

export default function Panier() {
  const navigate = useNavigate();
  const items = useCartStore((state) => state.items);
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token) || user?.token;

  const sousTotal = items.reduce(
    (sum, item) => sum + Number(item.prix) * Number(item.quantity),
    0
  );

  const handlePasserCommande = () => {
    if (!user && !token) {
      toast.error("Vous devez être connecté pour commander !");
      navigate("/connexion");
      return;
    }

    if (items.length === 0) {
      toast.error("Votre panier est vide !");
      return;
    }

    navigate("/validation-commande");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 pt-24 pb-12 px-4">
      <div className="w-full max-w-xl bg-white p-6 sm:p-8 rounded-2xl border border-sky-100 shadow-sm space-y-5">
        <div className="flex items-center justify-between border-b border-gray-100 pb-4">
          <h2 className="text-2xl font-extrabold text-[#0284C7]">
            Mon Panier
          </h2>
          <span className="text-xs font-semibold bg-sky-50 text-[#0284C7] border border-sky-200 px-3 py-1 rounded-full">
            {items.reduce((sum, i) => sum + i.quantity, 0)} article(s)
          </span>
        </div>

        {items.length === 0 ? (
          <div className="text-center py-8 space-y-4">
            <p className="text-gray-500 text-sm">Votre panier est vide.</p>
            <Link
              to="/catalogues"
              className="inline-block px-5 py-2.5 rounded-xl text-xs font-semibold bg-[#36A9E1] text-white hover:bg-[#0284C7] transition"
            >
              Découvrir le catalogue
            </Link>
          </div>
        ) : (
          <>
            <ListeArticlesPanier
              items={items}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeItem}
            />

            <ResumePanier
              sousTotal={sousTotal}
              onCommander={handlePasserCommande}
            />
          </>
        )}
      </div>
    </div>
  );
}