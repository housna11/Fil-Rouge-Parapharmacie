import React, { useState } from "react";
import { Link } from "react-router-dom";

const faqData = [
  {
    question: "Quels sont les délais et frais de livraison au Maroc ?",
    answer:
      "Nous livrons partout au Maroc sous 24h à 48h ouvrées. Les frais de livraison varient selon votre ville, et la livraison est 100 % gratuite dès 500 DH d’achat.",
  },
  {
    question: "Quels modes de paiement acceptez-vous ?",
    answer:
      "Vous pouvez régler votre commande en espèces directement à la livraison (Cash on Delivery) en toute sécurité, dès réception et vérification de votre colis.",
  },
  {
    question: "Les produits ParaPlus sont-ils 100 % authentiques ?",
    answer:
      "Oui, tous nos produits sont garantis 100 % authentiques, neufs et proviennent directement des laboratoires et distributeurs officiels agréés au Maroc.",
  },
  {
    question: "Comment passer une commande sur ParaPlus ?",
    answer:
      "Ajoutez simplement vos produits au panier, cliquez sur « Commander maintenant », renseignez vos coordonnées de livraison puis validez. Notre équipe confirme votre commande rapidement.",
  },
  {
    question: "Comment puis-je suivre l’état de ma commande ?",
    answer:
      "Une fois votre commande validée, vous recevez une confirmation et notre service client ou le livreur vous contacte par téléphone avant la livraison.",
  },
  {
    question: "Puis-je retourner ou échanger un produit ?",
    answer:
      "Oui, vous disposez d’un délai de 7 jours après réception pour demander un échange ou un retour, à condition que le produit soit intact, non ouvert et dans son emballage d’origine.",
  },
  {
    question: "Proposez-vous des conseils pour choisir mes produits ?",
    answer:
      "Bien sûr ! Notre équipe est à votre écoute pour vous orienter vers les soins adaptés à votre type de peau, vos cheveux ou vos besoins quotidiens.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="py-16 sm:py-20 bg-slate-50/70 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider text-[#0284C7]">
            Questions fréquentes
          </span>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Tout savoir avant de commander
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Vous ne trouvez pas votre réponse ? Notre équipe ParaPlus est à
            votre écoute pour vous accompagner.
          </p>

          <div className="pt-2">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#0284C7] to-[#36A9E1] text-white text-sm font-bold px-6 py-3.5 rounded-xl shadow-md shadow-sky-500/20 hover:brightness-105 transition"
            >
              <span>Nous contacter</span>
              <i className="fa-solid fa-arrow-right text-xs"></i>
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7 space-y-3.5">
          {faqData.map((item, index) => {
            const isOpen = openIndex === index;

            return (
              <div
                key={index}
                className={`rounded-2xl bg-white transition-all duration-200 ${
                  isOpen
                    ? "border-2 border-[#36A9E1] shadow-sm"
                    : "border border-slate-200/80 hover:border-sky-200"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(index)}
                  className="w-full flex items-center justify-between gap-4 px-5 sm:px-6 py-4 sm:py-5 text-left cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-slate-900">
                    {item.question}
                  </span>

                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-[#0284C7] text-white"
                        : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    <i
                      className={`fa-solid ${
                        isOpen ? "fa-xmark" : "fa-plus"
                      } text-xs`}
                    ></i>
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-0 text-sm text-slate-600 leading-relaxed">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}