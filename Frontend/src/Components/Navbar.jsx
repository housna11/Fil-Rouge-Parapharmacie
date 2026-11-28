import React from "react";
import { Link } from "react-router-dom";
import useCartStore from "../Store/Store";
import useAuthStore from "../Store/authStore";

export default function Navbar() {
  const items = useCartStore((state) => state.items);
  const { user, isAuth, logout } = useAuthStore();

  const totalItems = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

  return (
    <nav className="bg-sky-50/95 backdrop-blur-md text-slate-800 h-16 fixed top-0 left-0 w-full z-50 border-b border-sky-200/70 px-4 sm:px-8 flex items-center justify-between">
      {/* Logo */}
      <Link to="/" className="flex items-center gap-2.5 shrink-0">
        <img
          src="/ParaPlus.png"
          alt="ParaPlus"
          className="h-9 w-auto object-contain"
        />
        <span className="font-extrabold text-lg tracking-tight text-[#0284C7] hidden sm:inline">
          Para<span className="text-[#36A9E1]">Plus</span>
        </span>
      </Link>

      {/* Liens */}
      <ul className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-700">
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
          <a href="/#apropos" className="hover:text-[#0284C7] transition">
            À propos
          </a>
        </li>
        <li>
          <Link to="/catalogues" className="hover:text-[#0284C7] transition">
            Catalogue
          </Link>
        </li>

        {user?.role === "admin" && (
          <li>
            <Link
              to="/dashboard"
              className="text-[#0284C7] font-semibold hover:text-[#36A9E1] transition"
            >
              Dashboard
            </Link>
          </li>
        )}
      </ul>

      {/* Actions */}
      <div className="flex items-center gap-3 shrink-0">
        <Link
          to="/panier"
          className="relative p-2 rounded-xl text-slate-700 hover:bg-white hover:text-[#0284C7] transition"
          aria-label="Panier"
        >
          <i className="fa-solid fa-cart-shopping text-lg"></i>
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-[#0284C7] text-white rounded-full text-[11px] font-bold min-w-5 h-5 px-1 flex items-center justify-center">
              {totalItems}
            </span>
          )}
        </Link>

        {!isAuth ? (
          <>
            <Link
              to="/connexion"
              className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0284C7] hover:bg-white transition"
            >
              Connexion
            </Link>
            <Link
              to="/inscription"
              className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-[#36A9E1] to-[#0284C7] hover:opacity-95 transition"
            >
              Inscription
            </Link>
          </>
        ) : (
          <button
            type="button"
            onClick={logout}
            className="px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 bg-white border border-sky-200 hover:text-[#0284C7] transition cursor-pointer"
          >
            Déconnexion
          </button>
        )}
      </div>
    </nav>
  );
}