import React, { useState } from "react";
import toast from "react-hot-toast";
import { api } from "../Api/api";

export default function FormContact({ onSuccess }) {
  const [formData, setFormData] = useState({
    nom: "",
    telephone: "",
    email: "",
    sujet: "Demande d'information",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (
      !formData.nom.trim() ||
      !formData.telephone.trim() ||
      !formData.message.trim()
    ) {
      setError(
        "Veuillez renseigner votre nom, un téléphone ou email, ainsi que votre message."
      );
      return;
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        setError("Veuillez saisir une adresse email valide.");
        return;
      }
    }
    setSending(true);
    try {
      await api.post("/contact", {
        nom: formData.nom.trim(),
        telephone: formData.telephone.trim(),
        email: formData.email.trim() || null,
        sujet: formData.sujet.trim() || "Demande d'information",
        message: formData.message.trim(),
      });

      setError("");
      toast(
        "Votre message a bien été envoyé. Notre équipe vous répondra rapidement",
        {
          icon: <i className="fa-solid fa-arrow-right text-[#0284C7]"></i>,
          style: {
            border: "1px solid #bae6fd",
            color: "#0f172a",
            background: "#ffffff",
          },
        }
      );
      setFormData({
        nom: "",
        telephone: "",
        email: "",
        sujet: "Demande d'information",
        message: "",
      });
      if (onSuccess) onSuccess();
    } catch (err) {
      console.error(err);
      setError(
        "Impossible d'envoyer le message . Réessayez une encore une fois"
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full rounded-2xl bg-white border border-slate-200/90 p-6 sm:p-7 space-y-4 shadow-xs"
    >
      <div className="flex items-center gap-3 pb-4 border-b border-slate-100">
        <span className="w-10 h-10 rounded-xl bg-sky-50 text-[#0284C7] border border-sky-100 flex items-center justify-center shrink-0">
          <i className="fa-solid fa-paper-plane text-sm"></i>
        </span>
        <div>
          <h2 className="text-base sm:text-lg font-extrabold text-slate-900">
            Envoyer un message
          </h2>
          <p className="text-xs text-slate-500">
            Les champs marqués d&apos;un{" "}
            <span className="text-[#0284C7] font-bold">*</span> sont
            obligatoires.
          </p>
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1.5">
          Nom complet <span className="text-[#0284C7]">*</span>
        </label>
        <div className="relative flex items-center">
          <i className="fa-regular fa-user text-slate-400 text-xs absolute left-3.5 pointer-events-none"></i>
          <input
            type="text"
            name="nom"
            required
            value={formData.nom}
            onChange={handleChange}
            placeholder="Ex. Salma Bennani"
            className="w-full rounded-xl border border-slate-200 pl-9 pr-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] transition"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Téléphone <span className="text-[#0284C7]">*</span>
          </label>
          <div className="relative flex items-center">
            <i className="fa-solid fa-phone text-slate-400 text-xs absolute left-3.5 pointer-events-none"></i>
            <input
              type="tel"
              name="telephone"
              required
              value={formData.telephone}
              onChange={handleChange}
              placeholder="06 XX XX XX XX"
              className="w-full rounded-xl border border-slate-200 pl-9 pr-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] transition"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Email{" "}
            <span className="text-[11px] font-normal text-slate-400">
              (optionnel)
            </span>
          </label>
          <div className="relative flex items-center">
            <i className="fa-regular fa-envelope text-slate-400 text-xs absolute left-3.5 pointer-events-none"></i>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="nom@exemple.ma"
              className="w-full rounded-xl border border-slate-200 pl-9 pr-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] transition"
            />
          </div>
        </div>
      </div>
      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1.5">
          Sujet{" "}
          <span className="text-[11px] font-normal text-slate-400">
            (optionnel)
          </span>
        </label>
        <div className="relative flex items-center">
          <i className="fa-solid fa-tag text-slate-400 text-xs absolute left-3.5 pointer-events-none"></i>
          <select
            name="sujet"
            value={formData.sujet}
            onChange={handleChange}
            className="w-full rounded-xl border border-slate-200 pl-9 pr-8 py-2.5 text-sm text-slate-800 bg-white focus:outline-none focus:border-[#0284C7] transition"
          >
            <option value="Demande d'information">
              Demande d&apos;information
            </option>
            <option value="Conseil produit">Conseil produit</option>
            <option value="Suivi de commande">Suivi de commande</option>
            <option value="Partenariat parapharmacie">
              Partenariat parapharmacie
            </option>
            <option value="Autre demande">Autre demande</option>
          </select>
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <label className="block text-xs font-bold text-slate-700">
            Message <span className="text-[#0284C7]">*</span>
          </label>
          <span className="text-[11px] font-medium text-slate-400">
            {formData.message.length} caractères
          </span>
        </div>
        <textarea
          name="message"
          rows="4"
          required
          value={formData.message}
          onChange={handleChange}
          placeholder="Décrivez votre demande..."
          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none focus:border-[#0284C7] transition resize-none"
        />
      </div>
      <button
        type="submit"
        disabled={sending}
        className="w-full py-3 px-5 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-[#0284C7] to-[#36A9E1] shadow-md shadow-sky-500/20 hover:brightness-105 disabled:opacity-60 transition cursor-pointer flex items-center justify-center gap-2"
      >
        <i
          className={`fa-solid ${
            sending ? "fa-spinner fa-spin" : "fa-arrow-right"
          } text-xs`}
        ></i>
        <span>{sending ? "Envoi en cours..." : "Envoyer le message"}</span>
      </button>

      {error && (
        <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5">
          {error}
        </p>
      )}
    </form>
  );
}