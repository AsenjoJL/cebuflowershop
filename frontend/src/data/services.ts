export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  image: string;
  cta: string;
}

export const services: Service[] = [
  {
    id: "bouquets",
    title: "Fresh Flower Bouquets",
    subtitle: "For Every Beautiful Moment",
    description:
      "Whether you're celebrating an intimate anniversary in the city or sending a surprise to someone special across Cebu, our handcrafted bouquets are designed to leave a lasting impression. We source the finest seasonal and imported blooms to create deeply personal arrangements.",
    features: [
      "Bespoke birthday & anniversary designs",
      "Elegant bridal & entourage florals",
      "Thoughtfully curated surprise deliveries",
      "Premium imported & local tropical blooms",
      "Handwritten personalized message cards",
    ],
    image: "/images/product-peony.png",
    cta: "Order a Bouquet",
  },
  {
    id: "rush",
    title: "Rush Orders",
    subtitle: "Last-Minute Luxury",
    description:
      "Forgot a special date? We understand that the most beautiful moments are sometimes spontaneous. Our Cebu-based team accepts rush orders to ensure you can still gift breathtaking floral artistry exactly when you need it most.",
    features: [
      "Same-day assembly within Metro Cebu",
      "Fast-tracked, priority design",
      "Perfect for last-minute romantic gestures",
      "Direct messaging for instant confirmation",
      "Subject to bloom availability",
    ],
    image: "/images/hero.png",
    cta: "Message for Rush Order",
  },
  {
    id: "stage-decor",
    title: "Stage Décor",
    subtitle: "Elevating Your Event Spaces",
    description:
      "Elevate your Cebu venue with our bespoke stage styling. From romantic beachfront wedding arches in Mactan to elegant corporate gala backdrops in the city, we install lush, architectural floral designs that transform any space.",
    features: [
      "Full event concept & spatial design",
      "Lush floral arches, aisles & backdrops",
      "Custom palette matching for your motif",
      "Professional on-site installation by our team",
      "Available for weddings, debuts, and galas",
    ],
    image: "/images/wedding.png",
    cta: "Request a Proposal",
  },
  {
    id: "bundles",
    title: "Flower Bundles",
    subtitle: "Curated Sets & Pairings",
    description:
      "Elevate your gifting with our exclusive flower bundles. We thoughtfully pair our signature floral arrangements with premium add-ons to create a complete, unforgettable gifting experience.",
    features: [
      "Signature bouquet & gift pairings",
      "Carefully curated luxury add-ons",
      "Themed seasonal bundles",
      "Beautifully presented packaging",
      "Ideal for grand surprises",
    ],
    image: "/images/product-dahlia.png",
    cta: "Shop Bundles",
  },
  {
    id: "wholesale",
    title: "Wholesale Flowers",
    subtitle: "Premium Blooms in Bulk",
    description:
      "We provide premium, fresh-cut flowers at wholesale quantities for fellow creatives, event planners, or grand installations requiring exceptional volume without compromising on quality.",
    features: [
      "Access to premium fresh-cut blooms",
      "Volume-based pricing tiers",
      "Consistent quality & freshness",
      "Reliable sourcing for large events",
      "Dedicated account support",
    ],
    image: "/images/atelier.png",
    cta: "Inquire for Wholesale",
  },
];
