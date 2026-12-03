import React, { useState } from "react";
import toast from "react-hot-toast";
import useCartStore from "../../Store/Store";
import useAuthStore from "../../Store/authStore";

export default function FormulaireCommande({ onBack, onSuccess }) {
  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token) || user?.token;

  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({
    nom_complet: user?.nom || "",
    email: user?.email || "",
    telephone: "",
    ville: "",
    adresse: "",
    payment_method: "cash_on_delivery",
  });

  const [cardInfo, setCardInfo] = useState({
    titulaire: "",
    numero: "",
    expiration: "",
    cvv: "",
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    if (form.payment_method === "card") {
      if (
        !cardInfo.titulaire.trim() ||
        cardInfo.numero.replace(/\s/g, "").length < 16 ||
        !cardInfo.expiration.trim() ||
        cardInfo.cvv.trim().length < 3
      ) {
        toast.error("Veuillez remplir correctement les informations de la carte bancaire.");
        return;
      }
    }

    try {
      setSubmitting(true);
      const res = await fetch("http://127.0.0.1:8000/api/commandes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({
          ...form,
          items: items.map((i) => ({
            product_id: i.id,
            quantite: i.quantity || 1,
          })),
        }),
      });

      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(data?.message || "Erreur lors de la commande");
      }

      toast.success("Commande passée avec succès !");
      clearCart();
      onSuccess();
    } catch (err) {
      console.error(err);
      toast.error(err.message || "Erreur lors de la validation");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      id="formulaire-commande-tiroir"
      onSubmit={handleSubmit}
      className="space-y-3 text-sm"
    >
      <button
        type="button"
        onClick={onBack}
        className="text-xs font-semibold text-[#0284C7] flex items-center gap-1.5 cursor-pointer"
      >
        Retour au panier
      </button>
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Nom complet
        </label>
        <input
          type="text"
          required
          value={form.nom_complet}
          onChange={(e) => setForm({ ...form, nom_complet: e.target.value })}
          placeholder="Nom complet"
          className="w-full px-3.5 py-2 bg-sky-50/60 border border-sky-200/80 rounded-xl focus:outline-none focus:bg-white focus:border-[#0284C7]"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Email (pour la confirmation)
        </label>
        <input
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          placeholder="exemple@email.com"
          className="w-full px-3.5 py-2 bg-sky-50/60 border border-sky-200/80 rounded-xl focus:outline-none focus:bg-white focus:border-[#0284C7]"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Téléphone
          </label>
          <input
            type="tel"
            required
            value={form.telephone}
            onChange={(e) => setForm({ ...form, telephone: e.target.value })}
            placeholder="06XXXXXXXX"
            className="w-full px-3.5 py-2 bg-sky-50/60 border border-sky-200/80 rounded-xl focus:outline-none focus:bg-white focus:border-[#0284C7]"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">
            Ville
          </label>
          <input
            type="text"
            required
            value={form.ville}
            onChange={(e) => setForm({ ...form, ville: e.target.value })}
            placeholder="Ville"
            className="w-full px-3.5 py-2 bg-sky-50/60 border border-sky-200/80 rounded-xl focus:outline-none focus:bg-white focus:border-[#0284C7]"
          />
        </div>
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Adresse
        </label>
        <input
          type="text"
          required
          value={form.adresse}
          onChange={(e) => setForm({ ...form, adresse: e.target.value })}
          placeholder="Adresse complète"
          className="w-full px-3.5 py-2 bg-sky-50/60 border border-sky-200/80 rounded-xl focus:outline-none focus:bg-white focus:border-[#0284C7]"
        />
      </div>
      <div>
        <label className="block text-xs font-semibold text-slate-700 mb-1">
          Mode de paiement
        </label>
        <select
          value={form.payment_method}
          onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
          className="w-full px-3.5 py-2 bg-sky-50/60 border border-sky-200/80 rounded-xl focus:outline-none focus:bg-white focus:border-[#0284C7]"
        >
          <option value="cash_on_delivery">Paiement à la livraison</option>
          <option value="card">Carte bancaire</option>
        </select>
      </div>
      {form.payment_method === "card" && (
        <div className="p-3.5 rounded-xl bg-sky-50/90 border border-sky-200 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#0284C7]">
            <span>Informations de la carte</span>
            <i className="fa-brands fa-cc-visa text-base text-[#1A1F71]"></i>
          </div>
          <input
            type="text"
            placeholder="Nom sur la carte"
            value={cardInfo.titulaire}
            onChange={(e) =>
              setCardInfo({ ...cardInfo, titulaire: e.target.value })
            }
            className="w-full px-3 py-2 bg-white border border-sky-200 rounded-lg text-xs focus:outline-none focus:border-[#0284C7]"
          />
          <input
            type="text"
            maxLength={19}
            autoComplete="cc-number"
            placeholder="Numéro de carte (16 chiffres)"
            value={cardInfo.numero}
            onChange={(e) =>
              setCardInfo({ ...cardInfo, numero: e.target.value })
            }
            className="w-full px-3 py-2 bg-white border border-sky-200 rounded-lg text-xs focus:outline-none focus:border-[#0284C7]"
          />

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              maxLength={5}
              autoComplete="cc-exp"
              placeholder="MM/AA"
              value={cardInfo.expiration}
              onChange={(e) =>
                setCardInfo({ ...cardInfo, expiration: e.target.value })
              }
              className="w-full px-3 py-2 bg-white border border-sky-200 rounded-lg text-xs focus:outline-none focus:border-[#0284C7]"
            />
            <input
              type="password"
              maxLength={4}
              autoComplete="cc-csc"
              placeholder="CVV"
              value={cardInfo.cvv}
              onChange={(e) =>
                setCardInfo({ ...cardInfo, cvv: e.target.value })
              }
              className="w-full px-3 py-2 bg-white border border-sky-200 rounded-lg text-xs focus:outline-none focus:border-[#0284C7]"
            />
          </div>
        </div>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="w-full mt-2 bg-gradient-to-r from-[#36A9E1] to-[#0284C7] text-white py-3 rounded-xl font-semibold hover:opacity-95 transition cursor-pointer disabled:opacity-60"
      >
        {submitting ? "Validation..." : "Confirmer la commande"}
      </button>
    </form>
  );
}