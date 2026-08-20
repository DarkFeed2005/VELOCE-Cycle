--- src/components/Shop.tsx (原始)


+++ src/components/Shop.tsx (修改后)
import { CATEGORIES, PRODUCTS, type Category, type Product } from "../data/products";
import { Reveal } from "../hooks/useReveal";
import { ChevronDown, CloseIcon, SearchIcon, WheelMark } from "./Icons";
import ProductCard from "./ProductCard";

export type SortKey = "featured" | "price-asc" | "price-desc" | "name";

interface ShopProps {
  products: Product[];
  query: string;
  setQuery: (q: string) => void;
  category: Category | "All";
  setCategory: (c: Category | "All") => void;
  sort: SortKey;
  setSort: (s: SortKey) => void;
  justAddedId: string | null;
  onOpen: (p: Product) => void;
  onAdd: (p: Product) => void;
  onClearFilters: () => void;
}

const SORTS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price · low → high" },
  { value: "price-desc", label: "Price · high → low" },
  { value: "name", label: "Name · A–Z" },
];

export default function Shop({
  products,
  query,
  setQuery,
  category,
  setCategory,
  sort,
  setSort,
  justAddedId,
  onOpen,
  onAdd,
  onClearFilters,
}: ShopProps) {
  const counts = (c: Category | "All") =>
    c === "All" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === c).length;

  return (
    <section id="bikes" className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-24">
      {/* Section header */}
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-pine">
              <span className="inline-block h-px w-10 bg-signal" />
              The Fleet · SS '26
            </p>
            <h2 className="mt-4 font-display text-3xl sm:text-5xl font-bold tracking-tight leading-[1.02]">
              Six bikes.
              <br />
              <span className="text-pine">Pick your fight.</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-steel">
            Every build below ships 95% assembled with a pro fit included. Search
            the fleet, or filter by where you actually ride.
          </p>
        </div>
      </Reveal>

      {/* Toolbar */}
      <Reveal delay={100}>
        <div className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category chips */}
          <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {(["All", ...CATEGORIES] as const).map((c) => {
              const active = category === c;
              return (
                <button
                  key={c}
                  onClick={() => setCategory(c)}
                  className={`shrink-0 border px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.18em] transition-all duration-200 ${
                    active
                      ? "border-ink bg-ink text-frost shadow-[4px_4px_0_rgba(232,98,44,0.5)]"
                      : "border-line bg-ice text-steel hover:border-ink hover:text-ink"
                  }`}
                >
                  {c}
                  <span className={`ml-1.5 ${active ? "text-signal" : "text-steel/70"}`}>
                    {counts(c)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search + sort */}
          <div className="flex w-full flex-col gap-3 sm:flex-row lg:w-auto">
            <div className="relative flex-1 sm:flex-none sm:w-64">
              <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search builds, specs…"
                className="w-full border border-line bg-ice py-2.5 pl-10 pr-9 text-sm placeholder:text-steel/70 focus:border-pine focus:ring-2 focus:ring-pine/15 transition-all"
              />
              {query && (
                <button
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-steel transition-colors hover:text-signal"
                >
                  <CloseIcon className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="w-full appearance-none border border-line bg-ice py-2.5 pl-4 pr-10 font-mono text-[11px] uppercase tracking-[0.14em] text-ink transition-colors hover:border-ink focus:border-pine cursor-pointer"
                aria-label="Sort products"
              >
                {SORTS.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel" />
            </div>
          </div>
        </div>
      </Reveal>

      {/* Results meta */}
      <div className="mt-6 flex items-center gap-3 border-t border-line pt-4">
        <span className="h-1.5 w-1.5 animate-pulse bg-signal" />
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-steel">
          Showing {products.length} of {PRODUCTS.length} builds
          {query && (
            <>
              {" "}· for "<span className="text-ink">{query}</span>"
            </>
          )}
        </p>
      </div>

      {/* Grid / empty state */}
      {products.length > 0 ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              index={i}
              justAdded={justAddedId === p.id}
              onOpen={onOpen}
              onAdd={onAdd}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center border border-dashed border-line bg-ice px-6 py-20 text-center">
          <WheelMark className="h-14 w-14 text-steel/50 animate-spin-slow" />
          <h3 className="mt-6 font-display text-2xl font-semibold">
            No bikes match that.
          </h3>
          <p className="mt-2 max-w-sm text-sm text-steel">
            Try a different term — "carbon", "belt", "gravel" — or clear the
            filters and see the whole fleet.
          </p>
          <button
            onClick={onClearFilters}
            className="mt-6 border border-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.2em] transition-all duration-300 hover:bg-ink hover:text-frost"
          >
            Clear search & filters
          </button>
        </div>
      )}
    </section>
  );
}
