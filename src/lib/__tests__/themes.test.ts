import { describe, expect, it } from "vitest";
import { THEME_PRESETS, THEME_PRESET_LIST, resolveTheme } from "@/lib/themes";
import { BRAND_CONFIG } from "@/config/brand";

describe("LOVIQUE brand & theme system", () => {
  it("exposes official LOVIQUE brand metadata and tokens", () => {
    expect(BRAND_CONFIG.name).toBe("LOVIQUE");
    expect(BRAND_CONFIG.tagline).toBe("A little world, made with love.");
    expect(BRAND_CONFIG.colors.blushRose).toBe("#F5C6D8");
    expect(BRAND_CONFIG.colors.rosewood).toBe("#A34F72");
    expect(BRAND_CONFIG.colors.deepBerry).toBe("#63364B");
    expect(BRAND_CONFIG.colors.warmIvory).toBe("#FFF9F4");
  });

  it("provides all 7 curated presets plus custom atelier", () => {
    expect(THEME_PRESET_LIST.length).toBe(8);
    expect(THEME_PRESETS["dreamy-pink"]).toBeDefined();
    expect(THEME_PRESETS["coquette-romance"]).toBeDefined();
    expect(THEME_PRESETS["floral-garden"]).toBeDefined();
    expect(THEME_PRESETS["vintage-scrapbook"]).toBeDefined();
    expect(THEME_PRESETS["fairy-tale"]).toBeDefined();
    expect(THEME_PRESETS["minimal-luxury"]).toBeDefined();
    expect(THEME_PRESETS["pastel-wonderland"]).toBeDefined();
    expect(THEME_PRESETS.custom).toBeDefined();
  });

  it("merges custom colors cleanly when preset is custom", () => {
    const resolved = resolveTheme({
      preset: "custom",
      decorations: "sparkles",
      transitionStyle: "dreamy",
      cardRadius: "soft",
      customColors: {
        background: "#FFF5FA",
        surface: "#FFFFFF",
        accent: "#F8C8DC",
        accentDeep: "#9B3D68",
        text: "#49343E",
        mutedText: "#7B616E",
        border: "#F3D7E2",
        ribbon: "#C45B85",
      },
    });
    expect(resolved.resolvedColors.accentDeep).toBe("#9B3D68");
    expect(resolved.resolvedColors.background).toBe("#FFF5FA");
  });
});
