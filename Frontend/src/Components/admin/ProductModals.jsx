export default function ProductModals({
  showForm,
  formData,
  submitting,
  onChange,
  onSubmit,
  onCloseForm,
  productToDelete,
  deletingId,
  onCloseDelete,
  onConfirmDelete,
  productToView, 
  onCloseView,
  
}) {
  return (
    <>
      {productToView && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-900/45 backdrop-blur-[1px] z-50 p-4">
          <div className="w-full max-w-2xl bg-white border border-sky-100 rounded-2xl shadow-xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                {productToView.marque && (
                  <span className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-sky-50 text-[#1A5788] border border-sky-100">
                    {productToView.marque}
                  </span>
                )}
                <span
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${
                    Number(productToView.stock) <= 0
                      ? "bg-red-50 text-red-600 border-red-200"
                      : "bg-sky-50 text-[#0284C7] border-sky-200"
                  }`}
                >
                  {Number(productToView.stock) <= 0
                    ? "Rupture de stock"
                    : `En stock (${productToView.stock})`}
                </span>
              </div>
              <button
                type="button"
                onClick={onCloseView}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>
            {/* Body (قابل للـ scroll إلا كانت description طويلة) */}
            <div className="p-6 overflow-y-auto grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-[#F5FAFF] rounded-2xl border border-sky-100 flex items-center justify-center p-4 h-64">
                <img
                  src={productToView.image}
                  alt={productToView.nom}
                  className="max-h-full w-full object-contain"
                />
              </div>

              <div className="flex flex-col gap-4">
                <div>
                  <h2 className="text-xl font-bold text-[#1A5788]">
                    {productToView.nom}
                  </h2>
                  <p className="text-2xl font-extrabold text-slate-800 mt-1">
                    {productToView.prix}{" "}
                    <span className="text-sm font-semibold text-[#0284C7]">
                      DH
                    </span>
                  </p>
                </div>

                <div className="border-t border-slate-100 pt-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                    Description complète
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                    {productToView.description || "Aucune description disponible."}
                  </p>
                </div>
              </div>
            </div>
            <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={onCloseView}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl transition cursor-pointer"
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
      {productToDelete && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-900/45 backdrop-blur-[1px] z-50 p-4">
          <div className="w-full max-w-md bg-white border border-sky-100 p-6 rounded-2xl shadow-xl space-y-5">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#0284C7] flex items-center justify-center shrink-0">
                <i className="fa-solid fa-circle-info text-lg"></i>
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-800">
                  Confirmer la suppression
                </h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Voulez-vous vraiment supprimer le produit{" "}
                  <span className="font-semibold text-slate-700">
                    {productToDelete.nom}
                  </span>{" "}
                  ? Cette action est définitive.
                </p>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                disabled={deletingId === productToDelete.id}
                onClick={onCloseDelete}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="button"
                disabled={deletingId === productToDelete.id}
                onClick={onConfirmDelete}
                className="px-4 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl shadow-sm transition cursor-pointer disabled:opacity-50"
              >
                {deletingId === productToDelete.id
                  ? "Suppression..."
                  : "Confirmer"}
              </button>
            </div>
          </div>
        </div>
      )}
      {showForm && (
        <div className="fixed inset-0 flex items-center justify-center bg-slate-900/45 backdrop-blur-[1px] z-50 p-4">
          <form
            onSubmit={onSubmit}
            className="w-full max-w-lg bg-white border border-sky-100 p-6 rounded-2xl shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h2 className="text-lg font-bold text-[#1A5788]">
                {formData.id ? "Modifier le produit" : "Nouveau produit"}
              </h2>
              <button
                type="button"
                onClick={onCloseForm}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <i className="fa-solid fa-xmark text-lg"></i>
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Nom du produit
                </label>
                <input
                  name="nom"
                  required
                  value={formData.nom}
                  onChange={onChange}
                  placeholder="Ex: Gel Nettoyant"
                  className="w-full px-3 py-2 text-sm bg-[#F5FAFF] border border-sky-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 focus:border-[#0284C7]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Marque
                </label>
                <input
                  name="marque"
                  required
                  value={formData.marque}
                  onChange={onChange}
                  placeholder="Ex: La Roche-Posay"
                  className="w-full px-3 py-2 text-sm bg-[#F5FAFF] border border-sky-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 focus:border-[#0284C7]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Description
              </label>
              <textarea
                name="description"
                rows="3"
                value={formData.description}
                onChange={onChange}
                placeholder="Description courte du produit..."
                className="w-full px-3 py-2 text-sm bg-[#F5FAFF] border border-sky-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 focus:border-[#0284C7]"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Prix (DH)
                </label>
                <input
                  name="prix"
                  type="number"
                  min="0"
                  step="0.01"
                  required
                  value={formData.prix}
                  onChange={onChange}
                  placeholder="Ex: 145"
                  className="w-full px-3 py-2 text-sm bg-[#F5FAFF] border border-sky-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 focus:border-[#0284C7]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Stock
                </label>
                <input
                  name="stock"
                  type="number"
                  min="0"
                  step="1"
                  required
                  value={formData.stock}
                  onChange={onChange}
                  placeholder="Ex: 20"
                  className="w-full px-3 py-2 text-sm bg-[#F5FAFF] border border-sky-200/80 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#0284C7]/30 focus:border-[#0284C7]"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Image du produit
              </label>
              <label className="relative group block h-40 w-full rounded-2xl border-2 border-dashed border-sky-200 hover:border-[#0284C7] bg-[#F5FAFF] overflow-hidden cursor-pointer transition">
                <input
                  name="image"
                  type="file"
                  accept="image/*"
                  onChange={onChange}
                  className="sr-only"
                />
                {formData.imagePreview ? (
                  <>
                    <img
                      src={formData.imagePreview}
                      alt="Aperçu du produit"
                      className="w-full h-full object-contain p-3 bg-white"
                    />
                    <div className="absolute inset-0 bg-slate-900/55 opacity-0 group-hover:opacity-100 transition flex flex-col items-center justify-center text-white gap-1">
                      <i className="fa-solid fa-camera text-lg"></i>
                      <span className="text-xs font-semibold">
                        Changer l&apos;image
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center px-4 gap-1.5">
                    <div className="w-10 h-10 rounded-xl bg-sky-100 text-[#0284C7] flex items-center justify-center">
                      <i className="fa-solid fa-cloud-arrow-up text-lg"></i>
                    </div>
                    <span className="text-xs font-semibold text-slate-700">
                      Cliquer pour importer une image
                    </span>
                    <span className="text-[11px] text-slate-400">
                      PNG, JPG, WEBP
                    </span>
                  </div>
                )}
              </label>
              {formData.image && (
                <p className="text-[11px] text-[#0284C7] mt-1.5 truncate">
                  {formData.image.name}
                </p>
              )}
            </div>
            <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={onCloseForm}
                className="px-4 py-2 text-xs font-semibold text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl transition cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2 text-xs font-semibold text-white bg-[#0284C7] hover:bg-[#0369A1] rounded-xl shadow-sm transition disabled:opacity-50 cursor-pointer"
              >
                {submitting
                  ? "Enregistrement..."
                  : formData.id
                  ? "Enregistrer les modifications"
                  : "Ajouter le produit"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}