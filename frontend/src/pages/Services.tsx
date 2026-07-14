import { motion } from "framer-motion";
import PageTransition from "../components/layout/PageTransition";
import AnimatedSection from "../components/ui/AnimatedSection";
import LuxuryButton from "../components/ui/LuxuryButton";
import ImageReveal from "../components/ui/ImageReveal";
import { services } from "../data/services";

export default function Services() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src="/images/wedding.png"
          alt="Cebu Flower Shop Services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <AnimatedSection>
            <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-ivory/60 mb-4">
              Beyond the Bouquet
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory">Our Services</h1>
            <p className="font-heading text-lg italic text-ivory/60 mt-4 max-w-md mx-auto">
              Comprehensive floral solutions for every occasion and vision
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Services */}
      {services.map((service, i) => (
        <section
          key={service.id}
          className={`py-20 md:py-28 ${i % 2 === 0 ? "bg-ivory" : "bg-cream"}`}
        >
          <div className="luxury-container">
            <div
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                i % 2 !== 0 ? "lg:[direction:rtl]" : ""
              }`}
            >
              <ImageReveal
                src={service.image}
                alt={service.title}
                className="aspect-[4/5] lg:[direction:ltr]"
                variant="wipe"
                delay={0.1}
              />
              <AnimatedSection
                direction={i % 2 === 0 ? "right" : "left"}
                className="lg:[direction:ltr]"
              >
                <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-warm-gray mb-3">
                  {service.subtitle}
                </p>
                <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-light text-charcoal leading-tight">
                  {service.title}
                </h2>
                <p className="font-body text-base text-charcoal-light/70 leading-relaxed mt-6 max-w-lg">
                  {service.description}
                </p>
                <ul className="mt-8 space-y-3">
                  {service.features.map((feature, fi) => (
                    <motion.li
                      key={fi}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: fi * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-gold mt-2 flex-shrink-0" />
                      <span className="font-body text-sm text-charcoal-light/70">{feature}</span>
                    </motion.li>
                  ))}
                </ul>
                <div className="mt-10">
                  <LuxuryButton to="/contact" variant="primary">
                    {service.cta}
                  </LuxuryButton>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-charcoal text-center">
        <div className="luxury-container max-w-2xl">
          <AnimatedSection>
            <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-ivory/40 mb-4">
              Ready to Begin?
            </p>
            <h2 className="font-heading text-4xl md:text-5xl font-light text-ivory leading-tight">
              Let's Create Something
              <br />
              <em className="font-display italic">Beautiful Together</em>
            </h2>
            <p className="font-body text-base text-ivory/50 mt-6 max-w-md mx-auto">
              Whether it's a wedding, corporate program, or personal subscription — we'd love to
              bring your floral vision to life.
            </p>
            <div className="mt-10">
              <LuxuryButton to="/contact" variant="light">
                Get in Touch
              </LuxuryButton>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </PageTransition>
  );
}
