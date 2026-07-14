import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, perform authentication here
    // For now, simple redirect to admin dash or home
    if (email === "admin@flowershop.com") {
      navigate("/admin/products");
    } else {
      navigate("/");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 flex flex-col justify-center items-center luxury-container bg-ivory">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white p-8 sm:p-12 border border-champagne/50 shadow-xl"
      >
        <div className="text-center mb-10">
          <h1 className="text-3xl font-heading font-light text-charcoal mb-4">
            Welcome Back
          </h1>
          <p className="text-warm-gray font-ui text-sm tracking-wide">
            Sign in to your account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block font-ui text-[11px] uppercase tracking-widest text-charcoal-light mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-gray-200 py-2 px-1 focus:outline-none focus:border-gold transition-colors font-ui text-charcoal"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block font-ui text-[11px] uppercase tracking-widest text-charcoal-light">
                Password
              </label>
              <a href="#" className="font-ui text-[11px] text-warm-gray hover:text-gold transition-colors">
                Forgot?
              </a>
            </div>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-gray-200 py-2 px-1 focus:outline-none focus:border-gold transition-colors font-ui text-charcoal"
              placeholder="Enter your password"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-charcoal text-white font-ui uppercase tracking-[0.2em] text-[12px] py-4 hover:bg-gold transition-colors duration-300 mt-4"
          >
            Sign In
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="font-ui text-sm text-warm-gray">
            Don't have an account?{" "}
            <Link to="#" className="text-charcoal hover:text-gold transition-colors underline underline-offset-4">
              Create one
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
