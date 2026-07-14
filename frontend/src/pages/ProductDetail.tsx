import { useState, useMemo } from "react";
import { useParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Minus, Plus, Check, Truck, Shield, Leaf } from "lucide-react";
import PageTransition from "../components/layout/PageTransition";
import AnimatedSection from "../components/ui/AnimatedSection";
import SectionHeading from "../components/ui/SectionHeading";
import LuxuryButton from "../components/ui/LuxuryButton";
import ProductCard from "../components/ui/ProductCard";
import { products, addOns } from "../data/products";

export default function ProductDetail() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const [selectedSize, setSelectedSize] = useState(0);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [careOpen, setCareOpen] = useState(false);

  const related = useMemo(() => {
    if (!product) return [];
    return products.filter((p) => p.id !== product.id && p.collection === product.collection).slice(0, 4);
  }, [product]);

  if (!product) {
    return (
      <PageTransition>
        <div className="pt-32 pb-20 text-center luxury-container">
          <h1 className="font-heading text-4xl text-charcoal">Arrangement Not Found</h1>
          <p className="font-body text-warm-gray mt-4">
            The arrangement you're looking for doesn't exist.
          </p>
          <div className="mt-8">
            <LuxuryButton to="/collections" variant="primary">
              Browse Collections
            </LuxuryButton>
          </div>
        </div>
      </PageTransition>
    );
  }

  const toggleAddOn = (id: string) => {
    setSelectedAddOns((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  const addOnsTotal = selectedAddOns.reduce((sum, id) => {
    const addon = addOns.find((a) => a.id === id);
    return sum + (addon?.price || 0);
  }, 0);

  const total = (product.sizes[selectedSize].price * quantity) + addOnsTotal;

  return (
    <PageTransition>
      {/* Breadcrumb */}
      <div className="pt-28 md:pt-32 pb-4 bg-ivory">
        <div className="luxury-container">
          <nav className="flex flex-wrap items-center gap-2 font-ui text-[10px] md:text-[11px] tracking-[0.1em] uppercase text-warm-gray">
            <Link to="/" className="hover:text-charcoal transition-colors">Home</Link>
            <ChevronRight size={10} />
            <Link to="/collections" className="hover:text-charcoal transition-colors">Collections</Link>
            <ChevronRight size={10} />
            <span className="text-charcoal">{product.name}</span>
          </nav>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="pb-20 md:pb-32 bg-ivory">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
            {/* Gallery */}
            <AnimatedSection direction="left">
              <div className="space-y-4">
                {/* Main Image */}
                <div className="relative overflow-hidden aspect-[3/4] bg-transparent">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={selectedImage}
                      src={product.images[selectedImage]}
                      alt={product.name}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.5 }}
                      className="w-full h-full object-cover"
                    />
                  </AnimatePresence>
                  {product.badge && (
                    <div className="absolute top-4 left-4 md:top-6 md:left-6">
                      <span className="font-ui text-[10px] md:text-[11px] tracking-[0.2em] uppercase bg-ivory/90 backdrop-blur-sm text-charcoal px-3 py-1.5 md:px-5 md:py-2">
                        {product.badge}
                      </span>
                    </div>
                  )}
                </div>
                {/* Thumbnails */}
                {product.images.length > 1 && (
                  <div className="flex flex-wrap gap-2 md:gap-3">
                    {product.images.map((img, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedImage(i)}
                        className={`w-16 h-16 md:w-20 md:h-20 overflow-hidden border-2 transition-all duration-300 cursor-pointer ${
                          i === selectedImage ? "border-gold" : "border-transparent opacity-60 hover:opacity-100"
                        }`}
                        aria-label={`View image ${i + 1}`}
                      >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </AnimatedSection>

            {/* Product Info */}
            <AnimatedSection direction="right" className="lg:pt-4">
              <div className="space-y-6 md:space-y-8">
                {/* Title & Price */}
                <div>
                  <p className="font-ui text-[11px] tracking-[0.25em] uppercase text-warm-gray mb-2">
                    {product.collection} Collection
                  </p>
                  <h1 className="font-display text-3xl sm:text-4xl md:text-5xl text-charcoal leading-tight">
                    {product.name}
                  </h1>
                  <p className="font-heading text-2xl text-charcoal mt-4">
                    ₱{product.sizes[selectedSize].price}
                  </p>
                </div>

                {/* Description */}
                <p className="font-body text-base text-charcoal-light/70 leading-relaxed">
                  {product.description}
                </p>

                {/* Story */}
                <div className="border-l-2 border-gold/30 pl-4 md:pl-6 py-2">
                  <p className="font-heading text-base italic text-charcoal-light/60 leading-relaxed">
                    {product.story}
                  </p>
                </div>

                {/* Flower Composition */}
                <div>
                  <h3 className="font-ui text-[11px] tracking-[0.25em] uppercase text-warm-gray mb-3">
                    Composition
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {product.composition.map((flower) => (
                      <span
                        key={flower}
                        className="font-body text-sm text-charcoal-light bg-champagne/40 px-4 py-1.5"
                      >
                        {flower}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div>
                  <h3 className="font-ui text-[11px] tracking-[0.25em] uppercase text-warm-gray mb-3">
                    Select Size
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.sizes.map((size, i) => (
                      <button
                        key={size.name}
                        onClick={() => setSelectedSize(i)}
                        className={`p-4 border text-left transition-all duration-300 cursor-pointer ${
                          i === selectedSize
                            ? "border-charcoal bg-charcoal/[0.03]"
                            : "border-charcoal/10 hover:border-charcoal/30"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3 mb-1">
                          <span className="font-ui text-xs tracking-[0.1em] uppercase text-charcoal">
                            {size.name}
                          </span>
                          <span className="font-ui text-sm font-medium text-charcoal">
                            ₱{size.price}
                          </span>
                        </div>
                        <p className="font-body text-[11px] text-warm-gray">{size.description}</p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add-Ons */}
                <div>
                  <h3 className="font-ui text-[11px] tracking-[0.25em] uppercase text-warm-gray mb-3">
                    Premium Add-Ons
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {addOns.map((addon) => (
                      <button
                        key={addon.id}
                        onClick={() => toggleAddOn(addon.id)}
                        className={`flex items-start gap-3 p-3 border text-left transition-all duration-300 cursor-pointer ${
                          selectedAddOns.includes(addon.id)
                            ? "border-gold bg-gold/5"
                            : "border-charcoal/10 hover:border-charcoal/20"
                        }`}
                      >
                        <div
                          className={`w-5 h-5 border flex items-center justify-center flex-shrink-0 transition-all duration-300 ${
                            selectedAddOns.includes(addon.id)
                              ? "bg-gold border-gold"
                              : "border-charcoal/20"
                          }`}
                        >
                          {selectedAddOns.includes(addon.id) && (
                            <Check size={12} className="text-ivory" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-ui text-xs tracking-wider text-charcoal">{addon.name}</p>
                          <p className="font-body text-[11px] text-warm-gray">{addon.description}</p>
                        </div>
                        <span className="font-ui text-xs text-charcoal-light">+₱{addon.price}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quantity & Add to Cart */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                  <div className="flex items-center border border-charcoal/15">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-charcoal/5 transition-colors cursor-pointer"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={14} />
                    </button>
                    <span className="font-ui text-sm w-10 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-charcoal/5 transition-colors cursor-pointer"
                      aria-label="Increase quantity"
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex-1 bg-charcoal text-ivory font-ui text-xs tracking-[0.15em] md:tracking-[0.2em] uppercase py-4 px-6 md:px-8 hover:bg-charcoal-light transition-colors duration-500 cursor-pointer"
                  >
                    Add to Bag — ₱{total}
                  </motion.button>
                </div>

                {/* Trust Signals */}
                <div className="flex flex-wrap gap-6 pt-4 border-t border-charcoal/10">
                  {[
                    { icon: Truck, text: "Complimentary delivery over ₱5000" },
                    { icon: Shield, text: "Satisfaction guaranteed" },
                    { icon: Leaf, text: "Sustainably sourced" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-warm-gray">
                      <item.icon size={14} strokeWidth={1.5} />
                      <span className="font-body text-xs">{item.text}</span>
                    </div>
                  ))}
                </div>

                {/* Care Instructions - Accordion */}
                <div className="border border-charcoal/10">
                  <button
                    onClick={() => setCareOpen(!careOpen)}
                    className="w-full flex items-center justify-between p-5 cursor-pointer"
                    aria-expanded={careOpen}
                  >
                    <span className="font-ui text-[11px] tracking-[0.2em] uppercase text-charcoal">
                      Care Instructions
                    </span>
                    <motion.div animate={{ rotate: careOpen ? 45 : 0 }} transition={{ duration: 0.3 }}>
                      <Plus size={16} className="text-warm-gray" />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {careOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="overflow-hidden"
                      >
                        <ul className="px-5 pb-5 space-y-2">
                          {product.care.map((instruction, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="w-1 h-1 rounded-full bg-gold mt-2 flex-shrink-0" />
                              <span className="font-body text-sm text-charcoal-light/70">{instruction}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Related Arrangements */}
      {related.length > 0 && (
        <section className="py-20 md:py-28 bg-cream">
          <div className="luxury-container">
            <SectionHeading title="You May Also Love" subtitle="Pairing Recommendations" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mt-14">
              {related.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}
    </PageTransition>
  );
}
