export default function ListeArticlesPanier({
  items = [],
  onUpdateQuantity,
  onRemoveItem,
}) {
  return (
    <div className="divide-y divide-gray-100">
      {items.map((item) => (
        <div
          key={item.id}
          className="py-3 flex items-center justify-between gap-3 text-sm"
        >
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-slate-800 truncate">{item.nom}</p>
            <p className="text-xs text-gray-400">
              {Number(item.prix).toFixed(2)} DH / unité
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity <= 1}
              className="w-7 h-7 bg-slate-100 hover:bg-sky-50 hover:text-[#0284C7] rounded-lg font-bold disabled:opacity-40 transition cursor-pointer"
            >
              -
            </button>
            <span className="w-6 text-center font-semibold text-slate-700">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
              className="w-7 h-7 bg-slate-100 hover:bg-sky-50 hover:text-[#0284C7] rounded-lg font-bold transition cursor-pointer"
            >
              +
            </button>
          </div>

          <span className="font-bold text-slate-800 w-24 text-right">
            {(Number(item.prix) * item.quantity).toFixed(2)} DH
          </span>

          <button
            type="button"
            onClick={() => onRemoveItem(item.id)}
            className="text-gray-400 hover:text-[#0284C7] transition cursor-pointer p-1"
            title="Supprimer"
          >
            <i className="fa-solid fa-trash"></i>
          </button>
        </div>
      ))}
    </div>
  );
}