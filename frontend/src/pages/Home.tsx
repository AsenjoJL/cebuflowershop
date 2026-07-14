import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ArrowRight, Star, Truck, Gift, Clock, ShieldCheck } from "lucide-react";
import PageTransition from "../components/layout/PageTransition";
import AnimatedSection from "../components/ui/AnimatedSection";
import SectionHeading from "../components/ui/SectionHeading";
import ProductCard from "../components/ui/ProductCard";
import LuxuryButton from "../components/ui/LuxuryButton";
import ImageReveal from "../components/ui/ImageReveal";
import { products, occasions } from "../data/products";
import { testimonials } from "../data/testimonials";

/* ─── Hero ──────────────────────────────────────────────── */
function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const words = ["Cebu", "Flower Shop"];

  return (
    <section ref={heroRef} className="relative h-screen overflow-hidden">
      {/* Parallax Background */}
      <motion.div className="absolute inset-0" style={{ y: heroY }}>
        <img
          src="/images/hero.png"
          alt="Luxury floral arrangement by Cebu Flower Shop"
          className="w-full h-[120%] object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/60" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-ui text-[11px] md:text-xs tracking-[0.4em] uppercase text-ivory/60 mb-6"
        >
          Cebu Flower Shop — Est. 2024
        </motion.p>

        <h1 className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl text-ivory leading-[0.95] mb-6">
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="block"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: 0.5 + i * 0.2,
                duration: 1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 1 }}
          className="font-heading text-lg md:text-xl text-ivory/90 italic max-w-lg mb-10"
        >
          Bespoke floral arrangements crafted in the heart of Cebu. From intimate moments to grand celebrations, we source the finest premium blooms to help you express what words cannot.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <LuxuryButton to="/collections" variant="light">
            Shop Collection
          </LuxuryButton>
          <LuxuryButton to="/services" variant="ghost" className="!text-ivory after:!bg-ivory">
            Book Consultation
          </LuxuryButton>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="font-ui text-[10px] tracking-[0.3em] uppercase text-ivory/40">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
          <ChevronDown size={16} className="text-ivory/40" />
        </motion.div>
      </motion.div>
    </section>
  );
}

