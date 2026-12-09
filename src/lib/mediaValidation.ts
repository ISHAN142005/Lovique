export const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

export const ALLOWED_AUDIO_TYPES = new Set([
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/ogg",
  "audio/webm",
  "audio/mp4",
  "audio/m4a",
  "audio/aac",
]);

export const MAX_IMAGE_BYTES = 6 * 1024 * 1024; // 6 MB
export const MAX_AUDIO_BYTES = 10 * 1024 * 1024; // 10 MB

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

export function validateImageFile(file: { type: string; size: number; name?: string }): ValidationResult {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return {
      valid: false,
      error: `Unsupported image format (${file.type || "unknown"}). Please upload JPG, PNG, WebP, GIF, or AVIF.`,
    };
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return {
      valid: false,
      error: `${file.name || "Image"} exceeds the 6 MB limit (${(file.size / (1024 * 1024)).toFixed(1)} MB).`,
    };
  }
  if (file.size === 0) {
    return { valid: false, error: "File appears to be empty." };
  }
  return { valid: true };
}

export function validateAudioFile(file: { type: string; size: number; name?: string }): ValidationResult {
  const normalizedType = file.type.split(";")[0].trim().toLowerCase();
  if (!ALLOWED_AUDIO_TYPES.has(normalizedType)) {
    return {
      valid: false,
      error: `Unsupported audio format (${file.type || "unknown"}). Please upload MP3, WAV, OGG, M4A, or WebM.`,
    };
  }
  if (file.size > MAX_AUDIO_BYTES) {
    return {
      valid: false,
      error: `${file.name || "Audio"} exceeds the 10 MB limit.`,
    };
  }
  if (file.size === 0) {
    return { valid: false, error: "Audio file appears to be empty." };
  }
  return { valid: true };
}

export function fileToDataUrl(file: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.readAsDataURL(file);
  });
}

/**
 * Attempts private server media upload first (`/api/media`), falling back to a local data URL
 * only if the upload endpoint is unavailable.
 */
export async function uploadPrivateMedia(
  file: File | Blob,
  giftId: string,
  kind: "image" | "audio",
  fallbackName = "upload"
): Promise<{ url: string; mediaId?: string; sizeBytes: number; mimeType: string; fileName: string }> {
  const fileName = file instanceof File ? file.name : fallbackName;
  const mimeType = (file.type || (kind === "image" ? "image/png" : "audio/webm")).split(";")[0];

  try {
    const form = new FormData();
    form.append("file", file, fileName);
    form.append("giftId", giftId);
    form.append("kind", kind);

    const res = await fetch("/api/media", {
      method: "POST",
      body: form,
    });

    if (res.ok) {
      const data = await res.json();
      if (data.url) {
        return {
          url: data.url,
          mediaId: data.mediaId,
          sizeBytes: file.size,
          mimeType,
          fileName,
        };
      }
    }
  } catch {
    // Fallback to client Data URL when running without server media route
  }

  const dataUrl = await fileToDataUrl(file);
  return {
    url: dataUrl,
    sizeBytes: file.size,
    mimeType,
    fileName,
  };
}
