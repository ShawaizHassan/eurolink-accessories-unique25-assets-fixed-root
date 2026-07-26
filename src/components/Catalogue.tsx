import React, { useMemo, useState } from "react";
import { products } from "../data/products";
import { FilterState, ProductCategory, ProductTier, SortOption } from "../types";
import { ProductCard } from "./ProductCard";
import { Search, SlidersHorizontal, RotateCcw, PackageCheck } from "lucide-react";

export const Catalogue: React.FC = () => {
  const [filters, setFilters] = useState<FilterState>({
    category: "all",
    tier: "all",
    search: "",
    sortBy: "featured",
  });

  const categories = [
    { id: "all", label: "All Products" },
    { id: "earbuds", label: "Wireless Earbuds" },
    { id: "chargers", label: "Chargers & Charging Sets" },
  ];

  const tiers = [
    { id: "all", label: "All Quality Tiers" },
    { id: "premium", label: "Premium Tier" },
    { id: "standard", label: "Standard Tier" },
    { id: "value", label: "Value Tier" },
  ];

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Category filter
        if (filters.category !== "all" && product.category !== filters.category) {
          return false;
        }
        // Tier filter
        if (filters.tier !== "all" && product.tier !== filters.tier) {
          return false;
        }
        // Search filter
        if (filters.search.trim() !== "") {
          const q = filters.search.toLowerCase();
          const matchName = product.name.toLowerCase().includes(q);
          const matchDesc = product.description.toLowerCase().includes(q);
          const matchCategory = product.category.toLowerCase().includes(q);
          const matchTier = product.tier?.toLowerCase().includes(q) || false;
          return matchName || matchDesc || matchCategory || matchTier;
        }
        return true;
      })
      .sort((a, b) => {
        if (filters.sortBy === "china_asc") return a.chinaRmb - b.chinaRmb;
        if (filters.sortBy === "china_desc") return b.chinaRmb - a.chinaRmb;
        if (filters.sortBy === "ddp_asc") return a.ddpEuropeRmb - b.ddpEuropeRmb;
        if (filters.sortBy === "ddp_desc") return b.ddpEuropeRmb - a.ddpEuropeRmb;
        return 0; // Default featured order
      });
  }, [filters]);

  const resetFilters = () => {
    setFilters({
      category: "all",
      tier: "all",
      search: "",
      sortBy: "featured",
    });
  };

  return (
    <section id="catalogue" className="py-12 bg-slate-100/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-3 py-1 rounded-full border border-indigo-200">
              Full B2B Catalogue
            </span>
            <h2 className="mt-2 text-2xl sm:text-4xl font-extrabold text-slate-900">
              Mobile Accessories Wholesale Catalogue
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Compare China FOB unit prices against DDP Europe delivered pricing. Minimum order quantity: 100 units.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-xs text-xs font-semibold text-slate-700">
            <PackageCheck className="w-4 h-4 text-emerald-600" />
            <span>Showing <strong className="text-slate-900 font-extrabold">{filteredProducts.length}</strong> of {products.length} Products</span>
          </div>
        </div>

        {/* Filters and Search Bar */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 sm:p-6 mb-8 space-y-4">
          {/* Top Row: Search & Sort */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full sm:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search model, tier, spec..."
                value={filters.search}
                onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 rounded-xl text-xs sm:text-sm font-medium text-slate-800 placeholder-slate-400 transition-all outline-hidden"
              />
            </div>

            {/* Sorting Dropdown & Reset */}
            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <SlidersHorizontal className="w-4 h-4 text-slate-500 shrink-0" />
                <select
                  value={filters.sortBy}
                  onChange={(e) =>
                    setFilters((prev) => ({ ...prev, sortBy: e.target.value as SortOption }))
                  }
                  className="w-full sm:w-auto py-2.5 px-3 bg-slate-50 border border-slate-300 focus:border-indigo-600 focus:ring-2 focus:ring-indigo-100 rounded-xl text-xs sm:text-sm font-semibold text-slate-700 outline-hidden cursor-pointer"
                >
                  <option value="featured">Sort by: Featured</option>
                  <option value="china_asc">Sort by: China Price (Low to High)</option>
                  <option value="china_desc">Sort by: China Price (High to Low)</option>
                  <option value="ddp_asc">Sort by: DDP Europe (Low to High)</option>
                  <option value="ddp_desc">Sort by: DDP Europe (High to Low)</option>
                </select>
              </div>

              {(filters.category !== "all" ||
                filters.tier !== "all" ||
                filters.search !== "" ||
                filters.sortBy !== "featured") && (
                <button
                  onClick={resetFilters}
                  className="flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 rounded-xl border border-rose-200 transition-colors shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          {/* Bottom Row: Category Tabs & Tier Pills */}
          <div className="flex flex-col lg:flex-row gap-4 pt-4 border-t border-slate-100 justify-between">
            {/* Categories */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 shrink-0">
                Category:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() =>
                    setFilters((prev) => ({ ...prev, category: cat.id as ProductCategory | "all" }))
                  }
                  className={`px-3.5 py-1.5 text-xs font-bold rounded-lg transition-all shrink-0 ${
                    filters.category === cat.id
                      ? "bg-slate-900 text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Earbud Tiers (only active/visible when category is 'all' or 'earbuds') */}
            {(filters.category === "all" || filters.category === "earbuds") && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider mr-1 shrink-0">
                  Tier:
                </span>
                {tiers.map((t) => (
                  <button
                    key={t.id}
                    onClick={() =>
                      setFilters((prev) => ({ ...prev, tier: t.id as ProductTier | "all" }))
                    }
                    className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all shrink-0 border ${
                      filters.tier === t.id
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-xs"
                        : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Product Cards Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center max-w-md mx-auto">
            <p className="text-base font-bold text-slate-800">No products match your selected filters</p>
            <p className="mt-1 text-xs text-slate-500">Try adjusting your search terms or clearing tier filters.</p>
            <button
              onClick={resetFilters}
              className="mt-4 px-4 py-2 bg-slate-900 text-white font-bold text-xs rounded-xl hover:bg-slate-800 transition-colors"
            >
              Clear All Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
