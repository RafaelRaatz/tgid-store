import { ChevronLeft, ChevronRight } from "lucide-react";
import clsx from "clsx";

interface Props {
  page: number;
  total: number;
  onPage: (p: number) => void;
}

export function Pagination({ page, total, onPage }: Props) {
  if (total <= 1) return null;

  const pages = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div className="flex items-center justify-center gap-1 mt-10">
      <button
        onClick={() => onPage(page - 1)}
        disabled={page === 1}
        className="w-9 h-9 rounded-lg flex items-center justify-center border border-surface-border text-slate-400 hover:text-white hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onPage(p)}
          className={clsx(
            "w-9 h-9 rounded-lg flex items-center justify-center text-sm font-medium transition-all",
            p === page
              ? "bg-brand-500 text-white"
              : "border border-surface-border text-slate-400 hover:text-white hover:border-slate-500",
          )}
        >
          {p}
        </button>
      ))}

      <button
        onClick={() => onPage(page + 1)}
        disabled={page === total}
        className="w-9 h-9 rounded-lg flex items-center justify-center border border-surface-border text-slate-400 hover:text-white hover:border-slate-500 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
