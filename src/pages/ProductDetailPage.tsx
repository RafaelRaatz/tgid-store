import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { productService } from "@/services/productService";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { formatPrice } from "@/utils/formatters";
import type { Product } from "@/types";
import {
  ArrowLeft,
  ShoppingCart,
  Heart,
  Star,
  Package,
  Shield,
  Truck,
  RefreshCw,
  Plus,
  Minus,
  Zap,
  AlertCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import clsx from "clsx";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [qty, setQty] = useState(1);

  const { addItem, items, openCart } = useCartStore();
  const { toggleFavorite, isFavorite } = useWishlistStore();

  const inCart = items.some((i) => i.id === product?.id);
  const cartItem = items.find((i) => i.id === product?.id);
  const isWishlisted = product ? isFavorite(product.id) : false;

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(false);
    productService
      .getById(Number(id))
      .then(setProduct)
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    const inCartQty = cartItem?.quantity ?? 0;
    if (inCartQty + qty > product.stock) {
      toast.error("Quantidade excede o estoque disponível");
      return;
    }
    for (let i = 0; i < qty; i++) addItem(product);
    toast.success("Adicionado ao carrinho!", { icon: "🛒" });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    openCart();
  };

  if (loading) {
    return (
      <main className="min-h-screen pt-24 pb-16 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-10">
          <div className="aspect-square rounded-2xl shimmer bg-surface-card" />
          <div className="space-y-4 pt-4">
            <div className="h-4 w-24 shimmer bg-surface-card rounded" />
            <div className="h-8 shimmer bg-surface-card rounded" />
            <div className="h-6 w-40 shimmer bg-surface-card rounded" />
            <div className="h-20 shimmer bg-surface-card rounded" />
            <div className="h-12 shimmer bg-surface-card rounded" />
          </div>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="min-h-screen pt-24 pb-16 flex flex-col items-center justify-center gap-4">
        <AlertCircle className="w-12 h-12 text-red-400" />
        <h2 className="font-display font-bold text-xl">
          Produto não encontrado
        </h2>
        <p className="text-slate-400 text-sm">
          O produto que você procura não existe ou foi removido.
        </p>
        <Link to="/" className="btn-primary">
          Voltar aos produtos
        </Link>
      </main>
    );
  }

  const outOfStock = product.stock === 0;
  const maxQty = Math.min(product.stock - (cartItem?.quantity ?? 0), 10);

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center gap-2 text-sm text-slate-500 mb-8">
          <Link to="/" className="hover:text-white transition-colors">
            Produtos
          </Link>
          <span>/</span>
          <span className="text-brand-400">{product.category}</span>
          <span>/</span>
          <span className="truncate max-w-xs">{product.name}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-16 animate-fade-in">
          <div className="relative">
            <button
              onClick={() => navigate(-1)}
              className="absolute top-4 left-4 z-10 btn-secondary text-sm py-2 px-3"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </button>
            <div className="aspect-square rounded-2xl overflow-hidden bg-surface-card border border-surface-border">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="absolute top-4 right-4 flex flex-col gap-2">
              {product.featured && (
                <span className="badge bg-accent-500/90 backdrop-blur-sm text-white text-xs">
                  ⚡ Destaque
                </span>
              )}
              {outOfStock && (
                <span className="badge bg-red-500/90 backdrop-blur-sm text-white text-xs">
                  Esgotado
                </span>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-brand-400 text-sm font-medium uppercase tracking-wider mb-2">
                {product.category}
              </p>
              <h1 className="font-display font-bold text-3xl leading-tight mb-3">
                {product.name}
              </h1>
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={clsx(
                        "w-4 h-4",
                        i < Math.floor(product.rating)
                          ? "fill-current"
                          : "text-slate-600",
                      )}
                    />
                  ))}
                </div>
                <span className="text-slate-400 text-sm">
                  {product.rating} ({product.reviews} avaliações)
                </span>
              </div>
            </div>

            <div className="bg-surface-card rounded-2xl p-5 border border-surface-border">
              <p className="text-4xl font-display font-bold text-white mb-1">
                {formatPrice(product.price)}
              </p>
              <p className="text-slate-400 text-sm">
                ou 12x de{" "}
                <span className="text-white font-medium">
                  {formatPrice(product.price / 12)}
                </span>{" "}
                sem juros
              </p>
              <p className="text-green-400 text-sm mt-1">
                💳 5% de desconto no PIX: {formatPrice(product.price * 0.95)}
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm">
              <Package
                className={clsx(
                  "w-4 h-4",
                  outOfStock
                    ? "text-red-400"
                    : product.stock <= 3
                      ? "text-amber-400"
                      : "text-green-400",
                )}
              />
              <span
                className={clsx(
                  outOfStock
                    ? "text-red-400"
                    : product.stock <= 3
                      ? "text-amber-400"
                      : "text-slate-400",
                )}
              >
                {outOfStock
                  ? "Produto esgotado"
                  : product.stock <= 3
                    ? `Apenas ${product.stock} em estoque — corra!`
                    : `${product.stock} unidades em estoque`}
              </span>
            </div>

            {!outOfStock && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-slate-400">Quantidade:</span>
                  <div className="flex items-center gap-1 bg-surface-card border border-surface-border rounded-xl">
                    <button
                      onClick={() => setQty(Math.max(1, qty - 1))}
                      className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-10 text-center font-medium">{qty}</span>
                    <button
                      onClick={() => setQty(Math.min(maxQty, qty + 1))}
                      disabled={qty >= maxQty}
                      className="w-9 h-9 flex items-center justify-center text-slate-400 hover:text-white transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={handleAddToCart}
                    className={clsx(
                      "btn-secondary flex-1",
                      inCart && "border-brand-500/50 text-brand-400",
                    )}
                  >
                    <ShoppingCart className="w-4 h-4" />
                    {inCart ? "Adicionar mais" : "Adicionar ao carrinho"}
                  </button>
                  <button onClick={handleBuyNow} className="btn-primary flex-1">
                    <Zap className="w-4 h-4" />
                    Comprar agora
                  </button>
                </div>
              </div>
            )}

            <button
              onClick={() => {
                toggleFavorite(product);
                toast.success(
                  isWishlisted
                    ? "Removido dos favoritos"
                    : "Adicionado aos favoritos",
                  {
                    icon: isWishlisted ? "💔" : "❤️",
                  },
                );
              }}
              className={clsx(
                "flex items-center gap-2 text-sm transition-colors",
                isWishlisted
                  ? "text-red-400"
                  : "text-slate-500 hover:text-red-400",
              )}
            >
              <Heart
                className={clsx("w-4 h-4", isWishlisted && "fill-current")}
              />
              {isWishlisted
                ? "Remover dos favoritos"
                : "Adicionar aos favoritos"}
            </button>

            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, title: "Frete Rápido", desc: "Entrega em 24h" },
                { icon: Shield, title: "Garantia", desc: "12 meses" },
                { icon: RefreshCw, title: "Devolução", desc: "30 dias grátis" },
              ].map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="bg-surface-card rounded-xl p-3 border border-surface-border text-center"
                >
                  <Icon className="w-5 h-5 text-brand-400 mx-auto mb-1" />
                  <p className="text-xs font-medium">{title}</p>
                  <p className="text-[11px] text-slate-500">{desc}</p>
                </div>
              ))}
            </div>

            <div>
              <h3 className="font-display font-semibold mb-2">Descrição</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
