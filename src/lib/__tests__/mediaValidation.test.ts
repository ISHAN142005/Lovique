import { describe, expect, it } from "vitest";
import {
  MAX_AUDIO_BYTES,
  MAX_IMAGE_BYTES,
  validateAudioFile,
  validateImageFile,
} from "@/lib/mediaValidation";

describe("LOVIQUE media file validation", () => {
  it("accepts valid image types within size limits", () => {
    expect(validateImageFile({ type: "image/jpeg", size: 1024 * 500, name: "photo.jpg" }).valid).toBe(true);
    expect(validateImageFile({ type: "image/webp", size: 1024 * 800, name: "memory.webp" }).valid).toBe(true);
  });

  it("rejects unsupported image formats and oversized images", () => {
    const badType = validateImageFile({ type: "application/pdf", size: 2048, name: "doc.pdf" });
    expect(badType.valid).toBe(false);
    expect(badType.error).toContain("Unsupported image format");

    const tooBig = validateImageFile({ type: "image/png", size: MAX_IMAGE_BYTES + 10, name: "huge.png" });
    expect(tooBig.valid).toBe(false);
    expect(tooBig.error).toContain("6 MB");
  });

  it("validates audio files including codecs parameter", () => {
    expect(validateAudioFile({ type: "audio/webm;codecs=opus", size: 40000 }).valid).toBe(true);
    expect(validateAudioFile({ type: "audio/mpeg", size: MAX_AUDIO_BYTES + 1 }).valid).toBe(false);
    expect(validateAudioFile({ type: "video/mp4", size: 10000 }).valid).toBe(false);
  });
});
