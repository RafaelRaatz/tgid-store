import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, Sun, Moon, Zap, Search, Menu, X } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useUIStore } from "@/store/uiStore";
import { useState, useEffect } from "react";
import clsx from "clsx";

export function Header() {
  const { getTotalItems, openCart } = useCartStore();
  const { items: wishlist } = useWishlistStore();
  const { isDark, toggleTheme } = useUIStore();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const navigate = useNavigate();

  const totalItems = getTotalItems();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue.trim()) {
      navigate(`/?search=${encodeURIComponent(searchValue.trim())}`);
      setSearchOpen(false);
      setSearchValue("");
    }
  };

  return (
    <>
      <header
        className={clsx(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-surface/90 backdrop-blur-md border-b border-surface-border shadow-xl shadow-black/20"
            : "bg-transparent",
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-200">
                <Zap className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
              
                <span className="text-gradient">TGID STORE</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-1">
              <Link to="/" className="btn-ghost text-sm font-medium">
                Produtos
              </Link>
              <Link to="/wishlist" className="btn-ghost text-sm font-medium">
                Favoritos
              </Link>
            </nav>

            <div className="flex items-center gap-1">
              <button
                onClick={toggleTheme}
                className="btn-ghost"
                aria-label="Alternar tema"
              >
                {isDark ? (
                  <Sun className="w-4 h-4" />
                ) : (
                  <Moon className="w-4 h-4" />
                )}
              </button>

              <button
                onClick={openCart}
                className="relative flex items-center gap-2 bg-brand-500 hover:bg-brand-600 text-white text-sm font-medium px-4 py-2 rounded-xl transition-all duration-200 active:scale-95 ml-1"
                aria-label="Abrir carrinho"
              >
                <ShoppingCart className="w-4 h-4" />
                <span className="hidden sm:inline">Carrinho</span>
                {totalItems > 0 && (
                  <span className="w-5 h-5 bg-white text-brand-600 rounded-full text-[11px] font-bold flex items-center justify-center">
                    {totalItems > 99 ? "99+" : totalItems}
                  </span>
                )}
              </button>

              <button
                onClick={() => setMobileMenu(!mobileMenu)}
                className="btn-ghost md:hidden"
                aria-label="Menu"
              >
                {mobileMenu ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>

          {searchOpen && (
            <div className="pb-4 animate-fade-in hidden md:block">
              <form onSubmit={handleSearch}>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    autoFocus
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Buscar produtos, categorias..."
                    className="input pl-10"
                  />
                </div>
              </form>
            </div>
          )}
        </div>

        {mobileMenu && (
          <div className="md:hidden bg-surface-card border-t border-surface-border animate-slide-up">
            <div className="px-4 py-4 space-y-1">
              <Link
                to="/"
                className="block py-2 text-sm font-medium text-slate-300 hover:text-white"
                onClick={() => setMobileMenu(false)}
              >
                Produtos
              </Link>
              <Link
                to="/wishlist"
                className="block py-2 text-sm font-medium text-slate-300 hover:text-white"
                onClick={() => setMobileMenu(false)}
              >
                Favoritos {wishlist.length > 0 && `(${wishlist.length})`}
              </Link>
              <form onSubmit={handleSearch} className="pt-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    placeholder="Buscar..."
                    className="input pl-10 text-sm"
                  />
                </div>
              </form>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
