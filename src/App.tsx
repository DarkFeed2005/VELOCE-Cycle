"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import CartDrawer, { type CartLine } from "./components/CartDrawer";
import Craft from "./components/Craft";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductModal from "./components/ProductModal";
import Shop, { type SortKey } from "./components/Shop";
import { ArrowRight, CheckIcon } from "./components/Icons";
import { PRODUCTS, type Category, type Product } from "./data/products";

const STORAGE_KEY = "veloce-cart-v1";

function loadCart(): CartLine[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as CartLine[];
    return parsed.filter((l) => PRODUCTS.some((p) => p.id === l.productId));
  } catch {
    return [];
  }
}

export default function App() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "All">("All");
  const [sort, setSort] = useState<SortKey>("featured");

  const [cart, setCart] = useState<CartLine[]>([]);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [toast, setToast] = useState<{ id: number; msg: string } | null>(null);

  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const addedTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* Load persisted cart on the client so SSR markup always matches */
  useEffect(() => {
    setCart(loadCart());
  }, []);

  /* Persist cart */
  const hydrated = useRef(false);
  useEffect(() => {
    if (!hydrated.current) {
      hydrated.current = true;
      return;
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch {
      /* private mode — ignore */
    }
  }, [cart]);

  /* Scroll lock while overlays are open */
  useEffect(() => {
    document.body.style.overflow = activeProduct || cartOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeProduct, cartOpen]);

  const showToast = (msg: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), msg });
    toastTimer.current = setTimeout(() => setToast(null), 3200);
  };

  const addToCart = (product: Product, size: string, qty = 1) => {
    const key = `${product.id}|${size}`;
    setCart((prev) => {
      const existing = prev.find((l) => l.key === key);
      if (existing) {
        return prev.map((l) =>
          l.key === key ? { ...l, qty: Math.min(9, l.qty + qty) } : l,
        );
      }
      return [...prev, { key, productId: product.id, size, qty }];
    });

    setJustAddedId(product.id);
    if (addedTimer.current) clearTimeout(addedTimer.current);
    addedTimer.current = setTimeout(() => setJustAddedId(null), 1500);

    showToast(`${product.name} · size ${size} → garage`);
  };

  const quickAdd = (product: Product) => {
    const size = product.sizes[Math.floor(product.sizes.length / 2)];
    addToCart(product, size, 1);
  };

  const updateQty = (key: string, qty: number) => {
    if (qty < 1) {
      setCart((prev) => prev.filter((l) => l.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((l) => (l.key === key ? { ...l, qty: Math.min(9, qty) } : l)),
    );
  };

  const removeLine = (key: string) => setCart((prev) => prev.filter((l) => l.key !== key));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      const matchesCat = category === "All" || p.category === category;
      const haystack =
        `${p.name} ${p.category} ${p.tagline} ${p.description} ${p.material} ${p.drivetrain} ${p.badge ?? ""}`.toLowerCase();
      return matchesCat && (q === "" || haystack.includes(q));
    });
    switch (sort) {
      case "price-asc":
        list = [...list].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        list = [...list].sort((a, b) => b.price - a.price);
        break;
      case "name":
        list = [...list].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        break;
    }
    return list;
  }, [query, category, sort]);

  const cartCount = cart.reduce((s, l) => s + l.qty, 0);

  const scrollToBikes = () => {
    document.getElementById("bikes")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="noise min-h-screen bg-frost font-body text-ink">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />

      <main>
        <Hero onBrowse={scrollToBikes} />
        <Shop
          products={filtered}
          query={query}
          setQuery={setQuery}
          category={category}
          setCategory={setCategory}
          sort={sort}
          setSort={setSort}
          justAddedId={justAddedId}
          onOpen={setActiveProduct}
          onAdd={quickAdd}
          onClearFilters={() => {
            setQuery("");
            setCategory("All");
            setSort("featured");
          }}
        />
        <Craft />
      </main>

      <Footer />

      {/* Product detail modal */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAdd={(p, size, qty) => {
          addToCart(p, size, qty);
          setActiveProduct(null);
        }}
      />

      {/* Cart drawer */}
      {cartOpen && (
        <CartDrawer
          open={cartOpen}
          lines={cart}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeLine}
          onClear={() => setCart([])}
          onBrowse={() => {
            setCartOpen(false);
            setTimeout(scrollToBikes, 80);
          }}
        />
      )}

      {/* Toast */}
      {toast && (
        <div
          key={toast.id}
          className="fixed bottom-5 left-1/2 z-[70] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 animate-toast"
          role="status"
        >
          <div className="flex items-center justify-between gap-4 border border-frost/15 bg-ink px-5 py-3.5 text-frost shadow-[8px_8px_0_rgba(14,79,82,0.35)]">
            <span className="flex items-center gap-3 text-sm">
              <span className="grid h-6 w-6 shrink-0 place-items-center bg-pine text-frost">
                <CheckIcon className="h-3.5 w-3.5" strokeWidth={2.2} />
              </span>
              <span className="truncate font-mono text-[11px] uppercase tracking-[0.14em]">
                {toast.msg}
              </span>
            </span>
            <button
              onClick={() => {
                setToast(null);
                setCartOpen(true);
              }}
              className="group flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-signal transition-colors hover:text-frost"
            >
              View
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
