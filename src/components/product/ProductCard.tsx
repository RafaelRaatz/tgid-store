import { memo } from "react";
import { Link } from "react-router-dom";
import { ShoppingCart, Heart, Star, Eye, Package } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatPrice } from "@/utils/formatters";
import type { Product } from "@/types";
import toast from "react-hot-toast";
import clsx from "clsx";

interface Props {
  product: Product;
  style?: React.CSSProperties;
}

export const ProductCard = memo(({ product, style }: Props) => {
  const { addItem, items } = useCartStore();
  const { toggleFavorite, isFavorite } = useWishlistStore();

  const inCart = items.some((i) => i.id === product.id);
  const cartItem = items.find((i) => i.id === product.id);
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 3;
  const isWishlisted = isFavorite(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (outOfStock) return;
    if (cartItem && cartItem.quantity >= product.stock) {
      toast.error("Quantidade máxima em estoque atingida");
      return;
    }
    addItem(product);
    toast.success(
      `${product.name.split(" ").slice(0, 2).join(" ")} adicionado!`,
      {
        icon: "🛒",
      },
    );
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggleFavorite(product);
    toast.success(
      isWishlisted ? "Removido dos favoritos" : "Adicionado aos favoritos",
      {
        icon: isWishlisted ? "💔" : "❤️",
      },
    );
  };

  return (
    <div
      className="card group hover:border-brand-500/50 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-500/10 animate-fade-in"
      style={style}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-square bg-surface-hover">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />

        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <Link
            to={`/product/${product.id}`}
            className="w-10 h-10 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center text-white hover:bg-brand-500 transition-colors"
            title="Ver detalhes"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>

        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.featured && (
            <span className="badge bg-accent-500/90 backdrop-blur-sm text-white text-[10px]">
              ⚡ Destaque
            </span>
          )}
          {outOfStock && (
            <span className="badge bg-red-500/90 backdrop-blur-sm text-white text-[10px]">
              Esgotado
            </span>
          )}
          {lowStock && !outOfStock && (
            <span className="badge bg-amber-500/90 backdrop-blur-sm text-white text-[10px]">
              Últimas unidades
            </span>
          )}
        </div>

        <button
          onClick={handleWishlist}
          className={clsx(
            "absolute top-3 right-3 w-8 h-8 rounded-full backdrop-blur-sm border flex items-center justify-center transition-all duration-200",
            isWishlisted
              ? "bg-red-500/90 border-red-400 text-white"
              : "bg-black/40 border-white/20 text-white/70 hover:text-white hover:bg-black/60",
          )}
          aria-label={
            isWishlisted ? "Remover dos favoritos" : "Adicionar aos favoritos"
          }
        >
          <Heart
            className={clsx("w-3.5 h-3.5", isWishlisted && "fill-current")}
          />
        </button>
      </div>

      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <span className="text-[11px] font-medium text-brand-400 uppercase tracking-wider">
            {product.category}
          </span>
          <div className="flex items-center gap-1 text-amber-400 shrink-0">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-[11px] text-slate-400">{product.rating}</span>
          </div>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="font-display font-semibold text-sm leading-tight mb-3 hover:text-brand-400 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1 text-xs text-slate-500 mb-3">
          <Package className="w-3 h-3" />
          <span>
            {outOfStock ? "Sem estoque" : `${product.stock} em estoque`}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-lg font-display font-bold text-white">
              {formatPrice(product.price)}
            </p>
            <p className="text-[11px] text-slate-500">
              ou 12x de {formatPrice(product.price / 12)}
            </p>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={outOfStock}
            className={clsx(
              "w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 active:scale-90",
              outOfStock
                ? "bg-surface-hover text-slate-600 cursor-not-allowed"
                : inCart
                  ? "bg-brand-500/20 border border-brand-500/50 text-brand-400 hover:bg-brand-500 hover:text-white"
                  : "bg-brand-500 hover:bg-brand-600 text-white",
            )}
            aria-label="Adicionar ao carrinho"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
});

ProductCard.displayName = "ProductCard";
