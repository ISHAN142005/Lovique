"use client";

import React, { useRef, useState } from "react";
import { nanoid } from "nanoid";
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Lock,
  RefreshCw,
  Trash2,
  Upload,
} from "lucide-react";
import { PhotoGalleryView } from "@/components/gallery/PhotoGalleryView";
import { uploadPrivateMedia, validateImageFile } from "@/lib/mediaValidation";
import { cn } from "@/lib/utils";
import type { GiftPhoto, GiftProject, PhotoFrameId, PhotoLayoutId } from "@/types/gift";

interface PhotoGalleryEditorProps {
  gift: GiftProject;
  onChange: (updater: (prev: GiftProject) => GiftProject) => void;
}

const LAYOUT_OPTIONS: { id: PhotoLayoutId; label: string }[] = [
  { id: "polaroid", label: "Polaroids" },
  { id: "collage", label: "Editorial Collage" },
  { id: "film-strip", label: "Film Strip" },
  { id: "memory-wall", label: "Memory Wall" },
];

const FRAME_OPTIONS: { id: PhotoFrameId; label: string }[] = [
  { id: "classic-polaroid", label: "Classic Polaroid" },
  { id: "pearl-border", label: "Pearl Frame" },
  { id: "vintage-stamp", label: "Vintage Stamp" },
  { id: "minimal-matte", label: "Minimal Matte" },
];

