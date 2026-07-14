import AnimatedSection from "./AnimatedSection";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  light = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <AnimatedSection className={`${align === "center" ? "text-center" : "text-left"} ${className}`}>
      {subtitle && (
        <p
          className={`font-ui text-xs tracking-[0.3em] uppercase mb-4 ${
            light ? "text-ivory/60" : "text-warm-gray"
          }`}
        >
          {subtitle}
        </p>
      )}
      <h2
        className={`font-heading text-3xl md:text-4xl lg:text-5xl font-light leading-tight ${
          light ? "text-ivory" : "text-charcoal"
        }`}
      >
        {title}
      </h2>
      <div className={`mt-6 ${align === "center" ? "flex justify-center" : ""}`}>
        <div
          className={`luxury-line-wide ${
            light ? "!bg-gradient-to-r from-transparent via-ivory/40 to-transparent" : ""
          }`}
        />
      </div>
    </AnimatedSection>
  );
}
