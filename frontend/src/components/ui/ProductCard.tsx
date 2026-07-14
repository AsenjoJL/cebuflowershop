import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { Product } from "../../data/products";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.7,
        delay: index * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className="group"
    >
      <Link to={`/product/${product.slug}`} className="block">
        {/* Image Container */}
        <div className="relative overflow-hidden aspect-[3/4] bg-transparent mb-5">
          <motion.img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          {/* Hover Overlay */}
          <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/10 transition-colors duration-500" />

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 left-4">
              <span className="font-ui text-[11px] tracking-[0.2em] uppercase bg-ivory/90 backdrop-blur-sm text-charcoal px-4 py-1.5">
                {product.badge}
              </span>
            </div>
          )}

          {/* New Badge */}
          {product.isNew && (
            <div className="absolute top-4 right-4">
              <span className="font-ui text-[11px] tracking-[0.2em] uppercase bg-charcoal/90 text-ivory px-4 py-1.5">
                New
              </span>
            </div>
          )}

          {/* Quick View */}
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out">
            <div className="bg-ivory/95 backdrop-blur-sm text-center py-3.5">
              <span className="font-ui text-xs tracking-[0.2em] uppercase text-charcoal">
                View Details
              </span>
            </div>
          </div>
        </div>

        {/* Product Info */}
        <div className="text-center space-y-1.5">
          <h3 className="font-heading text-xl font-normal text-charcoal tracking-wide">
            {product.name}
          </h3>
          <p className="font-ui text-sm text-warm-gray tracking-wider">
            From ₱{product.sizes[0].price}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
