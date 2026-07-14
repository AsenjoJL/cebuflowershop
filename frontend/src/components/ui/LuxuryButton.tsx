import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

interface LuxuryButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost" | "light";
  to?: string;
  href?: string;
  onClick?: () => void;
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}

const variants = {
  primary:
    "bg-charcoal text-ivory hover:bg-charcoal-light border border-charcoal hover:border-charcoal-light",
  secondary:
    "bg-transparent text-charcoal border border-charcoal/30 hover:border-charcoal hover:bg-charcoal hover:text-ivory",
  ghost:
    "bg-transparent text-charcoal border-none hover:text-gold relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-px after:bg-gold hover:after:w-full after:transition-all after:duration-500",
  light:
    "bg-ivory/10 text-ivory border border-ivory/30 hover:bg-ivory hover:text-charcoal backdrop-blur-sm",
};

export default function LuxuryButton({
  children,
  variant = "primary",
  to,
  href,
  onClick,
  className = "",
  type = "button",
  disabled = false,
}: LuxuryButtonProps) {
  const baseClasses = `inline-flex items-center justify-center font-ui text-xs tracking-[0.2em] uppercase px-8 py-4 transition-all duration-500 ease-out cursor-pointer ${variants[variant]} ${className}`;

  const motionProps = {
    whileHover: { scale: 1.02 },
    whileTap: { scale: 0.98 },
    transition: { duration: 0.2 },
  };

  if (to) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <Link to={to} className={baseClasses} style={{ padding: '16px 32px' }}>
          {children}
        </Link>
      </motion.div>
    );
  }

  if (href) {
    return (
      <motion.div {...motionProps} className="inline-block">
        <a href={href} className={baseClasses} target="_blank" rel="noopener noreferrer" style={{ padding: '16px 32px' }}>
          {children}
        </a>
      </motion.div>
    );
  }

  return (
    <motion.button
      {...motionProps}
      onClick={onClick}
      className={baseClasses}
      type={type}
      disabled={disabled}
      style={{ padding: '16px 32px' }}
    >
      {children}
    </motion.button>
  );
}
