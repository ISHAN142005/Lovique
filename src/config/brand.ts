const resolvedDomain =
  process.env.NEXT_PUBLIC_APP_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const BRAND_CONFIG = {
  name: "LOVIQUE",
  tagline: "A little world, made with love.",
  heroHeadline: "A Little World Made Just For Someone Special.",
  description:
    "LOVIQUE is a luxury digital gifting atelier where you craft bespoke floral bouquets, wax-sealed letters, polaroid memories, voice notes, and interactive surprises into a private shareable keepsake.",
  domain: resolvedDomain,
  colors: {
    blushRose: "#F5C6D8",
    blushPink: "#F8C8DC",
    babyPink: "#FCE8EF",
    softBabyPink: "#FCE4EC",
    rosePink: "#EFA7C5",
    deepRose: "#C45B85",
    rosewood: "#A34F72",
    deepBerry: "#63364B",
    elegantText: "#49343E",
    warmIvory: "#FFF9F4",
    cream: "#FFF1E8",
    champagne: "#E9D6C2",
    softLavender: "#E9DDF8",
  },
  social: {
    handle: "@lovique.atelier",
    ogTitle: "LOVIQUE — A little world, made with love.",
    ogDescription:
      "Handcraft an unforgettable personalized digital gift with custom bouquets, wax-sealed letters, photo memories, and interactive surprises.",
  },
} as const;

export type BrandConfig = typeof BRAND_CONFIG;
