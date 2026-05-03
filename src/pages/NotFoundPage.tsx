import { Link } from "react-router-dom";
import { Home, Zap } from "lucide-react";

export function NotFoundPage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 text-center">
      <div className="relative mb-8">
        <p className="font-display font-bold text-[10rem] leading-none text-surface-card select-none">
          404
        </p>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-brand-500 to-accent-500 flex items-center justify-center shadow-2xl shadow-brand-500/30 animate-pulse-soft">
            <Zap className="w-10 h-10 text-white" />
          </div>
        </div>
      </div>
      <h1 className="font-display font-bold text-3xl mb-3">
        Página não encontrada
      </h1>
      <p className="text-slate-400 mb-8 max-w-md">
        A página que você procura não existe ou foi movida. Que tal explorar
        nosso catálogo?
      </p>
      <Link to="/" className="btn-primary text-base px-6 py-3">
        <Home className="w-5 h-5" />
        Voltar ao início
      </Link>
    </main>
  );
}
