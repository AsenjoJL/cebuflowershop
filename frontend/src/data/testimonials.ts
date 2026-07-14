export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  occasion: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    quote: "Cebu Flower Shop transformed our wedding into an absolute fairytale. The floral arch alone took my breath away — every guest said it was the most beautiful wedding they had ever attended.",
    author: "Sophia & Alexandre",
    occasion: "Wedding",
    rating: 5,
  },
  {
    id: "2",
    quote: "I've been a subscriber for over a year now, and every delivery feels like receiving a work of art. The quality and creativity never falter. It's the highlight of my week.",
    author: "Isabelle M.",
    occasion: "Subscription",
    rating: 5,
  },
  {
    id: "3",
    quote: "The Dahlia Nocturne arrangement I sent for my mother's birthday left her speechless. The packaging, the presentation, the flowers — everything was absolutely impeccable.",
    author: "James R.",
    occasion: "Birthday",
    rating: 5,
  },
  {
    id: "4",
    quote: "As a luxury hotel, we need floral partners who understand elevated aesthetics. Cebu Flower Shop consistently delivers arrangements that our guests photograph and remember.",
    author: "The Grand Meridien Hotel",
    occasion: "Corporate",
    rating: 5,
  },
  {
    id: "5",
    quote: "The concierge service has been a revelation. My personal designer remembers every anniversary, every preference. It's truly bespoke luxury that I never knew I needed.",
    author: "Catherine L.",
    occasion: "Concierge",
    rating: 5,
  },
  {
    id: "6",
    quote: "I ordered the Cadeau Botanique gift set for my wife's promotion. The attention to detail — from the hand-tied ribbon to the handwritten card — was extraordinary. Pure luxury.",
    author: "David K.",
    occasion: "Congratulations",
    rating: 5,
  },
];
