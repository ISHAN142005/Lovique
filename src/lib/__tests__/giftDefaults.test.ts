import { describe, expect, it } from "vitest";
import {
  BOUQUET_PRESETS,
  CURATED_DEMO_GIFT,
  OCCASION_OPTIONS,
  RELATIONSHIP_OPTIONS,
  createDefaultGift,
} from "@/lib/giftDefaults";

describe("LOVIQUE Gift Creation defaults & presets", () => {
  it("provides all 10 occasions and 8 relationships", () => {
    expect(OCCASION_OPTIONS).toHaveLength(10);
    expect(RELATIONSHIP_OPTIONS).toHaveLength(8);
  });

  it("creates unique unguessable slugs and applies bouquet presets", () => {
    const g1 = createDefaultGift("lavender-moon");
    const g2 = createDefaultGift("golden-meadow");

    expect(g1.id).not.toBe(g2.id);
    expect(g1.slug).not.toBe(g2.slug);
    expect(g1.slug.length).toBeGreaterThanOrEqual(16);
    expect(g1.bouquet.wrapping).toBe("lavender-mist");
    expect(g2.bouquet.wrapping).toBe("warm-kraft");
    expect(Object.keys(BOUQUET_PRESETS)).toHaveLength(4);
  });

  it("exposes a complete curated demo gift payload without private hashes", () => {
    expect(CURATED_DEMO_GIFT.recipient.name).toBe("Clara");
    expect(CURATED_DEMO_GIFT.bouquet.flowers.length).toBeGreaterThan(0);
    expect(CURATED_DEMO_GIFT.giftBoxes.length).toBeGreaterThan(0);
    expect("passwordHash" in CURATED_DEMO_GIFT).toBe(false);
  });
});
