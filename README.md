#  TGID Store — E-commerce de Tecnologia

Aplicação de e-commerce profissional desenvolvida com React, TypeScript, Vite, Zustand, Tailwind CSS e JSON Server.

---

##  Como Rodar o Projeto

### Pré-requisitos
- **Node.js** >= 18.x
- **npm** >= 9.x

### Instalação

```bash
# 1. Instale as dependências
npm install

# 2. Inicie o projeto completo (API + front-end simultaneamente)
npm run start
```

A aplicação estará disponível em:
- **Front-end:** http://localhost:5173
- **API Mock (JSON Server):** http://localhost:3001

### Scripts Individuais

| Script | Descrição |
|--------|-----------|
| `npm run dev` | Inicia apenas o Vite (front-end) |
| `npm run server` | Inicia apenas o JSON Server (API) |
| `npm run start` | Inicia ambos simultaneamente |
| `npm run build` | Gera build de produção |
| `npm run preview` | Visualiza o build de produção |

---

##  Arquitetura do Projeto

```
src/
├── assets/               # Arquivos estáticos
├── components/
│   ├── cart/             # CartSidebar (carrinho lateral)
│   ├── layout/           # Header, Footer
│   ├── product/          # ProductCard, ProductSkeleton, Filters
│   └── ui/               # Componentes genéricos (Pagination)
├── hooks/                # useProducts, useDebounce
├── pages/                # HomePage, ProductDetailPage, WishlistPage, NotFoundPage
├── routes/               # AppRouter (lazy loading)
├── services/             # productService (axios + API calls)
├── store/                # cartStore, wishlistStore, uiStore (Zustand + persist)
├── styles/               # globals.css (Tailwind + custom classes)
├── types/                # Interfaces TypeScript
├── utils/                # formatters (preço, rating)
└── App.tsx               # Root com BrowserRouter + Toaster
```

---

##  Stack Técnica

| Tecnologia | Uso |
|---|---|
| **React 18** | UI framework com Concurrent Features |
| **TypeScript** | Tipagem estática forte |
| **Vite** | Build tool ultra-rápido com HMR |
| **Tailwind CSS 3** | Utility-first CSS + dark mode |
| **Zustand** | State global leve com middleware persist |
| **React Router DOM v6** | Roteamento SPA com lazy loading |
| **Axios** | HTTP client com timeout e interceptors |
| **JSON Server** | API REST mock a partir do dbTeste.json |
| **react-hot-toast** | Notificações toast elegantes |
| **lucide-react** | Ícones SVG modernos |
| **concurrently** | Roda múltiplos scripts npm simultaneamente |

---

##  Funcionalidades Implementadas

### Core
- ✅ Listagem de produtos com grid responsivo
- ✅ Página de detalhes com rota dinâmica `/product/:id`
- ✅ Carrinho lateral (sidebar) com animação
- ✅ Adicionar / remover / atualizar quantidade
- ✅ Cálculo automático de subtotal e total
- ✅ Frete grátis acima de R$ 500
- ✅ Persistência do carrinho no LocalStorage
- ✅ Finalização de pedido com feedback visual
- ✅ Wishlist (favoritos) com persistência

### Filtros e Busca
- ✅ Busca por nome/categoria/descrição
- ✅ Debounce de 400ms na busca
- ✅ Filtro por categoria (pills dinâmicos)
- ✅ Ordenação: relevância, preço asc/desc, avaliação, A-Z
- ✅ Paginação (8 produtos por página)
- ✅ Contador de resultados

### UX/UI
- ✅ Design dark/light mode com toggle
- ✅ Loading skeleton animado
- ✅ Toast notifications (sucesso, erro)
- ✅ Hover effects em cards (scale, overlay)
- ✅ Badge de estoque baixo / esgotado
- ✅ Badge de produto em destaque
- ✅ Estado vazio do carrinho e da wishlist
- ✅ Página 404 customizada
- ✅ Hero banner na home
- ✅ Breadcrumb na página de detalhes
- ✅ Quantidade no ícone do header

### Performance
- ✅ Lazy loading de todas as páginas
- ✅ `memo` no ProductCard
- ✅ `useMemo` nos filtros e categorias
- ✅ `useCallback` no fetch
- ✅ `loading="lazy"` nas imagens

---

##  Decisões de Design

**Tipografia:** Syne (display/headings) + DM Sans (body) + JetBrains Mono — trio que transmite tech premium sem ser genérico.

**Paleta:** Azul `brand` (sky-500 range) como cor principal, laranja `accent` como destaque. Dark mode como padrão com suporte completo ao light.

**Componentização:** Separação clara entre UI genérica (`ui/`), componentes de domínio (`product/`, `cart/`) e layout. Cada componente tem responsabilidade única.

**Estado global vs local:** Zustand para carrinho, wishlist e tema (persistidos). Estado de filtros e paginação gerenciado no hook `useProducts` (estado de UI da página).

---

## API — dbTeste.json

16 produtos reais de tecnologia com fotos do Unsplash, distribuídos em 9 categorias: Smartphones, Notebooks, Tablets, Áudio, Wearables, Games, Hardware, Periféricos, Câmeras.

Endpoints disponíveis (JSON Server):
- `GET /products` — lista todos
- `GET /products/:id` — produto por ID
- `GET /products?category=Áudio` — filtra por categoria
- `GET /products?name_like=iPhone` — busca por nome
- `GET /products?featured=true` — produtos em destaque
