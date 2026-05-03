import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useProducts } from "@/hooks/useProducts";
import { ProductCard } from "@/components/product/ProductCard";
import { ProductSkeletonGrid } from "@/components/product/ProductSkeleton";
import { Filters } from "@/components/product/Filters";
import { Pagination } from "@/components/ui/Pagination";
import { AlertCircle } from "lucide-react";

export function HomePage() {
  const {
    products,
    loading,
    error,
    search,
    setSearch,
    category,
    setCategory,
    sort,
    setSort,
    categories,
    page,
    setPage,
    totalPages,
    total,
  } = useProducts();

  const [searchParams] = useSearchParams();

  useEffect(() => {
    const q = searchParams.get("search");
    if (q) setSearch(q);
  }, [searchParams, setSearch]);

  return (
    <main className="min-h-screen pt-24 pb-16">
      <section className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <h2 className="font-display font-bold text-2xl mb-6">
            Catálogo de Produtos
          </h2>
          <Filters
            search={search}
            onSearch={setSearch}
            category={category}
            onCategory={setCategory}
            sort={sort}
            onSort={setSort}
            categories={categories}
            total={total}
          />
        </div>

        {error && (
          <div className="flex items-center gap-3 bg-red-500/10 border border-red-500/30 rounded-xl p-4 mb-8">
            <AlertCircle className="w-5 h-5 text-red-400 shrink-0" />
            <div>
              <p className="text-red-400 font-medium text-sm">
                Erro ao carregar produtos
              </p>
              <p className="text-red-400/70 text-xs mt-0.5">{error}</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {loading ? (
            <ProductSkeletonGrid count={8} />
          ) : products.length === 0 ? (
            <div className="col-span-full flex flex-col items-center justify-center py-20 gap-4">
              <div className="text-6xl">🔍</div>
              <p className="font-display font-semibold text-slate-400">
                Nenhum produto encontrado
              </p>
              <p className="text-sm text-slate-600">
                Tente ajustar seus filtros de busca
              </p>
            </div>
          ) : (
            products.map((product, i) => (
              <ProductCard
                key={product.id}
                product={product}
                style={{ animationDelay: `${i * 50}ms` }}
              />
            ))
          )}
        </div>

        <Pagination page={page} total={totalPages} onPage={setPage} />
      </section>
    </main>
  );
}
