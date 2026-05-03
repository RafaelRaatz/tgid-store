import { Search, SlidersHorizontal, X } from "lucide-react";
import type { SortOption } from "@/types";
import clsx from "clsx";

interface Props {
  search: string;
  onSearch: (v: string) => void;
  category: string;
  onCategory: (v: string) => void;
  sort: SortOption;
  onSort: (v: SortOption) => void;
  categories: string[];
  total: number;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "default", label: "Relevância" },
  { value: "price-asc", label: "Menor Preço" },
  { value: "price-desc", label: "Maior Preço" },
  { value: "rating", label: "Avaliação" },
  { value: "name", label: "Nome A-Z" },
];

export function Filters({
  search,
  onSearch,
  category,
  onCategory,
  sort,
  onSort,
  categories,
  total,
}: Props) {
  const hasFilters = search || category !== "all" || sort !== "default";

  const clearAll = () => {
    onSearch("");
    onCategory("all");
    onSort("default");
  };

  return (
    <div className="space-y-4">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
        <input
          type="text"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Buscar produtos..."
          className="input pl-10 pr-10"
        />
        {search && (
          <button
            onClick={() => onSearch("")}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 items-center">
        <div className="flex items-center gap-1 text-slate-500 text-sm">
          <SlidersHorizontal className="w-3.5 h-3.5" />
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => onCategory("all")}
            className={clsx(
              "px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200",
              category === "all"
                ? "bg-brand-500 text-white"
                : "bg-surface-card border border-surface-border text-slate-400 hover:text-white hover:border-slate-500",
            )}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onCategory(cat === category ? "all" : cat)}
              className={clsx(
                "px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200",
                category === cat
                  ? "bg-brand-500 text-white"
                  : "bg-surface-card border border-surface-border text-slate-400 hover:text-white hover:border-slate-500",
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        <select
          value={sort}
          onChange={(e) => onSort(e.target.value as SortOption)}
          className="ml-auto bg-surface-card border border-surface-border text-slate-300 text-xs rounded-lg px-3 py-1.5 focus:outline-none focus:border-brand-500 cursor-pointer"
        >
          {SORT_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-500">
          <span className="text-white font-medium">{total}</span> produto
          {total !== 1 ? "s" : ""} encontrado{total !== 1 ? "s" : ""}
        </p>
        {hasFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 transition-colors"
          >
            <X className="w-3 h-3" />
            Limpar filtros
          </button>
        )}
      </div>
    </div>
  );
}
