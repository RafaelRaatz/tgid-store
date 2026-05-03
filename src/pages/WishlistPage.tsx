import { Link } from "react-router-dom";
import { useWishlistStore } from "@/store/wishlistStore";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/utils/formatters";
import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";

export function WishlistPage() {
  const { items, toggleFavorite } = useWishlistStore();
  const { addItem } = useCartStore();

  const handleAddToCart = (product: (typeof items)[0]) => {
    addItem(product);
    toast.success("Adicionado ao carrinho!", { icon: "🛒" });
  };

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-3 mb-8">
          <Link to="/" className="btn-ghost">
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div>
            <h1 className="font-display font-bold text-2xl flex items-center gap-2">
              <Heart className="w-6 h-6 text-red-400 fill-current" />
              Meus Favoritos
            </h1>
            <p className="text-slate-400 text-sm mt-0.5">
              {items.length} {items.length === 1 ? "produto" : "produtos"}
            </p>
          </div>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-5">
            <div className="w-20 h-20 rounded-full bg-surface-card border border-surface-border flex items-center justify-center">
              <Heart className="w-10 h-10 text-slate-600" />
            </div>
            <div className="text-center">
              <h2 className="font-display font-semibold text-lg text-slate-400">
                Lista de favoritos vazia
              </h2>
              <p className="text-slate-600 text-sm mt-1">
                Adicione produtos que você gostou para encontrá-los facilmente.
              </p>
            </div>
            <Link to="/" className="btn-primary">
              Explorar produtos
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {items.map((product) => (
              <div key={product.id} className="card group animate-fade-in">
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <button
                    onClick={() => {
                      toggleFavorite(product);
                      toast.success("Removido dos favoritos", { icon: "💔" });
                    }}
                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-red-500/80 backdrop-blur-sm border border-red-400 flex items-center justify-center text-white hover:bg-red-600 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="p-4">
                  <p className="text-[11px] font-medium text-brand-400 uppercase tracking-wider mb-1">
                    {product.category}
                  </p>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="font-display font-semibold text-sm leading-tight hover:text-brand-400 transition-colors line-clamp-2 mb-3">
                      {product.name}
                    </h3>
                  </Link>
                  <div className="flex items-center justify-between">
                    <p className="font-display font-bold text-lg">
                      {formatPrice(product.price)}
                    </p>
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={product.stock === 0}
                      className="btn-primary text-sm px-3 py-2"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
