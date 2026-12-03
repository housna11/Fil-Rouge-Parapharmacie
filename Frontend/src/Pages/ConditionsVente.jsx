import React from "react";
import { Link } from "react-router-dom";
const sections = [
  {
    titre: "1. Objet et champ d'application",
    contenu:
      "Les présentes Conditions Générales de Vente (CGV) régissent l'ensemble des commandes de produits cosmétiques passées sur la plateforme en ligne ParaPlus. Toute validation de commande implique l'acceptation pleine et entière des présentes conditions.",
  },
  {
    titre: "2. Produits cosmétiques et authenticité",
    contenu:
      "Tous les produits proposés sur ParaPlus sont des articles cosmétiques sélectionnés et authentiques. Chaque fiche produit précise ses caractéristiques essentielles, sa marque et son prix en Dirhams Marocains (DH).",
  },
  {
    titre: "3. Commandes et disponibilité",
    contenu:
      "Les produits cosmétiques sont proposés dans la limite des stocks disponibles. Lorsqu'un article est en rupture de stock, il est indiqué comme indisponible.",
  },
  {
    titre: "4. Prix et modalités de règlement",
    contenu:
      "Les prix affichés sont exprimés en Dirhams Marocains (DH), toutes taxes comprises. Le règlement s'effectue selon les modes de paiement proposés lors de la validation de la commande (paiement à la livraison ou carte bancaire).",
  },
  {
    titre: "5. Livraison, absence de retour et liste noire",
    contenu:
      "La livraison est assurée à l'adresse renseignée par le client. Aucun retour ni échange n'est accepté après réception de la commande, et ce dans tous les cas. Par ailleurs, si la commande n'est pas réceptionnée lors de la livraison, le client est inscrit sur la liste noire et ses prochaines commandes pourront être refusées.",
  },
  {
    titre: "6. Service client et contact",
    contenu:
      "Pour toute question relative à une commande ou à nos produits cosmétiques, notre équipe reste joignable via la page Contact, par téléphone au 0657375236 ou par e-mail à contact@paraplus.com.",
  },
];

export default function ConditionsVente() {
  return (
    <main className="pt-24 pb-16 px-4 sm:px-8 bg-sky-50/95 text-slate-800 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-sky-200/70 shadow-md p-6 sm:p-10 space-y-8">
          <div className="border-b border-sky-200/70 pb-6 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-sky-50 text-[#0284C7] border border-sky-200/70">
              <i className="fa-solid fa-file-contract text-[11px] text-[#36A9E1]"></i>
              Informations légales
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
              Conditions Générales de <span className="text-[#0284C7]">Vente</span>
            </h1>
            <p className="text-sm text-slate-700">
              Dernière mise à jour : ParaPlus — Parapharmacie en ligne
            </p>
          </div>
          <div className="space-y-6">
            {sections.map((sec) => (
              <section
                key={sec.titre}
                className="p-5 rounded-xl bg-sky-50/50 border border-sky-200/60 space-y-2"
              >
                <h2 className="text-base sm:text-lg font-bold text-slate-800">
                  {sec.titre}
                </h2>
                <p className="text-sm text-slate-700 leading-7">
                  {sec.contenu}
                </p>
              </section>
            ))}
          </div>
          <div className="pt-4 border-t border-sky-200/70 flex flex-col sm:flex-row items-center justify-between gap-4">
            <Link
              to="/"
              className="text-sm font-semibold text-[#0284C7]"
            >
              Retour à l'accueil
            </Link>
            <Link
              to="/contact"
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#36A9E1] to-[#0284C7] hover:opacity-95 transition"
            >
              Contacter le support
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}