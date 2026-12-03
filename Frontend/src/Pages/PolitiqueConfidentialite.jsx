import React from "react";
import { Link } from "react-router-dom";
const blocs = [
  {
    titre: "1. Données personnelles collectées",
    contenu:
      "Dans le cadre de la création de compte, de la gestion des favoris, du traitement des commandes et des demandes envoyées via le formulaire de contact, ParaPlus peut recueillir votre nom complet, votre adresse e-mail, votre numéro de téléphone et votre adresse de livraison.",
  },
  {
    titre: "2. Finalités de traitement",
    contenu:
      "Vos informations sont utilisées exclusivement pour préparer et livrer vos commandes, répondre à vos demandes d'assistance et améliorer la qualité de nos services. Aucune donnée personnelle n'est vendue ou cédée à des tiers à des fins commerciales non autorisées.",
  },
  {
    titre: "3. Sécurité et conservation des données",
    contenu:
      "ParaPlus met en œuvre des mesures techniques et organisationnelles appropriées afin de protéger vos données contre l'accès non autorisé, la perte ou l'altération. Les données sont conservées pendant la durée strictement nécessaire aux finalités pour lesquelles elles ont été collectées.",
  },
  {
    titre: "4. Gestion de la commande et du compte",
    contenu:
      "Les informations fournies lors de votre navigation et de vos commandes sont traitées afin d'assurer le suivi de votre compte client, la préparation de vos articles cosmétiques et la bonne exécution de la livraison.",
  },
  {
    titre: "5. Contact et assistance confidentialité",
    contenu:
      "Pour toute question relative à la confidentialité de vos informations ou au traitement de vos données par ParaPlus, vous pouvez contacter notre équipe via la page Contact ou à l'adresse contact@paraplus.com.",
  },
];

export default function PolitiqueConfidentialite() {
  return (
    <main className="pt-24 pb-16 px-4 sm:px-8 bg-sky-50/95 text-slate-800 min-h-screen">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl border border-sky-200/70 shadow-md p-6 sm:p-10 space-y-8">
          <div className="border-b border-sky-200/70 pb-6 space-y-2">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-bold bg-sky-50 text-[#0284C7] border border-sky-200/70">
              <i className="fa-solid fa-user-shield text-[11px] text-[#36A9E1]"></i>
              Protection des données
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800">
              Politique de <span className="text-[#0284C7]">Confidentialité</span>
            </h1>
            <p className="text-sm text-slate-700">
              Engagement de ParaPlus envers la sécurité et le respect de votre vie privée
            </p>
          </div>

          <div className="space-y-6">
            {blocs.map((bloc) => (
              <section
                key={bloc.titre}
                className="p-5 rounded-xl bg-sky-50/50 border border-sky-200/60 space-y-2"
              >
                <h2 className="text-base sm:text-lg font-bold text-slate-800">
                  {bloc.titre}
                </h2>
                <p className="text-sm text-slate-700 leading-7">
                  {bloc.contenu}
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
              to="/conditions-vente"
              className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#36A9E1] to-[#0284C7] hover:opacity-95 transition"
            >
              Voir les conditions de vente
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}