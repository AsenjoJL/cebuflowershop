import { Link } from "react-router-dom";
import { IconMail, IconPhone, IconTruck, IconGift, IconClock, IconShieldCheck, IconBrandInstagram, IconBrandFacebook } from "@tabler/icons-react";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-[#999]">
      {/* CTA Banner */}
      <div className="border-b border-[#333] py-20 text-center px-6">
        <h2 className="text-3xl md:text-4xl text-white mb-4 font-light">
          Experience the <em className="italic font-display text-white">Cebu Flower Shop</em> difference
        </h2>
        <p className="mb-10 text-[#999]">Message us anytime or explore our collections online.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/collections"
            className="bg-[#c9a97a] text-[#1a1a1a] inline-flex items-center justify-center hover:bg-white transition-colors duration-300 font-medium tracking-wide"
            style={{ padding: '16px 40px' }}
          >
            Shop collections
          </Link>
          <Link
            to="/contact"
            className="border border-[#c9a97a] text-[#c9a97a] inline-flex items-center justify-center hover:bg-[#c9a97a] hover:text-[#1a1a1a] transition-colors duration-300 font-medium tracking-wide"
            style={{ padding: '16px 40px' }}
          >
            Contact us
          </Link>
        </div>
      </div>

      {/* Trust Perks Row */}
      <div className="border-b border-[#333] w-full flex justify-center">
        <div className="w-full max-w-7xl px-6 py-12">
          <div className="flex flex-wrap justify-center gap-10 sm:gap-16 lg:gap-24">
            <div className="flex flex-col items-center text-center">
              <IconTruck size={32} stroke={1} className="text-[#c9a97a] mb-4" />
              <h4 className="text-white text-lg mb-1 font-heading">Free delivery</h4>
              <p className="text-sm">Orders over ₱150</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <IconGift size={32} stroke={1} className="text-[#c9a97a] mb-4" />
              <h4 className="text-white text-lg mb-1 font-heading">Luxury packaging</h4>
              <p className="text-sm">Signature gift presentation</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <IconClock size={32} stroke={1} className="text-[#c9a97a] mb-4" />
              <h4 className="text-white text-lg mb-1 font-heading">Same-day delivery</h4>
              <p className="text-sm">Order before 2 pm</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <IconShieldCheck size={32} stroke={1} className="text-[#c9a97a] mb-4" />
              <h4 className="text-white text-lg mb-1 font-heading">Satisfaction promise</h4>
              <p className="text-sm">100% happiness guaranteed</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Grid */}
      <div className="w-full flex justify-center py-20 px-6">
        <div className="w-full max-w-7xl flex flex-wrap justify-center gap-12 lg:gap-20 xl:gap-28 text-center md:text-left">
          {/* Brand Info */}
          <div className="w-full md:w-[280px]">
            <Link to="/" className="inline-block mb-6">
              <img
                src="/images/flowershoplogo-transparent.png"
                alt="Cebu Flower Shop"
                className="w-32 h-32 md:w-40 md:h-40 object-contain brightness-[10] contrast-[0.8] mx-auto md:mx-0"
              />
            </Link>
            <p className="text-sm leading-relaxed mb-6">
              Affordable fresh flower bouquets for birthdays, anniversaries, bridal arrangements, surprises, and everyday moments. Rush orders accepted.
            </p>
            <div className="inline-flex items-center justify-center md:justify-start gap-2 bg-[#222] border border-[#333] px-4 py-2 rounded-full">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              <span className="text-xs text-[#999]">Online only · Cebu City, 6000</span>
            </div>
          </div>

          {/* Shop, Services & Brand Links */}
          <div className="min-w-[180px]">
            <h4 className="text-white mb-6 font-heading text-lg">Shop, Services & Brand</h4>
            <ul className="space-y-4">
              {[
                "Birthdays",
                "Anniversaries",
                "Bridal bouquets",
                "Surprises",
                "Flower bundles",
                "Fresh flower bouquets",
                "Rush orders",
                "Stage décor",
                "Wholesale flowers",
                "Art Cebu Flower Shop",
                "Flower care guide",
                "Sustainability",
                "FAQs",
              ].map((link) => (
                <li key={link}>
                  <Link
                    to={
                      ["Birthdays", "Anniversaries", "Bridal bouquets", "Surprises", "Flower bundles"].includes(link)
                        ? `/collections?filter=${link}`
                        : "#"
                    }
                    className="text-sm hover:text-[#c9a97a] transition-colors duration-300"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="w-full md:w-[280px]">
            <h4 className="text-white mb-6 font-heading text-lg">Newsletter</h4>
            <form className="flex flex-col gap-3">
              <input
                type="email"
                placeholder="Your email"
                className="bg-[#222] border border-[#333] px-4 py-3 text-sm text-white placeholder:text-[#666] focus:outline-none focus:border-[#c9a97a] transition-colors duration-300 text-center md:text-left"
                aria-label="Email for newsletter"
              />
              <button
                type="submit"
                className="bg-[#c9a97a] text-[#1a1a1a] py-3 text-sm hover:bg-white transition-colors duration-300 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#333] w-full flex justify-center">
        <div className="w-full max-w-7xl px-6 py-6 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-sm w-full lg:w-1/3 justify-center lg:justify-start">
            <span className="flex items-center gap-1.5">
              <IconPhone size={14} stroke={1} /> 0966 278 8672
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="flex items-center gap-1.5">
              <IconMail size={14} stroke={1} /> okay.floral@gmail.com
            </span>
          </div>
          <div className="flex items-center gap-6 w-full lg:w-1/3 justify-center">
            <a href="#" className="hover:text-[#c9a97a] transition-colors" aria-label="Instagram">
              <IconBrandInstagram size={20} stroke={1} />
            </a>
            <a href="#" className="hover:text-[#c9a97a] transition-colors" aria-label="Facebook">
              <IconBrandFacebook size={20} stroke={1} />
            </a>
            <a href="#" className="hover:text-[#c9a97a] transition-colors" aria-label="Email">
              <IconMail size={20} stroke={1} />
            </a>
          </div>
          <div className="flex flex-col sm:flex-row items-center gap-4 text-xs text-[#666] w-full lg:w-1/3 justify-center lg:justify-end">
            <span>© 2026 Cebu Flower Shop.</span>
            <a href="#" className="hover:text-white transition-colors">
              Privacy policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
