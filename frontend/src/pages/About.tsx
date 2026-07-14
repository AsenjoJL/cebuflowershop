import { motion } from "framer-motion";
import { Leaf, Heart, Sparkles, Palette } from "lucide-react";
import PageTransition from "../components/layout/PageTransition";
import AnimatedSection from "../components/ui/AnimatedSection";
import SectionHeading from "../components/ui/SectionHeading";
import ImageReveal from "../components/ui/ImageReveal";
import LuxuryButton from "../components/ui/LuxuryButton";

const values = [
  {
    icon: Leaf,
    title: "Sustainable Sourcing",
    description:
      "We partner with local and ethical growers who share our commitment to sustainable floriculture. Every stem is responsibly sourced.",
  },
  {
    icon: Heart,
    title: "Handcrafted with Love",
    description:
      "Every arrangement is individually designed and hand-assembled by our master florists. No two creations are ever identical.",
  },
  {
    icon: Sparkles,
    title: "Uncompromising Quality",
    description:
      "We select only the finest, freshest blooms — inspecting each flower for color, form, and longevity before it is crafted into your arrangement.",
  },
  {
    icon: Palette,
    title: "Artistic Vision",
    description:
      "Our designers draw inspiration from fine art, fashion, and nature to create arrangements that transcend traditional floristry.",
  },
];


export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-[50vh] md:h-[65vh] overflow-hidden">
        <img
          src="/images/atelier.png"
          alt="Cebu Flower Shop Atelier"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/40 via-charcoal/20 to-charcoal/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center px-6">
          <AnimatedSection>
            <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-ivory/60 mb-4">
              The Cebu Flower Shop Story
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory">Our Atelier</h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-24 md:py-32 bg-ivory">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection direction="left">
              <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-warm-gray mb-4">
                Our Story
              </p>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-light text-charcoal leading-tight">
                Where Art Meets
                <br />
                <em className="font-display italic">Botanical Beauty</em>
              </h2>
              <div className="space-y-5 mt-8">
                <p className="font-body text-base text-charcoal-light/70 leading-relaxed">
                  Founded in Cebu in 2024, Cebu Flower Shop was born from a simple belief: every milestone deserves to be celebrated with breathtaking, fresh flowers. We envisioned a boutique floral studio where premium blooms and local warmth come together in perfect harmony.
                </p>
                <p className="font-body text-base text-charcoal-light/70 leading-relaxed">
                  Operating entirely online, our team hand-selects every bloom—from delicate imported peonies to vibrant tropical foliage. We craft elegant, affordable arrangements that tell stories and evoke emotions. We believe that the true art of floristry is the art of creating unforgettable moments.
                </p>
                <p className="font-body text-base text-charcoal-light/70 leading-relaxed">
                  Today, Cebu Flower Shop serves discerning clients across Metro Cebu and beyond, providing everything from intimate birthday gestures to grand event styling. Our promise is simple: unparalleled quality, heartfelt service, and stunning floral artistry for the people of Cebu.
                </p>
              </div>
            </AnimatedSection>
            <ImageReveal
              src="/images/atelier.png"
              alt="Inside the Cebu Flower Shop atelier"
              className="aspect-[4/5]"
              variant="wipe"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32 bg-cream">
        <div className="luxury-container">
          <SectionHeading title="Our Philosophy" subtitle="What We Stand For" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-16">
            {values.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="bg-ivory p-8 text-center h-full"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full border border-gold/30 mb-6">
                    <value.icon size={22} strokeWidth={1.2} className="text-gold" />
                  </div>
                  <h3 className="font-heading text-xl text-charcoal tracking-wide mb-3">
                    {value.title}
                  </h3>
                  <p className="font-body text-sm text-warm-gray leading-relaxed">
                    {value.description}
                  </p>
                </motion.div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>


      {/* Sustainability */}
      <section className="py-24 md:py-32 bg-sage/20 overflow-hidden">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <ImageReveal
              src="/images/product-wildflower.png"
              alt="Sustainably sourced flowers"
              className="aspect-[4/5]"
              variant="wipe"
            />
            <AnimatedSection direction="right">
              <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-warm-gray mb-4">
                Our Commitment
              </p>
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-light text-charcoal leading-tight">
                Sustainability at
                <br />
                <em className="font-display italic">Every Stem</em>
              </h2>
              <div className="space-y-4 mt-6">
                {[
                  "Partnering with local, sustainable farms within 100 miles",
                  "Eliminating single-use plastic from our packaging",
                  "Using compostable wrapping and recycled materials",
                  "Carbon-neutral delivery program",
                  "Donating unsold blooms to local hospitals and shelters",
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <Leaf size={14} className="text-sage mt-1 flex-shrink-0" />
                    <span className="font-body text-sm text-charcoal-light/70">{item}</span>
                  </motion.div>
                ))}
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 md:py-32 bg-charcoal text-center">
        <div className="luxury-container max-w-2xl">
          <AnimatedSection>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-ivory leading-tight">
              Experience the
              <em className="font-display italic"> Cebu Flower Shop </em>
              Difference
            </h2>
            <p className="font-body text-base text-ivory/50 mt-6">
              Message us anytime or explore our collections online.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <LuxuryButton to="/collections" variant="light">
                Shop Collections
              </LuxuryButton>
              <LuxuryButton to="/contact" variant="ghost" className="!text-ivory after:!bg-ivory">
                Contact Us
              </LuxuryButton>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
