import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send } from "lucide-react";
import PageTransition from "../components/layout/PageTransition";
import AnimatedSection from "../components/ui/AnimatedSection";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-[40vh] md:h-[50vh] overflow-hidden">
        <img
          src="/images/product-peony.png"
          alt="Contact Cebu Flower Shop"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/60" />
        <div className="absolute inset-0 flex items-center justify-center text-center">
          <AnimatedSection>
            <p className="font-ui text-[11px] tracking-[0.3em] uppercase text-ivory/60 mb-4">
              We'd Love to Hear From You
            </p>
            <h1 className="font-display text-5xl md:text-7xl text-ivory">Contact</h1>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-20 md:py-28 bg-ivory">
        <div className="luxury-container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 lg:gap-20">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection direction="left">
                <h2 className="font-heading text-3xl md:text-4xl font-light text-charcoal">
                  Send Us a Message
                </h2>
                <p className="font-body text-sm text-warm-gray mt-3 mb-10">
                  Whether you have a question about an arrangement, need assistance with a custom
                  order, or want to discuss our services — we're here for you.
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-sage/10 border border-sage/30 p-10 text-center"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-sage/20 mb-6">
                      <Send size={24} className="text-sage" />
                    </div>
                    <h3 className="font-heading text-2xl text-charcoal">Message Sent</h3>
                    <p className="font-body text-sm text-warm-gray mt-3">
                      Thank you for reaching out. Our team will respond within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="block font-ui text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full bg-transparent border-b border-charcoal/15 py-3 font-body text-sm text-charcoal placeholder:text-warm-gray/50 focus:outline-none focus:border-gold transition-colors duration-300"
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="email"
                          className="block font-ui text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full bg-transparent border-b border-charcoal/15 py-3 font-body text-sm text-charcoal placeholder:text-warm-gray/50 focus:outline-none focus:border-gold transition-colors duration-300"
                          placeholder="your@email.com"
                        />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="phone"
                          className="block font-ui text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-2"
                        >
                          Phone (Optional)
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-transparent border-b border-charcoal/15 py-3 font-body text-sm text-charcoal placeholder:text-warm-gray/50 focus:outline-none focus:border-gold transition-colors duration-300"
                          placeholder="+1 (555) 000-0000"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="subject"
                          className="block font-ui text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-2"
                        >
                          Subject
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full bg-transparent border-b border-charcoal/15 py-3 font-body text-sm text-charcoal focus:outline-none focus:border-gold transition-colors duration-300 cursor-pointer"
                        >
                          <option value="">Select a subject</option>
                          <option value="general">General Inquiry</option>
                          <option value="order">Order Question</option>
                          <option value="wedding">Wedding Consultation</option>
                          <option value="corporate">Corporate Program</option>
                          <option value="subscription">Subscription</option>
                          <option value="custom">Custom Arrangement</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label
                        htmlFor="message"
                        className="block font-ui text-[11px] tracking-[0.2em] uppercase text-warm-gray mb-2"
                      >
                        Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full bg-transparent border-b border-charcoal/15 py-3 font-body text-sm text-charcoal placeholder:text-warm-gray/50 focus:outline-none focus:border-gold transition-colors duration-300 resize-none"
                        placeholder="Tell us how we can help..."
                      />
                    </div>
                    <motion.button
                      type="submit"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-charcoal text-ivory font-ui text-xs tracking-[0.2em] uppercase px-10 py-4 hover:bg-charcoal-light transition-colors duration-500 cursor-pointer"
                    >
                      Send Message
                    </motion.button>
                  </form>
                )}
              </AnimatedSection>
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              <AnimatedSection direction="right">
                <div className="bg-cream p-8 md:p-10 space-y-8">
                  <div>
                    <h3 className="font-heading text-2xl text-charcoal mb-2">Online Only</h3>
                    <p className="font-body text-sm text-warm-gray mb-6">No physical store — we operate entirely online.</p>
                    <div className="space-y-5">
                      <div className="flex items-start gap-4">
                        <MapPin size={18} strokeWidth={1.5} className="text-gold mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-body text-sm text-charcoal">Cebu City, Philippines</p>
                          <p className="font-body text-sm text-charcoal">6000</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <Phone size={18} strokeWidth={1.5} className="text-gold mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-body text-sm text-charcoal">0966 278 8672</p>
                          <p className="font-body text-xs text-warm-gray mt-0.5">Always Open</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <Mail size={18} strokeWidth={1.5} className="text-gold mt-0.5 flex-shrink-0" />
                        <div>
                          <p className="font-body text-sm text-charcoal">okay.floral@gmail.com</p>
                          <p className="font-body text-xs text-warm-gray mt-0.5">
                            We respond within 24 hours
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="luxury-line-wide" />

                  <div>
                    <h3 className="font-heading text-xl text-charcoal mb-4 flex items-center gap-2">
                      <Clock size={16} strokeWidth={1.5} className="text-gold" />
                      Operating Hours
                    </h3>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-body text-sm text-charcoal-light">Monday – Sunday</span>
                        <span className="font-ui text-xs text-warm-gray">Always Open</span>
                      </div>
                    </div>
                  </div>

                  <div className="luxury-line-wide" />

                  <div>
                    <h3 className="font-heading text-xl text-charcoal mb-3">Delivery Areas</h3>
                    <p className="font-body text-sm text-warm-gray leading-relaxed">
                      We deliver throughout Cebu City and select surrounding areas. Same-day delivery is available for orders placed before 2:00 PM.
                    </p>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