export function PhotoGalleryEditor({ gift, onChange }: PhotoGalleryEditorProps) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const gallery = gift.gallery;

  const updateGallery = (updater: (prev: GiftProject["gallery"]) => GiftProject["gallery"]) => {
    onChange((prev) => ({
      ...prev,
      gallery: updater(prev.gallery),
    }));
  };

  const handleFiles = async (fileList: FileList | null, replacePhotoId?: string) => {
    if (!fileList || fileList.length === 0) return;
    setErrorMsg(null);
    setUploading(true);

    try {
      const files = Array.from(fileList);
      const uploadedItems: GiftPhoto[] = [];

      for (const file of files) {
        const validation = validateImageFile(file);
        if (!validation.valid) {
          setErrorMsg(validation.error ?? "Invalid image file.");
          continue;
        }
        const uploaded = await uploadPrivateMedia(file, gift.id, "image", file.name);
        uploadedItems.push({
          id: replacePhotoId ?? `photo_${nanoid(8)}`,
          mediaId: uploaded.mediaId,
          url: uploaded.url,
          fileName: uploaded.fileName,
          mimeType: uploaded.mimeType,
          sizeBytes: uploaded.sizeBytes,
          caption: file.name.replace(/\.[^.]+$/, "").replace(/[-_]/g, " "),
          date: "",
          memoryNote: "",
          order: gallery.photos.length + uploadedItems.length,
        });
      }

      if (uploadedItems.length > 0) {
        updateGallery((prev) => {
          if (replacePhotoId) {
            const replacement = uploadedItems[0];
            return {
              ...prev,
              photos: prev.photos.map((p) =>
                p.id === replacePhotoId
                  ? {
                      ...p,
                      url: replacement.url,
                      mediaId: replacement.mediaId,
                      fileName: replacement.fileName,
                      mimeType: replacement.mimeType,
                      sizeBytes: replacement.sizeBytes,
                    }
                  : p
              ),
            };
          }
          return {
            ...prev,
            photos: [...prev.photos, ...uploadedItems].map((p, idx) => ({ ...p, order: idx })),
          };
        });
      }
    } catch {
      setErrorMsg("Something went wrong while processing your photograph. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const removePhoto = async (photo: GiftPhoto) => {
    if (photo.mediaId) {
      fetch(`/api/media/${encodeURIComponent(photo.mediaId)}`, { method: "DELETE" }).catch(() => {});
    }
    updateGallery((prev) => ({
      ...prev,
      photos: prev.photos
        .filter((p) => p.id !== photo.id)
        .map((p, idx) => ({ ...p, order: idx })),
    }));
  };

  const movePhoto = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= gallery.photos.length) return;
    updateGallery((prev) => {
      const next = [...prev.photos];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return { ...prev, photos: next.map((p, idx) => ({ ...p, order: idx })) };
    });
  };

  const updatePhotoField = (id: string, field: "caption" | "date" | "memoryNote", value: string) => {
    updateGallery((prev) => ({
      ...prev,
      photos: prev.photos.map((p) => (p.id === id ? { ...p, [field]: value } : p)),
    }));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-editorial text-xl font-medium text-[#49343E]">
            Personal Photo Gallery
          </h3>
          <p className="text-xs sm:text-sm text-[#7B616E]">
            Upload favorite moments, add dates and captions, reorder photos, and pick a scrapbook layout.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPreview((p) => !p)}
            className="rounded-full border border-[#EED2DE] bg-white px-3.5 py-1.5 text-xs font-medium text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer"
          >
            {showPreview ? "Back to Editor" : "Preview Gallery"}
          </button>
          <label className="inline-flex items-center gap-2 rounded-full border border-[#EED2DE] bg-[#FFF9F4] px-3.5 py-1.5 text-xs font-medium text-[#63364B] cursor-pointer">
            <input
              type="checkbox"
              checked={gallery.enabled}
              onChange={(e) => updateGallery((g) => ({ ...g, enabled: e.target.checked }))}
              className="accent-[#63364B]"
            />
            Include Gallery
          </label>
        </div>
      </div>

      {!gallery.enabled ? (
        <div className="rounded-3xl border border-dashed border-[#E5C5D4] bg-[#FFF9F4] p-8 text-center text-sm text-[#7B616E]">
          Photo Gallery is currently hidden. Toggle &ldquo;Include Gallery&rdquo; above to add photographs.
        </div>
      ) : showPreview ? (
        <div className="rounded-3xl border border-[#F0D7E1] bg-[#FFF9F4] p-6">
          <PhotoGalleryView gallery={gallery} />
        </div>
      ) : (
        <div className="space-y-5">
          {/* Section Title + Layout / Frame Pickers */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-3xl border border-[#F0D7E1] bg-[#FFF9F4]/60 p-4">
            <div className="space-y-2.5">
              <label className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72]">
                Gallery Title & Subtitle
              </label>
              <input
                type="text"
                value={gallery.title}
                onChange={(e) => updateGallery((g) => ({ ...g, title: e.target.value }))}
                placeholder="Moments I Keep Close"
                className="w-full rounded-2xl border border-[#EED2DE] bg-white px-3.5 py-2 text-sm text-[#49343E] focus:border-[#A34F72] focus:outline-none"
              />
              <input
                type="text"
                value={gallery.subtitle}
                onChange={(e) => updateGallery((g) => ({ ...g, subtitle: e.target.value }))}
                placeholder="Subtitle..."
                className="w-full rounded-2xl border border-[#EED2DE] bg-white px-3.5 py-2 text-xs text-[#7B616E] focus:border-[#A34F72] focus:outline-none"
              />
            </div>

            <div className="space-y-3">
              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72] mb-1.5">
                  Layout Style
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {LAYOUT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateGallery((g) => ({ ...g, layout: opt.id }))}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium cursor-pointer",
                        gallery.layout === opt.id
                          ? "bg-[#63364B] text-[#FFF9F4] border-[#63364B]"
                          : "bg-white text-[#63364B] border-[#EED2DE]"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#A34F72] mb-1.5">
                  Photo Frame Style
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {FRAME_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => updateGallery((g) => ({ ...g, frameStyle: opt.id }))}
                      className={cn(
                        "rounded-full border px-3 py-1 text-xs font-medium cursor-pointer",
                        gallery.frameStyle === opt.id
                          ? "bg-[#FCE8EF] text-[#63364B] border-[#A34F72]"
                          : "bg-white text-[#7B616E] border-[#EED2DE]"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Drag-and-Drop Upload Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              handleFiles(e.dataTransfer.files);
            }}
            onClick={() => inputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") inputRef.current?.click();
            }}
            className={cn(
              "rounded-3xl border-2 border-dashed p-8 text-center transition-all cursor-pointer",
              dragging
                ? "border-[#A34F72] bg-[#FCE8EF]/65"
                : "border-[#E6C5D4] bg-[#FFF9F4] hover:border-[#C45B85] hover:bg-[#FCE8EF]/30"
            )}
          >
            <input
              ref={inputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
              multiple
              className="hidden"
              onChange={(e) => {
                handleFiles(e.target.files);
                e.target.value = "";
              }}
            />
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FCE8EF] text-[#A34F72]">
              {uploading ? <Upload className="h-5 w-5 animate-bounce" /> : <ImagePlus className="h-5 w-5" />}
            </div>
            <p className="mt-3 font-editorial text-lg text-[#49343E]">
              {uploading ? "Uploading privately..." : "Drag & drop photographs here, or click to browse"}
            </p>
            <p className="mt-1 text-xs text-[#7B616E]">
              Supports JPG, PNG, WebP, GIF, AVIF up to 6 MB each.
            </p>
            <p className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#A34F72]">
              <Lock className="h-3 w-3" /> Private by default — never listed publicly
            </p>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-2xl border border-[#DF9BB5] bg-[#FFF0F5] px-4 py-3 text-xs text-[#8C2F52]"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              {errorMsg}
            </div>
          )}

          {/* Uploaded Photo Cards */}
          {gallery.photos.length > 0 && (
            <div className="space-y-3">
              {gallery.photos.map((photo, idx) => (
                <div
                  key={photo.id}
                  className="grid grid-cols-1 sm:grid-cols-12 gap-4 rounded-3xl border border-[#F0D7E1] bg-white p-4 items-center"
                >
                  <div className="sm:col-span-3 relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#FCE8EF]/40">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={photo.url}
                      alt={photo.caption || photo.fileName}
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div className="sm:col-span-7 space-y-2">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        value={photo.caption}
                        onChange={(e) => updatePhotoField(photo.id, "caption", e.target.value)}
                        placeholder="Photo caption..."
                        className="sm:col-span-2 rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs text-[#49343E] focus:border-[#A34F72] focus:outline-none"
                      />
                      <input
                        type="date"
                        value={photo.date ?? ""}
                        onChange={(e) => updatePhotoField(photo.id, "date", e.target.value)}
                        className="rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs text-[#49343E] focus:border-[#A34F72] focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={photo.memoryNote ?? ""}
                      onChange={(e) => updatePhotoField(photo.id, "memoryNote", e.target.value)}
                      placeholder="Add the memory behind this photo (optional)..."
                      className="w-full rounded-xl border border-[#EED2DE] bg-[#FFF9F4] px-3 py-2 text-xs text-[#49343E] focus:border-[#A34F72] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2 flex sm:flex-col items-center justify-end gap-1.5">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => movePhoto(idx, -1)}
                        aria-label="Move photo up"
                        className="rounded-full border border-[#EED2DE] p-1.5 text-[#63364B] hover:bg-[#FCE8EF] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === gallery.photos.length - 1}
                        onClick={() => movePhoto(idx, 1)}
                        aria-label="Move photo down"
                        className="rounded-full border border-[#EED2DE] p-1.5 text-[#63364B] hover:bg-[#FCE8EF] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-1">
                      <label
                        title="Replace photo"
                        className="rounded-full border border-[#EED2DE] p-1.5 text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer"
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
                          className="hidden"
                          onChange={(e) => {
                            handleFiles(e.target.files, photo.id);
                            e.target.value = "";
                          }}
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => removePhoto(photo)}
                        aria-label="Delete photo"
                        className="rounded-full border border-[#F0D7E1] p-1.5 text-[#A34F72] hover:bg-[#FCE8EF] cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
