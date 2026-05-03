import { useCartStore } from "@/store/cartStore";
import {
  X,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { formatPrice } from "@/utils/formatters";
import { useState } from "react";
import toast from "react-hot-toast";
import clsx from "clsx";

export function CartSidebar() {
  const {
    items,
    isOpen,
    closeCart,
    removeItem,
    updateQuantity,
    clearCart,
    getTotalPrice,
    getTotalItems,
  } = useCartStore();
  const [confirming, setConfirming] = useState(false);
  const [orderDone, setOrderDone] = useState(false);

  const total = getTotalPrice();
  const totalItems = getTotalItems();
  const shipping = total >= 500 ? 0 : 29.9;
  const finalTotal = total + shipping;

  const handleFinish = () => {
    if (items.length === 0) return;
    setConfirming(true);
  };

  const handleConfirmOrder = () => {
    setOrderDone(true);
    clearCart();
    toast.success("Pedido realizado com sucesso! 🎉", { duration: 4000 });
    setTimeout(() => {
      setOrderDone(false);
      setConfirming(false);
      closeCart();
    }, 2500);
  };

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm animate-fade-in"
        onClick={closeCart}
      />

      <aside className="fixed top-0 right-0 h-full w-full max-w-md z-50 bg-surface-card border-l border-surface-border flex flex-col animate-slide-in-right shadow-2xl">
        <div className="flex items-center justify-between px-6 py-5 border-b border-surface-border">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-brand-400" />
            <h2 className="font-display font-bold text-lg">Carrinho</h2>
            {totalItems > 0 && (
              <span className="badge bg-brand-500/20 text-brand-400 border border-brand-500/30">
                {totalItems} {totalItems === 1 ? "item" : "itens"}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {items.length > 0 && (
              <button
                onClick={clearCart}
                className="text-xs text-slate-500 hover:text-red-400 transition-colors flex items-center gap-1"
              >
                <Trash2 className="w-3 h-3" />
                Limpar
              </button>
            )}
            <button
              onClick={closeCart}
              className="btn-ghost p-2"
              aria-label="Fechar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {orderDone ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 px-6 animate-scale-in">
            <div className="w-20 h-20 rounded-full bg-green-500/20 border-2 border-green-500 flex items-center justify-center text-4xl">
              ✓
            </div>
            <h3 className="font-display font-bold text-xl text-center">
              Pedido confirmado!
            </h3>
            <p className="text-slate-400 text-center text-sm">
              Seu pedido foi recebido e está sendo processado. Em breve você
              receberá a confirmação.
            </p>
          </div>
        ) : confirming ? (
          <div className="flex-1 flex flex-col px-6 py-6 gap-5 animate-fade-in">
            <div className="flex-1 space-y-3 overflow-y-auto">
              <h3 className="font-display font-semibold">Resumo do Pedido</h3>
              {items.map((item) => (
                <div key={item.id} className="flex gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-lg object-cover"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{item.name}</p>
                    <p className="text-xs text-slate-400">
                      {item.quantity}x {formatPrice(item.price)}
                    </p>
                  </div>
                  <p className="text-sm font-semibold text-brand-400 shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </p>
                </div>
              ))}
            </div>

            <div className="bg-surface rounded-xl p-4 space-y-2 border border-surface-border">
              <div className="flex justify-between text-sm text-slate-400">
                <span>Subtotal</span>
                <span>{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between text-sm text-slate-400">
                <span>Frete</span>
                <span className={shipping === 0 ? "text-green-400" : ""}>
                  {shipping === 0 ? "Grátis" : formatPrice(shipping)}
                </span>
              </div>
              <div className="border-t border-surface-border pt-2 flex justify-between font-display font-bold">
                <span>Total</span>
                <span className="text-brand-400 text-lg">
                  {formatPrice(finalTotal)}
                </span>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setConfirming(false)}
                className="btn-secondary flex-1 text-sm"
              >
                Voltar
              </button>
              <button
                onClick={handleConfirmOrder}
                className="btn-primary flex-1 text-sm"
              >
                <Zap className="w-4 h-4" />
                Confirmar
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-center py-20">
                  <div className="w-16 h-16 rounded-full bg-surface-hover flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8 text-slate-600" />
                  </div>
                  <div>
                    <p className="font-display font-semibold text-slate-400">
                      Carrinho vazio
                    </p>
                    <p className="text-sm text-slate-600 mt-1">
                      Adicione produtos para continuar
                    </p>
                  </div>
                  <button onClick={closeCart} className="btn-primary text-sm">
                    Explorar produtos
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-3 bg-surface rounded-xl p-3 border border-surface-border animate-fade-in"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-tight line-clamp-2 mb-1">
                        {item.name}
                      </p>
                      <p className="text-xs text-slate-400 mb-2">
                        {formatPrice(item.price)}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1 bg-surface-card rounded-lg border border-surface-border">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="w-7 h-7 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-6 text-center text-sm font-medium">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            disabled={item.quantity >= item.stock}
                            className={clsx(
                              "w-7 h-7 flex items-center justify-center transition-colors",
                              item.quantity >= item.stock
                                ? "text-slate-600 cursor-not-allowed"
                                : "text-slate-400 hover:text-white",
                            )}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-semibold text-brand-400">
                            {formatPrice(item.price * item.quantity)}
                          </span>
                          <button
                            onClick={() => removeItem(item.id)}
                            className="text-slate-600 hover:text-red-400 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="border-t border-surface-border px-6 py-5 space-y-4">
                {shipping === 0 && (
                  <div className="flex items-center gap-2 text-xs text-green-400 bg-green-400/10 rounded-lg px-3 py-2">
                    <Zap className="w-3.5 h-3.5" />
                    Frete grátis aplicado!
                  </div>
                )}
                {shipping > 0 && (
                  <div className="text-xs text-slate-500">
                    Faltam{" "}
                    <span className="text-brand-400 font-medium">
                      {formatPrice(500 - total)}
                    </span>{" "}
                    para frete grátis
                  </div>
                )}
                <div className="flex items-center justify-between text-sm text-slate-400">
                  <span>Subtotal ({totalItems} itens)</span>
                  <span>{formatPrice(total)}</span>
                </div>
                <div className="flex items-center justify-between font-display font-bold text-lg">
                  <span>Total</span>
                  <span className="text-brand-400">
                    {formatPrice(finalTotal)}
                  </span>
                </div>
                <button onClick={handleFinish} className="btn-primary w-full">
                  <ShoppingBag className="w-4 h-4" />
                  Finalizar Compra
                </button>
              </div>
            )}
          </>
        )}
      </aside>
    </>
  );
}
