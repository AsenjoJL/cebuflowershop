import { motion } from "framer-motion";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  variant?: "wipe" | "fade" | "zoom";
  delay?: number;
}

export default function ImageReveal({
  src,
  alt,
  className = "",
  variant = "wipe",
  delay = 0,
}: ImageRevealProps) {
  const { ref, isInView } = useScrollAnimation({ threshold: 0.2 });

  if (variant === "wipe") {
    return (
      <div ref={ref} className={`relative overflow-hidden ${className}`}>
        {/* Curtain */}
        <motion.div
          className="absolute inset-0 bg-champagne z-10 origin-left"
          initial={{ scaleX: 1 }}
          animate={isInView ? { scaleX: 0 } : { scaleX: 1 }}
          transition={{
            duration: 1,
            delay: delay + 0.2,
            ease: [0.77, 0, 0.175, 1],
          }}
          style={{ transformOrigin: "right" }}
        />
        <motion.img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          initial={{ scale: 1.2 }}
          animate={isInView ? { scale: 1 } : { scale: 1.2 }}
          transition={{
            duration: 1.4,
            delay: delay + 0.3,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        />
      </div>
    );
  }

  if (variant === "zoom") {
    return (
      <div ref={ref} className={`overflow-hidden ${className}`}>
        <motion.img
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
          initial={{ scale: 1.3, opacity: 0 }}
          animate={isInView ? { scale: 1, opacity: 1 } : { scale: 1.3, opacity: 0 }}
          transition={{
            duration: 1.2,
            delay,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
        />
      </div>
    );
  }

  // Fade
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : { opacity: 0 }}
      transition={{
        duration: 1,
        delay,
        ease: "easeOut",
      }}
    >
      <img src={src} alt={alt} className="w-full h-full object-cover" />
    </motion.div>
  );
}
