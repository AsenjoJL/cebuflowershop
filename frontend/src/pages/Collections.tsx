import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import PageTransition from "../components/layout/PageTransition";
import AnimatedSection from "../components/ui/AnimatedSection";
import ProductCard from "../components/ui/ProductCard";
import { products, collections } from "../data/products";

type SortOption = "featured" | "price-asc" | "price-desc" | "newest";

export default function Collections() {
  const [searchParams] = useSearchParams();
  const initialFilter = searchParams.get("filter") || "All";
  const [activeFilter, setActiveFilter] = useState(initialFilter);
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const filtered = useMemo(() => {
    let result = activeFilter === "All"
      ? products
      : products.filter((p) => p.collection === activeFilter);

    switch (sortBy) {
      case "price-asc":
        return [...result].sort((a, b) => a.price - b.price);
      case "price-desc":
        return [...result].sort((a, b) => b.price - a.price);
      case "newest":
        return [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
      default:
        return result;
    }
  }, [activeFilter, sortBy]);

  return (
    <PageTransition>
      {/* Hero Banner */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src="/images/hero.png"
          alt="Cebu Flower Shop Catalog"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <AnimatedSection>
            <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-ivory/60 mb-4">
              Our Curated Selections
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory">Catalog</h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-16 md:py-24 bg-ivory">
        <div className="luxury-container">
          {/* Filter Tabs */}
          <AnimatedSection>
            <div className="flex flex-wrap justify-center gap-2 md:gap-4 mb-6">
              {collections.map((collection) => (
                <button
                  key={collection}
                  onClick={() => setActiveFilter(collection)}
                  className={`font-ui text-[11px] tracking-[0.15em] uppercase px-5 py-2.5 transition-all duration-500 cursor-pointer border ${
                    activeFilter === collection
                      ? "bg-charcoal text-ivory border-charcoal"
                      : "bg-transparent text-warm-gray border-charcoal/10 hover:border-charcoal/30 hover:text-charcoal"
                  }`}
                >
                  {collection}
                </button>
              ))}
            </div>
          </AnimatedSection>

          {/* Sort & Count */}
          <div className="flex items-center justify-between mb-12 mt-8 border-b border-charcoal/10 pb-6">
            <p className="font-ui text-xs text-warm-gray tracking-wider">
              {filtered.length} product{filtered.length !== 1 ? "s" : ""}
            </p>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="font-ui text-xs tracking-[0.1em] uppercase text-charcoal bg-transparent border border-charcoal/10 px-4 py-2 cursor-pointer focus:outline-none focus:border-gold/50"
              aria-label="Sort products"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="newest">Newest</option>
            </select>
          </div>

          {/* Product Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFilter + sortBy}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8"
            >
              {filtered.map((product, i) => (
                <ProductCard key={product.id} product={product} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <h3 className="font-heading text-2xl text-charcoal mb-3">
                No products found
              </h3>
              <p className="font-body text-sm text-warm-gray mt-2">
                Try selecting a different collection.
              </p>
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  );
}
