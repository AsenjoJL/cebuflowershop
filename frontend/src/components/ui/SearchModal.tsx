import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Search } from "lucide-react";
import { products } from "../../data/products";

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  anchorRef?: React.RefObject<HTMLButtonElement | null>;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
    } else {
      setQuery("");
    }
  }, [isOpen]);

  // Close on click outside
  useEffect(() => {
    if (!isOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        onClose();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  // Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  // Filter products
  const results = query.trim() === ""
    ? []
    : products.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.collection.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Dropdown Panel */}
          <motion.div
            ref={containerRef}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{ transformOrigin: "top right" }}
            className="fixed left-4 right-4 top-24 z-50 max-h-[calc(100vh-7rem)] overflow-y-auto bg-ivory/98 backdrop-blur-xl shadow-2xl border border-champagne/50 md:absolute md:left-auto md:right-0 md:top-full md:mt-6 md:w-[380px] md:max-h-none md:overflow-visible"
          >
            <div className="p-4 md:p-5">
              {/* Search Input */}
              <div className="flex items-center gap-3 md:gap-4">
                <motion.div
                  animate={{ rotate: [0, -15, 15, -10, 10, 0] }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                >
                  <Search size={20} strokeWidth={1.5} className="text-charcoal/50" />
                </motion.div>
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search flowers, occasions, collections..."
                  className="flex-1 bg-transparent !border-none !outline-none !ring-0 focus:!border-none focus:!outline-none focus:!ring-0 font-heading text-base md:text-lg text-charcoal placeholder:text-charcoal/30"
                />
                <button
                  onClick={onClose}
                  className="p-1.5 text-charcoal/40 hover:text-charcoal transition-colors duration-200 cursor-pointer"
                  aria-label="Close search"
                >
                  <X size={18} strokeWidth={1.5} />
                </button>
              </div>

              {/* Divider */}
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.4, delay: 0.15 }}
                className="h-px bg-charcoal/10 mt-4 origin-left"
              />

              {/* Results */}
              <AnimatePresence mode="wait">
                {query.trim() !== "" && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-4 mt-4 border-t border-charcoal/10">
                      <p className="font-ui text-[10px] tracking-[0.2em] uppercase text-warm-gray mb-4">
                        {results.length > 0
                          ? `${results.length} result${results.length !== 1 ? "s" : ""}`
                          : "No results found"}
                      </p>

                      {results.length > 0 && (
                        <div className="space-y-1">
                          {results.map((product, i) => (
                            <motion.div
                              key={product.id}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                            >
                              <Link
                                to={`/product/${product.slug}`}
                                onClick={onClose}
                                className="flex items-center gap-3 md:gap-4 p-3 rounded-lg hover:bg-champagne/30 transition-colors duration-200 group"
                              >
                                {/* Thumbnail */}
                                <div className="w-14 h-14 md:w-16 md:h-16 overflow-hidden rounded-md flex-shrink-0">
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                                <div className="flex-1 text-left">
                                  <h4 className="font-heading text-sm text-charcoal mb-1 group-hover:text-gold transition-colors duration-300 line-clamp-1">
                                    {product.name}
                                  </h4>
                                  <p className="font-ui text-[10px] tracking-wider text-warm-gray">
                                    ₱{product.sizes[0].price}
                                  </p>
                                </div>
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      )}

                      {results.length > 0 && (
                        <div className="mt-4 pt-4 border-t border-charcoal/10">
                          <Link
                            to={`/collections?search=${encodeURIComponent(query)}`}
                            onClick={onClose}
                            className="block text-center font-ui text-[10px] tracking-[0.2em] uppercase text-charcoal hover:text-gold transition-colors duration-300"
                          >
                            View all results
                          </Link>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Quick Links */}
              {query.trim() === "" && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="mt-6 pt-5 border-t border-charcoal/10"
                >
                  <p className="font-ui text-[10px] tracking-[0.2em] uppercase text-warm-gray mb-3">
                    Trending Searches
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {["Peonies", "Anniversary", "Bridal", "White Roses"].map((term) => (
                      <button
                        key={term}
                        onClick={() => setQuery(term)}
                        className="px-3 py-1.5 bg-cream/50 hover:bg-champagne/30 text-charcoal font-ui text-[10px] tracking-[0.1em] uppercase transition-colors duration-300 cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
