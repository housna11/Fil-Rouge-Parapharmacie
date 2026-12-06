import React, { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import {api} from "../Api/api"
export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes("@")) {
      toast.error("Veuillez entrer une adresse e-mail valide");
      return;
    }
    setSubmitting(true);
    try {
      const data = await api.post("/newsletter", { email: trimmed });
      toast.success(
        data?.message || "Merci pour votre inscription à la newsletter ParaPlus"
      );
      setEmail("");
    } catch (error) {
      toast.error(error.message || "Une erreur est survenue.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <footer className="bg-gradient-to-b from-[#E0F2FE] via-[#BAE6FD]/65 to-[#7DD3FC]/55 text-slate-800 pt-14 border-t border-sky-300/80">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <img
              src="/ParaPlus.png"
              alt="ParaPlus"
              className="h-8 w-auto object-contain"
            />
            <h3 className="font-extrabold text-xl tracking-tight text-[#0284C7]">
              Para<span className="text-[#36A9E1]">Plus</span>
            </h3>
          </div>
          <p className="leading-7 text-[15px] sm:text-base font-medium text-slate-700">
            ParaPlus, votre parapharmacie en ligne de confiance et sécurisée.
            Nous facilitons l’accès à des produits fiables et adaptés à vos
            besoins pour une expérience d’achat fluide et agréable.
          </p>
        </div>
        <div className="lg:ml-8">
          <h3 className="font-bold text-sm uppercase tracking-wider text-slate-900 mb-4">
            Liens rapides
          </h3>
          <ul className="space-y-2.5 text-sm font-medium text-slate-700">
            <li>
              <Link to="/" className="hover:text-[#0284C7] transition">
                Accueil
              </Link>
            </li>
            <li>
              <a href="/#avantages" className="hover:text-[#0284C7] transition">
                Nos avantages
              </a>
            </li>
            <li>
              <a href="/apropos" className="hover:text-[#0284C7] transition">
                À propos
              </a>
            </li>
            <li>
              <Link to="/catalogues" className="hover:text-[#0284C7] transition">
                Catalogue
              </Link>
            </li>
            <li>
              <a href="/#faq" className="hover:text-[#0284C7] transition">
                FAQ
              </a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-sm uppercase tracking-wider text-slate-900 mb-4">
            Compte & Informations
          </h3>
          <ul className="space-y-2.5 text-sm font-medium text-slate-700">
            <li>
              <Link
                to="/inscription"
                className="hover:text-[#0284C7] transition"
              >
                Créer votre compte
              </Link>
            </li>
            <li>
              <Link to="/connexion" className="hover:text-[#0284C7] transition">
                Connexion mon compte
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#0284C7] transition">
                Contact
              </Link>
            </li>
            <li>
              <Link
                to="/conditions-vente"
                className="hover:text-[#0284C7] transition"
              >
                Conditions générales de vente
              </Link>
            </li>
            <li>
              <Link
                to="/politique-confidentialite"
                className="hover:text-[#0284C7] transition"
              >
                Politique de confidentialité
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-sm uppercase tracking-wider text-slate-900 mb-4">
            Contact
          </h3>
          <ul className="space-y-3 text-sm font-medium text-slate-800">
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-white border border-sky-200 text-[#0284C7] shadow-2xs flex items-center justify-center shrink-0">
                <i className="fa-solid fa-location-dot text-sm"></i>
              </span>
              <span>Casablanca, 42 Bd Abdelmoumen</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-white border border-sky-200 text-[#0284C7] shadow-2xs flex items-center justify-center shrink-0">
                <i className="fa-solid fa-phone text-sm"></i>
              </span>
              <a
                href="tel:0657375236"
                className="hover:text-[#0284C7] transition"
              >
                0657375236
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-white border border-sky-200 text-[#0284C7] shadow-2xs flex items-center justify-center shrink-0">
                <i className="fa-brands fa-whatsapp text-base"></i>
              </span>
              <a
                href="https://wa.me/212606460945"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#0284C7] transition"
              >
                0606460945
              </a>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-9 h-9 rounded-xl bg-white border border-sky-200 text-[#0284C7] shadow-2xs flex items-center justify-center shrink-0">
                <i className="fa-solid fa-envelope text-sm"></i>
              </span>
              <a
                href="mailto:contact@paraplus.com"
                className="hover:text-[#0284C7] transition"
              >
                contact@paraplus.com
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-3xl mx-auto text-center mt-12 px-6">
        <div className="rounded-2xl bg-white/95 border border-sky-200 p-6 sm:p-8 shadow-xs">
          <h3 className="font-bold text-lg mb-1.5 text-slate-900">
            Newsletter
          </h3>
          <p className="text-sm text-slate-600 mb-5">
            Abonnez-vous à notre newsletter et recevez nos nouveautés, conseils
            et offres exclusives directement dans votre boîte mail.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="flex flex-col sm:flex-row items-center gap-3 max-w-xl mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Votre email"
              className="w-full px-4 py-3 rounded-full bg-sky-50/80 border border-sky-200 text-slate-900 placeholder:text-slate-400 text-sm outline-none focus:bg-white focus:border-[#0284C7] transition"
            />
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto shrink-0 cursor-pointer bg-gradient-to-r from-[#36A9E1] to-[#0284C7] hover:opacity-95 disabled:opacity-60 text-white px-7 py-3 rounded-full font-semibold text-sm shadow-sm transition"
            >
              {submitting ? "Envoi..." : "S'abonner"}
            </button>
          </form>
        </div>
      </div>
      <div className="mt-12 py-5 border-t border-sky-300/80 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs sm:text-sm font-medium text-slate-700">
          <p>© 2025 ParaPlus. Tous droits réservés.</p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            <span className="text-xs text-slate-700 mr-1">Paiement :</span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-sky-200 text-slate-800 text-xs font-bold shadow-2xs">
              <i className="fa-brands fa-cc-visa text-[#1A1F71] text-base"></i>
              Carte bancaire
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-sky-200 text-[#0284C7] text-xs font-bold shadow-2xs">
              <i className="fa-solid fa-money-bill-wave text-xs"></i>
              Paiement à la livraison
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-9 h-9 rounded-xl bg-white border border-sky-200 text-[#0284C7] hover:bg-[#0284C7] hover:text-white shadow-2xs flex items-center justify-center transition"
            >
              <i className="fa-brands fa-instagram text-base"></i>
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-9 h-9 rounded-xl bg-white border border-sky-200 text-[#0284C7] hover:bg-[#0284C7] hover:text-white shadow-2xs flex items-center justify-center transition"
            >
              <i className="fa-brands fa-facebook-f text-sm"></i>
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="w-9 h-9 rounded-xl bg-white border border-sky-200 text-[#0284C7] hover:bg-[#0284C7] hover:text-white shadow-2xs flex items-center justify-center transition"
            >
              <i className="fa-brands fa-tiktok text-sm"></i>
            </a>
            <a
              href="https://wa.me/212606460945"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-9 h-9 rounded-xl bg-white border border-sky-200 text-[#0284C7] hover:bg-[#0284C7] hover:text-white shadow-2xs flex items-center justify-center transition"
            >
              <i className="fa-brands fa-whatsapp text-base"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}