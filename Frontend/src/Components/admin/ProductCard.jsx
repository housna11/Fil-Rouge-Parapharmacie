import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import useAuthStore from "../../Store/authStore";
import ProductModals from "../../Components/admin/ProductModals";
const API_URL = "http://localhost:8000/api";
const EMPTY_FORM = {
  id: null,
  nom: "",
  marque: "",
  description: "",
  prix: "",
  stock: "",
  image: null,
  imagePreview: "",
};
export default function ProductsManagement() {
  const token = useAuthStore((state) => state.token);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [productToDelete, setProductToDelete] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [productToView, setProductToView] = useState(null);
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/products`);
      if (!res.ok) throw new Error("Erreur chargement produits");
      const data = await res.json();
      setProducts(Array.isArray(data) ? data : data.data || []);
    } catch (err) {
      console.error(err);
      toast.error("Impossible de charger les produits.");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchProducts();
  }, []);
  const openAddModal = () => {
    setFormData(EMPTY_FORM);
    setShowForm(true);
  };
  const handleEdit = (product) => {
    setFormData({
      id: product.id,
      nom: product.nom || "",
      marque: product.marque || "",
      description: product.description || "",
      prix: product.prix ?? "",
      stock: product.stock ?? "",
      image: null,
      imagePreview: product.image || "",
    });
    setShowForm(true);
  };
  const handleChange = (e) => {
  const { name, value, files } = e.target;
  if (name === "image") {
    const file = files?.[0] || null;
    if (!file) {
      setFormData((prev) => ({ ...prev, image: null }));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setFormData((prev) => ({
        ...prev,
        image: file,
        imagePreview: typeof reader.result === "string" ? reader.result : prev.imagePreview,
      }));
    };
    reader.readAsDataURL(file);
    return;
  }
  setFormData((prev) => ({ ...prev, [name]: value }));
};
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const payload = new FormData();
      payload.append("nom", formData.nom);
      payload.append("marque", formData.marque);
      payload.append("description", formData.description);
      payload.append("prix", formData.prix);
      payload.append("stock", formData.stock);
      if (formData.image) payload.append("image", formData.image);
      if (formData.id) payload.append("_method", "PUT");
      const url = formData.id
        ? `${API_URL}/products/${formData.id}`
        : `${API_URL}/products`;

      const res = await fetch(url, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` },
        body: payload,
      });

      if (!res.ok) throw new Error("Erreur serveur");
      const savedProduct = await res.json();
      const productItem = savedProduct.product || savedProduct;
      setProducts((prev) =>
        formData.id
          ? prev.map((p) => (p.id === productItem.id ? productItem : p))
          : [productItem, ...prev]
      );
      toast.success(
        formData.id
          ? "Produit modifié avec succès !"
          : "Produit ajouté avec succès !"
      );
      setFormData(EMPTY_FORM);
      setShowForm(false);
    } catch (err) {
      console.error(err);
      toast.error("Une erreur est survenue lors de l'enregistrement.");
    } finally {
      setSubmitting(false);
    }
  };
  const confirmDelete = async () => {
    if (!productToDelete) return;
    const id = productToDelete.id;
    try {
      setDeletingId(id);
      const res = await fetch(`${API_URL}/products/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Erreur suppression");
      setProducts((prev) => prev.filter((p) => p.id !== id));
      setProductToDelete(null);
      toast.success("Produit supprimé avec succès");
    } catch (err) {
      console.error(err);
      toast.error("Impossible de supprimer ce produit.");
    } finally {
      setDeletingId(null);
    }
  };
  const getStockBadge = (stock) => {
    const qty = Number(stock);
    if (qty <= 0) {
      return {
        label: "Rupture",
        classes: "bg-red-50 text-red-600 border-red-200",
      };
    }
    return {
      label: qty <= 5 ? `Stock faible (${qty})` : `En stock (${qty})`,
      classes: "bg-sky-50 text-[#0284C7] border-sky-200",
    };
  };
  const filteredProducts = products.filter((p) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      (p.nom || "").toLowerCase().includes(q) ||
      (p.marque || "").toLowerCase().includes(q)
    );
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-sky-200 border-t-[#0284C7] rounded-full animate-spin"></div>
          <p className="text-sm text-slate-500 font-medium">
            Chargement des produits...
          </p>
        </div>
      </div>
    );
  }
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Gestion des produits
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Ajoutez, modifiez ou supprimez les produits de votre parapharmacie
          </p>
        </div>
        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
        >
          <i className="fa-solid fa-plus"></i>
          Ajouter un produit
        </button>
      </div>

      <div className="bg-white p-4 rounded-2xl border border-sky-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <i className="fa-solid fa-magnifying-glass text-slate-400 text-sm absolute left-3.5 top-1/2 -translate-y-1/2"></i>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom ou marque..."
            className="w-full pl-10 pr-4 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-[#0284C7] transition"
          />
        </div>
        <span className="text-xs font-semibold text-slate-500 bg-sky-50 px-3.5 py-1.5 rounded-lg self-start sm:self-auto">
          {filteredProducts.length} produit(s)
        </span>
      </div>
      <ProductModals
        showForm={showForm}
        formData={formData}
        submitting={submitting}
        onChange={handleChange}
        onSubmit={handleSubmit}
        onCloseForm={() => setShowForm(false)}
        productToDelete={productToDelete}
        deletingId={deletingId}
        onCloseDelete={() => setProductToDelete(null)}
        onConfirmDelete={confirmDelete}
        productToView={productToView}               
        onCloseView={() => setProductToView(null)}
      />
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredProducts.map((p) => {
            const stockBadge = getStockBadge(p.stock);
            const isDeleting = deletingId === p.id;
            return (
              <div
                key={p.id}
                className="group bg-white rounded-2xl border border-sky-100 shadow-sm hover:shadow-md hover:border-sky-200 transition-all overflow-hidden flex flex-col"
              >
                <div className="relative h-48 bg-[#F5FAFF] flex items-center justify-center p-5 border-b border-sky-50">
                  {p.marque && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white text-[#1A5788] border border-sky-100 shadow-2xs">
                      {p.marque}
                    </span>
                  )}
                  <span
                    className={`absolute top-3 right-3 px-2.5 py-1 rounded-full text-[11px] font-semibold border ${stockBadge.classes}`}
                  >
                    {stockBadge.label}
                  </span>
                  <img
                    src={p.image}
                    alt={p.nom}
                    className="max-h-36 w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h3 className="text-base font-bold text-[#1A5788] line-clamp-1">
                      {p.nom}
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed line-clamp-2 min-h-[2.5rem]">
                      {p.description || "Aucune description disponible."}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                    <div>
                      <span className="text-[11px] uppercase tracking-wider text-slate-400 block">
                        Prix unitaire
                      </span>
                      <span className="text-lg font-extrabold text-slate-800">
                        {p.prix}{" "}
                        <span className="text-xs font-semibold text-[#0284C7]">
                          DH
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setProductToView(p)}
                        title="Voir les détails"
                        className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 hover:bg-[#1A5788] hover:text-white border border-slate-200 flex items-center justify-center transition cursor-pointer"
                      >
                        <i className="fa-regular fa-eye text-sm"></i>
                      </button>
                      <button
                        onClick={() => handleEdit(p)}
                        title="Modifier"
                        className="w-9 h-9 rounded-xl bg-sky-50 text-[#0284C7] hover:bg-[#0284C7] hover:text-white border border-sky-200/70 flex items-center justify-center transition cursor-pointer"
                      >
                        <i className="fa-regular fa-pen-to-square text-sm"></i>
                      </button>
                      <button
                        disabled={isDeleting}
                        onClick={() => setProductToDelete(p)}
                        title="Supprimer"
                        className="w-9 h-9 rounded-xl bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-[#0284C7] border border-slate-200 flex items-center justify-center transition cursor-pointer disabled:opacity-50"
                      >
                        <i className="fa-solid fa-trash text-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-sky-100 p-12 text-center text-slate-400 text-sm">
          Aucun produit trouvé.
        </div>
      )}
    </div>
  );
}