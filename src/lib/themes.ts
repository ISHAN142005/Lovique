import type { CustomThemeColors, ThemeConfig, ThemePresetId } from "@/types/gift";

export interface ThemePresetDefinition {
  id: ThemePresetId;
  name: string;
  tagline: string;
  description: string;
  colors: CustomThemeColors;
  headingFont: "playfair" | "cormorant";
  defaultDecorations: ThemeConfig["decorations"];
  defaultTransition: ThemeConfig["transitionStyle"];
  envelopeTint: string;
  bouquetBackdrop: string;
  cardShadow: string;
  swatchGradient: string;
}

export const THEME_PRESETS: Record<ThemePresetId, ThemePresetDefinition> = {
  "dreamy-pink": {
    id: "dreamy-pink",
    name: "Dreamy Pink",
    tagline: "Signature LOVIQUE atelier",
    description: "Soft blush rose, warm ivory cotton, satin rosewood ribbons and drifting petals.",
    colors: {
      background: "#FFF9F4",
      surface: "#FFFFFF",
      accent: "#F5C6D8",
      accentDeep: "#A34F72",
      text: "#49343E",
      mutedText: "#7B616E",
      border: "#F3D7E2",
      ribbon: "#C45B85",
    },
    headingFont: "playfair",
    defaultDecorations: "petals",
    defaultTransition: "graceful",
    envelopeTint: "#FCE8EF",
    bouquetBackdrop: "radial-gradient(circle at 50% 35%, #FCE8EF 0%, #FFF9F4 72%)",
    cardShadow: "0 18px 45px -18px rgba(163, 79, 114, 0.16)",
    swatchGradient: "linear-gradient(135deg, #FCE8EF 0%, #F5C6D8 55%, #A34F72 100%)",
  },
  "coquette-romance": {
    id: "coquette-romance",
    name: "Coquette Romance",
    tagline: "Satin bows & pearl lace",
    description: "Delicate baby pink paired with deep berry calligraphy, pearl borders and silk bows.",
    colors: {
      background: "#FFF6F9",
      surface: "#FFFFFF",
      accent: "#F8C8DC",
      accentDeep: "#63364B",
      text: "#49343E",
      mutedText: "#7C5E6B",
      border: "#F1CFE0",
      ribbon: "#A34F72",
    },
    headingFont: "cormorant",
    defaultDecorations: "pearls",
    defaultTransition: "dreamy",
    envelopeTint: "#FDEEF4",
    bouquetBackdrop: "radial-gradient(circle at 50% 35%, #F8C8DC 0%, #FFF6F9 74%)",
    cardShadow: "0 20px 50px -18px rgba(99, 54, 75, 0.18)",
    swatchGradient: "linear-gradient(135deg, #FFF6F9 0%, #F8C8DC 50%, #63364B 100%)",
  },
  "floral-garden": {
    id: "floral-garden",
    name: "Floral Garden",
    tagline: "Sunlit conservatory blooms",
    description: "Warm cream linen with petal rose, sage eucalyptus accents and botanical elegance.",
    colors: {
      background: "#FFFBF5",
      surface: "#FFFFFF",
      accent: "#F3D1DC",
      accentDeep: "#8E4B63",
      text: "#3E3538",
      mutedText: "#6E6065",
      border: "#E8DDD0",
      ribbon: "#B56A80",
    },
    headingFont: "playfair",
    defaultDecorations: "petals",
    defaultTransition: "graceful",
    envelopeTint: "#FAF1E6",
    bouquetBackdrop: "radial-gradient(circle at 50% 35%, #F6EAE0 0%, #FFFBF5 72%)",
    cardShadow: "0 18px 42px -18px rgba(142, 75, 99, 0.14)",
    swatchGradient: "linear-gradient(135deg, #FFF1E8 0%, #E7F0E4 50%, #C45B85 100%)",
  },
  "vintage-scrapbook": {
    id: "vintage-scrapbook",
    name: "Vintage Scrapbook",
    tagline: "Heirloom parchment & stamps",
    description: "Champagne deckle paper, antique rosewood ink, nostalgic polaroids and wax seals.",
    colors: {
      background: "#FDF6EE",
      surface: "#FFFDF9",
      accent: "#E9D6C2",
      accentDeep: "#8C4A5E",
      text: "#473539",
      mutedText: "#7B666B",
      border: "#E5D2BF",
      ribbon: "#A34F72",
    },
    headingFont: "cormorant",
    defaultDecorations: "sparkles",
    defaultTransition: "editorial",
    envelopeTint: "#F4E7D7",
    bouquetBackdrop: "radial-gradient(circle at 50% 35%, #F4E7D7 0%, #FDF6EE 72%)",
    cardShadow: "0 16px 38px -16px rgba(99, 54, 75, 0.16)",
    swatchGradient: "linear-gradient(135deg, #FDF6EE 0%, #E9D6C2 55%, #8C4A5E 100%)",
  },
  "fairy-tale": {
    id: "fairy-tale",
    name: "Fairy Tale",
    tagline: "Starlit lavender & rose",
    description: "Soft lavender twilight blended with blush rose, delicate butterflies and golden stardust.",
    colors: {
      background: "#FAF7FE",
      surface: "#FFFFFF",
      accent: "#E9DDF8",
      accentDeep: "#7E4A82",
      text: "#42334A",
      mutedText: "#72617C",
      border: "#E4D7F4",
      ribbon: "#B66CA8",
    },
    headingFont: "cormorant",
    defaultDecorations: "butterflies",
    defaultTransition: "dreamy",
    envelopeTint: "#F1E8FB",
    bouquetBackdrop: "radial-gradient(circle at 50% 35%, #E9DDF8 0%, #FAF7FE 72%)",
    cardShadow: "0 18px 46px -18px rgba(126, 74, 130, 0.17)",
    swatchGradient: "linear-gradient(135deg, #FAF7FE 0%, #E9DDF8 48%, #C45B85 100%)",
  },
  "minimal-luxury": {
    id: "minimal-luxury",
    name: "Minimal Luxury",
    tagline: "Parisian editorial poise",
    description: "Crisp warm ivory, champagne gold hairlines, restrained typography and gallery whitespace.",
    colors: {
      background: "#FFFCF9",
      surface: "#FFFFFF",
      accent: "#E9D6C2",
      accentDeep: "#63364B",
      text: "#36282F",
      mutedText: "#73636A",
      border: "#EDE2D7",
      ribbon: "#9E6B7B",
    },
    headingFont: "cormorant",
    defaultDecorations: "minimal",
    defaultTransition: "editorial",
    envelopeTint: "#F8F2EA",
    bouquetBackdrop: "radial-gradient(circle at 50% 35%, #F7EFE6 0%, #FFFCF9 72%)",
    cardShadow: "0 14px 36px -16px rgba(54, 40, 47, 0.12)",
    swatchGradient: "linear-gradient(135deg, #FFFCF9 0%, #E9D6C2 55%, #63364B 100%)",
  },
  "pastel-wonderland": {
    id: "pastel-wonderland",
    name: "Pastel Wonderland",
    tagline: "Dreamy blush & lilac",
    description: "Whimsical baby pink, soft lilac and warm cream with joyful micro-sparkles and floating hearts.",
    colors: {
      background: "#FFF8FB",
      surface: "#FFFFFF",
      accent: "#F8C8DC",
      accentDeep: "#C45B85",
      text: "#49343E",
      mutedText: "#7E6471",
      border: "#F3D9E9",
      ribbon: "#D4729C",
    },
    headingFont: "playfair",
    defaultDecorations: "hearts",
    defaultTransition: "playful",
    envelopeTint: "#FBE9F3",
    bouquetBackdrop: "radial-gradient(circle at 50% 35%, #F8D8EB 0%, #EFE6FB 55%, #FFF8FB 100%)",
    cardShadow: "0 18px 46px -16px rgba(196, 91, 133, 0.18)",
    swatchGradient: "linear-gradient(135deg, #FCE4EC 0%, #E9DDF8 50%, #EFA7C5 100%)",
  },
  custom: {
    id: "custom",
    name: "Custom Atelier",
    tagline: "Your curated palette",
    description: "Tailor the canvas, rose accents, ribbons and typography mood to match their favorite colors.",
    colors: {
      background: "#FFF9F4",
      surface: "#FFFFFF",
      accent: "#F5C6D8",
      accentDeep: "#A34F72",
      text: "#49343E",
      mutedText: "#7B616E",
      border: "#F0D7E1",
      ribbon: "#C45B85",
    },
    headingFont: "playfair",
    defaultDecorations: "sparkles",
    defaultTransition: "graceful",
    envelopeTint: "#FCE8EF",
    bouquetBackdrop: "radial-gradient(circle at 50% 35%, #FCE8EF 0%, #FFF9F4 72%)",
    cardShadow: "0 18px 45px -18px rgba(163, 79, 114, 0.16)",
    swatchGradient: "linear-gradient(135deg, #FFF1E8 0%, #F5C6D8 50%, #63364B 100%)",
  },
};

export const THEME_PRESET_LIST: ThemePresetDefinition[] = Object.values(THEME_PRESETS);

export function resolveTheme(theme: ThemeConfig): ThemePresetDefinition & { resolvedColors: CustomThemeColors } {
  const base = THEME_PRESETS[theme.preset] ?? THEME_PRESETS["dreamy-pink"];
  const resolvedColors: CustomThemeColors =
    theme.preset === "custom" && theme.customColors
      ? { ...base.colors, ...theme.customColors }
      : base.colors;
  return {
    ...base,
    resolvedColors,
  };
}