/* ─── Signature Arrangements ──────────────────────────── */
function SignatureSection() {
  const featured = products.filter((p) => p.isBestSeller || p.badge === "Signature").slice(0, 4);

  return (
    <section className="py-24 md:py-32 bg-ivory">
      <div className="luxury-container">
        <SectionHeading title="Signature Arrangements" subtitle="Curated for You" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 mt-16">
          {featured.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
        <AnimatedSection className="text-center mt-14">
          <LuxuryButton to="/collections" variant="secondary">
            View All Arrangements
          </LuxuryButton>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Shop by Occasion ─────────────────────────────────── */
function OccasionSection() {
  const displayOccasions = occasions.slice(0, 6);

  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="luxury-container">
        <SectionHeading title="Shop by Occasion" subtitle="Find the Perfect Expression" />
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mt-16">
          {displayOccasions.map((occasion, i) => (
            <AnimatedSection key={occasion.name} delay={i * 0.08}>
              <Link
                to={`/collections?occasion=${occasion.name}`}
                className="group block relative overflow-hidden aspect-[4/5]"
              >
                <img
                  src={occasion.image}
                  alt={occasion.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7">
                  <h3 className="font-heading text-xl md:text-2xl text-ivory tracking-wide">
                    {occasion.name}
                  </h3>
                  <p className="font-ui text-[11px] tracking-[0.15em] text-ivory/60 mt-1">
                    {occasion.description}
                  </p>
                  <div className="flex items-center gap-1.5 mt-3 text-ivory/0 group-hover:text-ivory/80 transition-all duration-500">
                    <span className="font-ui text-[11px] tracking-[0.2em] uppercase">Shop Now</span>
                    <ArrowRight size={12} />
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Seasonal Collection Spotlight ────────────────────── */
function SeasonalSpotlight() {
  return (
    <section className="py-24 md:py-32 bg-ivory overflow-hidden">
      <div className="luxury-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ImageReveal
            src="/images/seasonal.png"
            alt="Summer seasonal collection"
            className="aspect-[4/5]"
            variant="wipe"
          />
          <AnimatedSection direction="right" className="lg:pl-4">
            <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-warm-gray mb-4">
              Summer 2026
            </p>
            <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-light text-charcoal leading-tight">
              The Summer
              <br />
              <em className="font-display italic">Solstice</em> Collection
            </h2>
            <p className="font-body text-base text-charcoal-light/70 mt-6 leading-relaxed max-w-md">
              Inspired by Mediterranean gardens and golden hour light, our summer collection celebrates
              the warmth and abundance of the season. Sun-kissed blooms in peach, coral, and amber tones
              bring the essence of summer into every space.
            </p>
            <div className="mt-10">
              <LuxuryButton to="/collections?filter=Seasonal" variant="primary">
                Explore the Collection
              </LuxuryButton>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

/* ─── Concierge Services ──────────────────────────────── */
function ConciergeSection() {
  const serviceItems = [
    { icon: Gift, title: "Fresh Flower Bouquets", desc: "For birthdays, anniversaries, bridal bouquets, or just because" },
    { icon: Truck, title: "Rush Orders", desc: "Fast-tracked design and same-day assembly for emergencies" },
    { icon: Clock, title: "Stage Décor", desc: "Lush floral arches and backdrops for your events" },
    { icon: ShieldCheck, title: "Flower Bundles", desc: "Thoughtfully paired signature arrangements and gifts" },
  ];

  return (
    <section className="py-24 md:py-32 bg-champagne/40">
      <div className="luxury-container">
        <SectionHeading title="Our Services" subtitle="Beyond the Bouquet" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {serviceItems.map((item, i) => (
            <AnimatedSection key={item.title} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.4 }}
                className="bg-ivory p-8 md:p-10 text-center group cursor-pointer h-full"
              >
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-gold/30 mb-6 group-hover:bg-gold/10 transition-colors duration-500">
                  <item.icon size={22} strokeWidth={1.2} className="text-gold" />
                </div>
                <h3 className="font-heading text-xl font-normal text-charcoal tracking-wide mb-3">
                  {item.title}
                </h3>
                <p className="font-body text-sm text-warm-gray leading-relaxed">{item.desc}</p>
              </motion.div>
            </AnimatedSection>
          ))}
        </div>
        <AnimatedSection className="text-center mt-14">
          <LuxuryButton to="/services" variant="secondary">
            Explore All Services
          </LuxuryButton>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Subscription Showcase ────────────────────────────── */
function SubscriptionSection() {
  return (
    <section className="py-24 md:py-32 bg-ivory overflow-hidden">
      <div className="luxury-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <AnimatedSection direction="left" className="order-2 lg:order-1">
            <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-warm-gray mb-4">
              Floral Subscription
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-charcoal leading-tight">
              Luxury, Delivered
              <br />
              <em className="font-display italic">Regularly</em>
            </h2>
            <p className="font-body text-base text-charcoal-light/70 mt-6 leading-relaxed max-w-md">
              Transform your space with fresh, designer-curated arrangements delivered right to your door anywhere in Metro Cebu.
              Each delivery is a seasonal surprise, crafted with the finest local and imported blooms available.
            </p>
            <div className="flex flex-wrap gap-6 mt-8">
              {[
                { period: "Weekly", price: "₱2,500/wk" },
                { period: "Bi-weekly", price: "₱2,800/delivery" },
                { period: "Monthly", price: "₱3,500/mo" },
              ].map((tier) => (
                <div
                  key={tier.period}
                  className="border border-charcoal/10 px-6 py-4 text-center hover:border-gold/50 transition-colors duration-500"
                >
                  <p className="font-ui text-[11px] tracking-[0.2em] uppercase text-warm-gray">
                    {tier.period}
                  </p>
                  <p className="font-heading text-xl text-charcoal mt-1">{tier.price}</p>
                </div>
              ))}
            </div>
            <div className="mt-10">
              <LuxuryButton to="/services" variant="primary">
                Start Your Subscription
              </LuxuryButton>
            </div>
          </AnimatedSection>
          <ImageReveal
            src="/images/product-peony.png"
            alt="Floral subscription arrangement"
            className="aspect-[4/5] order-1 lg:order-2"
            variant="wipe"
            delay={0.2}
          />
        </div>
      </div>
    </section>
  );
}

/* ─── Wedding & Events ─────────────────────────────────── */
function WeddingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section ref={ref} className="relative h-[70vh] md:h-[80vh] overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y: bgY }}>
        <img
          src="/images/wedding.png"
          alt="Luxury wedding floral installation"
          className="w-full h-[120%] object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/50" />
      </motion.div>
      <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
        <AnimatedSection>
          <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-ivory/60 mb-4">
            Wedding & Events
          </p>
          <h2 className="font-heading text-4xl md:text-6xl lg:text-7xl font-light text-ivory leading-tight max-w-3xl">
            Your Love Story,
            <br />
            <em className="font-display italic">Told in Flowers</em>
          </h2>
          <p className="font-body text-base text-ivory/60 mt-6 max-w-lg mx-auto">
            From intimate elopements to grand celebrations, we create bespoke floral narratives that
            transform your vision into breathtaking reality.
          </p>
          <div className="mt-10">
            <LuxuryButton to="/services" variant="light">
              Begin Your Story
            </LuxuryButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ─── Testimonials ─────────────────────────────────────── */
function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-24 md:py-32 bg-cream">
      <div className="luxury-container max-w-4xl">
        <SectionHeading title="Kind Words" subtitle="From Our Clients" />
        <div className="mt-16 relative overflow-hidden" style={{ minHeight: 200 }}>
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={false}
              animate={{
                opacity: i === current ? 1 : 0,
                x: i === current ? 0 : i < current ? -40 : 40,
                position: i === current ? "relative" as const : "absolute" as const,
              }}
              transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="text-center w-full"
              style={{
                top: i !== current ? 0 : undefined,
                left: i !== current ? 0 : undefined,
                right: i !== current ? 0 : undefined,
                pointerEvents: i === current ? "auto" : "none",
              }}
            >
              <div className="flex justify-center gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, si) => (
                  <Star key={si} size={14} className="text-gold fill-gold" />
                ))}
              </div>
              <blockquote className="font-heading text-xl md:text-2xl lg:text-3xl font-light text-charcoal leading-relaxed italic">
                "{t.quote}"
              </blockquote>
              <div className="mt-8">
                <p className="font-ui text-sm tracking-[0.15em] text-charcoal">{t.author}</p>
                <p className="font-ui text-[11px] tracking-[0.2em] uppercase text-warm-gray mt-1">
                  {t.occasion}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-2 h-2 rounded-full transition-all duration-500 cursor-pointer ${
                i === current ? "bg-gold w-8" : "bg-charcoal/20 hover:bg-charcoal/40"
              }`}
              aria-label={`Show testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Instagram Gallery ────────────────────────────────── */
function InstagramSection() {
  const images = [
    "/images/product-roses.png",
    "/images/product-dahlia.png",
    "/images/seasonal.png",
    "/images/product-peony.png",
    "/images/wedding.png",
    "/images/product-orchid.png",
  ];

  return (
    <section className="py-24 md:py-32 bg-ivory">
      <div className="luxury-container">
        <SectionHeading title="Follow Our Story" subtitle="@okayfloralcebu" />
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3 mt-16">
          {images.map((img, i) => (
            <AnimatedSection key={i} delay={i * 0.06}>
              <a href="#" className="group block relative overflow-hidden aspect-square">
                <img
                  src={img}
                  alt="Cebu Flower Shop Instagram"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-charcoal/0 group-hover:bg-charcoal/30 transition-colors duration-500 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </div>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── Page Export ───────────────────────────────────────── */
export default function Home() {
  return (
    <PageTransition>
      <Hero />
      <SignatureSection />
      <OccasionSection />
      <SeasonalSpotlight />
      <ConciergeSection />
      <SubscriptionSection />
      <WeddingSection />
      <TestimonialsSection />
      <InstagramSection />
    </PageTransition>
  );
}
