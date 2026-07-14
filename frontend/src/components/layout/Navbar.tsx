import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, Search, Heart } from "lucide-react";
import SearchModal from "../ui/SearchModal";

const navLinks = [
  { name: "Shop", path: "/collections" },
  { name: "Collections", path: "#" },
  { name: "Services", path: "/services" },
  { name: "Our Story", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const collectionLinks = [
  { name: "Signature", path: "/collections?filter=Signature" },
  { name: "Seasonal", path: "/collections?filter=Seasonal" },
  { name: "Luxury", path: "/collections?filter=Luxury" },
  { name: "Petite", path: "/collections?filter=Petite" },
  { name: "Grand", path: "/collections?filter=Grand" },
  { name: "Preserved", path: "/collections?filter=Preserved" },
  { name: "Gift Bundles", path: "/collections?filter=Gift Bundles" },
];

const serviceLinks = [
  { name: "Fresh Flower Bouquets", path: "/services#bouquets" },
  { name: "Rush Orders", path: "/services#rush" },
  { name: "Stage Décor", path: "/services#stage-decor" },
  { name: "Flower Bundles", path: "/services#bundles" },
  { name: "Wholesale Flowers", path: "/services#wholesale" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCollectionsOpen, setIsCollectionsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setIsCollectionsOpen(false);
    setIsServicesOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isMobileOpen]);

  const isHome = location.pathname === "/";
  const showTransparent = isHome && !isScrolled && !isMobileOpen;

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          showTransparent
            ? "bg-transparent"
            : "bg-ivory/95 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.05)]"
        }`}
      >
        <nav className="luxury-container flex items-center justify-between h-20 md:h-24">
          {/* Left Nav - Desktop */}
          <div className="hidden lg:flex items-center gap-10 flex-1">
            {navLinks.slice(0, 3).map((link) => (
              <div
                key={link.name}
                className="relative"
                onMouseEnter={() => {
                  if (link.name === "Collections") setIsCollectionsOpen(true);
                  if (link.name === "Services") setIsServicesOpen(true);
                }}
                onMouseLeave={() => {
                  if (link.name === "Collections") setIsCollectionsOpen(false);
                  if (link.name === "Services") setIsServicesOpen(false);
                }}
              >
                <Link
                  to={link.path}
                  className={`font-ui text-[13px] tracking-[0.15em] uppercase transition-colors duration-300 relative group ${
                    showTransparent
                      ? "text-ivory hover:text-ivory/70"
                      : "text-charcoal hover:text-charcoal-light"
                  } ${location.pathname === link.path ? "font-medium" : "font-normal"}`}
                >
                  {link.name}
                  <span
                    className={`absolute -bottom-1 left-0 h-px transition-all duration-500 ${
                      showTransparent ? "bg-ivory" : "bg-gold"
                    } ${
                      location.pathname === link.path
                        ? "w-full"
                        : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>

                {/* Collections Dropdown */}
                {link.name === "Collections" && (
                  <AnimatePresence>
                    {isCollectionsOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-full pt-4"
                        style={{ left: '-32px' }}
                      >
                        <div 
                          className="bg-ivory/98 backdrop-blur-lg shadow-xl border border-champagne/50 min-w-[340px] flex flex-col"
                          style={{ padding: '32px', gap: '16px' }}
                        >
                          {collectionLinks.map((cl, i) => (
                            <motion.div
                              key={cl.name}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                            >
                              <Link
                                to={cl.path}
                                className="inline-block font-ui text-[12px] tracking-[0.15em] uppercase text-charcoal-light hover:text-charcoal transition-transform duration-300 hover:translate-x-2"
                              >
                                {cl.name}
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}

                {/* Services Dropdown */}
                {link.name === "Services" && (
                  <AnimatePresence>
                    {isServicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        transition={{ duration: 0.3 }}
                        className="absolute top-full pt-4"
                        style={{ left: '-32px' }}
                      >
                        <div 
                          className="bg-ivory/98 backdrop-blur-lg shadow-xl border border-champagne/50 min-w-[340px] flex flex-col"
                          style={{ padding: '32px', gap: '16px' }}
                        >
                          {serviceLinks.map((sl, i) => (
                            <motion.div
                              key={sl.name}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                            >
                              <Link
                                to={sl.path}
                                className="inline-block font-ui text-[12px] tracking-[0.15em] uppercase text-charcoal-light hover:text-charcoal transition-transform duration-300 hover:translate-x-2"
                              >
                                {sl.name}
                              </Link>
                            </motion.div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* Logo - Center */}
          <Link to="/" className="transition-all duration-500 flex-shrink-0 flex items-center justify-center">
            <img
              src="/images/flowershoplogo-transparent.png"
              alt="Cebu Flower Shop"
              className={`w-20 h-20 md:w-24 md:h-24 object-contain transition-all duration-500 ${
                showTransparent ? "brightness-[10] contrast-[0.8]" : ""
              }`}
            />
          </Link>

          {/* Right Nav - Desktop */}
          <div className="hidden lg:flex items-center gap-10 flex-1 justify-end">
            {navLinks.slice(3).map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-ui text-[13px] tracking-[0.15em] uppercase transition-colors duration-300 relative group ${
                  showTransparent
                    ? "text-ivory hover:text-ivory/70"
                    : "text-charcoal hover:text-charcoal-light"
                } ${location.pathname === link.path ? "font-medium" : "font-normal"}`}
              >
                {link.name}
                <span
                  className={`absolute -bottom-1 left-0 h-px transition-all duration-500 ${
                    showTransparent ? "bg-ivory" : "bg-gold"
                  } ${
                    location.pathname === link.path
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            ))}

            {/* Icons */}
            <div className="flex items-center gap-5 ml-4">
              <div className="relative">
                <motion.button
                  onClick={() => setIsSearchOpen(!isSearchOpen)}
                  animate={isSearchOpen ? { scale: 1.1, rotate: -10 } : { scale: 1, rotate: 0 }}
                  whileHover={{ scale: 1.15, rotate: 15 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: "spring", stiffness: 400, damping: 15 }}
                  className={`transition-colors duration-300 cursor-pointer flex items-center justify-center w-8 h-8 rounded-full ${
                    showTransparent ? "text-ivory hover:text-ivory/70" : "text-charcoal hover:text-warm-gray"
                  } ${isSearchOpen && !showTransparent ? "bg-charcoal/5" : ""}`}
                  aria-label="Search"
                >
                  <img 
                    src="/images/icons8-search-transparent.png" 
                    alt="Search" 
                    className={`w-5 h-5 object-contain transition-opacity duration-300 hover:opacity-70`}
                  />
                </motion.button>
                <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
              </div>
              <Link
                to="/login"
                className={`transition-colors duration-300 cursor-pointer ${
                  showTransparent ? "text-ivory hover:text-ivory/70" : "text-charcoal hover:text-warm-gray"
                }`}
                aria-label="User Login"
              >
                <img 
                  src="/images/usericon.webp" 
                  alt="User Login" 
                  className={`w-5 h-5 object-contain transition-opacity duration-300 hover:opacity-70`}
                />
              </Link>
              <button
                className={`transition-colors duration-300 cursor-pointer ${
                  showTransparent ? "text-ivory hover:text-ivory/70" : "text-charcoal hover:text-warm-gray"
                }`}
                aria-label="Wishlist"
              >
                <img 
                  src="/images/wishlist-transparent.png" 
                  alt="Wishlist" 
                  className={`w-5 h-5 object-contain transition-opacity duration-300 hover:opacity-70`}
                />
              </button>
              <button
                className={`transition-colors duration-300 relative cursor-pointer ${
                  showTransparent ? "text-ivory hover:text-ivory/70" : "text-charcoal hover:text-warm-gray"
                }`}
                aria-label="Shopping bag"
              >
                <img 
                  src="/images/cart.webp" 
                  alt="Shopping Cart" 
                  className={`w-5 h-5 object-contain transition-opacity duration-300 hover:opacity-70`}
                />
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gold text-ivory text-[9px] font-ui rounded-full flex items-center justify-center">
                  0
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className={`lg:hidden transition-colors duration-300 cursor-pointer ${
              showTransparent ? "text-ivory" : "text-charcoal"
            }`}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={24} strokeWidth={1.5} /> : <Menu size={24} strokeWidth={1.5} />}
          </button>
        </nav>
      </motion.header>

      {/* Mobile Full-screen Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-40 bg-ivory flex flex-col items-center justify-center lg:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.1 + 0.1 }}
                >
                  <Link
                    to={link.path}
                    className="font-heading text-3xl font-light text-charcoal tracking-wide hover:text-gold transition-colors duration-300"
                    onClick={() => setIsMobileOpen(false)}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                className="luxury-line-wide mt-4"
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{ opacity: 1, scaleX: 1 }}
                transition={{ delay: 0.5 }}
              />
              <motion.div
                className="flex items-center gap-8 mt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                <button
                  onClick={() => {
                    setIsMobileOpen(false);
                    setIsSearchOpen(true);
                  }}
                  className="text-charcoal hover:text-gold transition-colors cursor-pointer"
                  aria-label="Search"
                >
                  <Search size={22} strokeWidth={1.5} />
                </button>
                <Link
                  to="/login"
                  onClick={() => setIsMobileOpen(false)}
                  className="text-charcoal hover:text-gold transition-colors cursor-pointer flex items-center justify-center"
                  aria-label="User Login"
                >
                  <img src="/images/usericon.webp" alt="User" className="w-[22px] h-[22px] object-contain opacity-80 hover:opacity-100" />
                </Link>
                <button className="text-charcoal hover:text-gold transition-colors cursor-pointer" aria-label="Wishlist">
                  <Heart size={22} strokeWidth={1.5} />
                </button>
                <button className="text-charcoal hover:text-gold transition-colors relative cursor-pointer" aria-label="Bag">
                  <ShoppingBag size={22} strokeWidth={1.5} />
                  <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-gold text-ivory text-[9px] font-ui rounded-full flex items-center justify-center">
                    0
                  </span>
                </button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  );
}
