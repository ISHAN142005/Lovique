"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarHeart, ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { cn, formatDisplayDate } from "@/lib/utils";
import type { GiftPhoto, PhotoFrameId, PhotoGalleryConfig } from "@/types/gift";

interface PhotoGalleryViewProps {
  gallery: PhotoGalleryConfig;
  accentColor?: string;
}

const FRAME_CLASSES: Record<PhotoFrameId, string> = {
  "classic-polaroid": "bg-white p-3 pb-6 rounded-2xl shadow-polaroid border border-[#EFE2D6]",
  "pearl-border": "bg-[#FFFDF9] p-3.5 pb-6 rounded-3xl pearl-border shadow-lovique",
  "vintage-stamp": "bg-[#FDF6EE] p-3.5 pb-6 rounded-2xl border-2 border-dashed border-[#DFC7B0] shadow-lovique",
  "minimal-matte": "bg-white p-2.5 pb-5 rounded-2xl border border-[#F0D7E1] shadow-sm",
};

export function PhotoGalleryView({ gallery }: PhotoGalleryViewProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const photos = [...gallery.photos].sort((a, b) => a.order - b.order);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight") setLightboxIdx((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, photos.length]);

  if (photos.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-[#E8C5D4] bg-white/70 p-10 text-center text-sm text-[#7B616E]">
        No photographs added yet.
      </div>
    );
  }

  const frameClass = FRAME_CLASSES[gallery.frameStyle] ?? FRAME_CLASSES["classic-polaroid"];

  const renderCard = (photo: GiftPhoto, idx: number, extraClass?: string) => (
    <motion.button
      key={photo.id}
      type="button"
      onClick={() => setLightboxIdx(idx)}
      whileHover={{ y: -4, rotate: 0 }}
      transition={{ duration: 0.25 }}
      className={cn(
        "group relative text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A34F72]",
        frameClass,
        extraClass
      )}
    >
      <div className="relative overflow-hidden rounded-xl bg-[#FCE8EF]/40 aspect-[4/3]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photo.url}
          alt={photo.caption || `Memory ${idx + 1}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-[#63364B] opacity-0 transition-opacity group-hover:opacity-100 shadow-xs">
          <Expand className="h-3.5 w-3.5" />
        </span>
      </div>
      <div className="mt-3 px-1">
        {photo.date && (
          <p className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.16em] text-[#A34F72]">
            <CalendarHeart className="h-3 w-3" />
            {formatDisplayDate(photo.date)}
          </p>
        )}
        {photo.caption && (
          <p className="mt-0.5 font-handwritten text-2xl leading-snug text-[#49343E]">
            {photo.caption}
          </p>
        )}
        {photo.memoryNote && (
          <p className="mt-1 text-xs leading-relaxed text-[#7B616E] line-clamp-2">
            {photo.memoryNote}
          </p>
        )}
      </div>
    </motion.button>
  );

  return (
    <div className="space-y-6">
      {/* Polaroid Layout */}
      {gallery.layout === "polaroid" && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {photos.map((photo, idx) =>
            renderCard(photo, idx, idx % 3 === 0 ? "-rotate-1" : idx % 3 === 1 ? "rotate-1" : "-rotate-0.5")
          )}
        </div>
      )}

      {/* Editorial Collage Layout */}
      {gallery.layout === "collage" && (
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5">
          {photos.map((photo, idx) =>
            renderCard(
              photo,
              idx,
              idx % 3 === 0 ? "sm:col-span-7" : idx % 3 === 1 ? "sm:col-span-5" : "sm:col-span-6"
            )
          )}
        </div>
      )}

      {/* Cinema Film-Strip Layout */}
      {gallery.layout === "film-strip" && (
        <div className="rounded-[28px] bg-[#49343E] p-4 sm:p-6 shadow-lovique-lg">
          <div className="mb-3 flex justify-between px-2" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="h-2.5 w-4 rounded-xs bg-[#FFF9F4]/20" />
            ))}
          </div>
          <div className="flex gap-4 overflow-x-auto pb-3 snap-x">
            {photos.map((photo, idx) => (
              <div key={photo.id} className="w-[260px] sm:w-[300px] shrink-0 snap-center">
                {renderCard(photo, idx)}
              </div>
            ))}
          </div>
          <div className="mt-2 flex justify-between px-2" aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className="h-2.5 w-4 rounded-xs bg-[#FFF9F4]/20" />
            ))}
          </div>
        </div>
      )}

      {/* Memory Wall Masonry-Style Layout */}
      {gallery.layout === "memory-wall" && (
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {photos.map((photo, idx) => (
            <div key={photo.id} className="break-inside-avoid">
              {renderCard(photo, idx, "w-full")}
            </div>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox Photo Viewer */}
      <AnimatePresence>
        {lightboxIdx !== null && photos[lightboxIdx] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1520]/90 backdrop-blur-md p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Fullscreen photo viewer"
            onClick={() => setLightboxIdx(null)}
          >
            <div
              className="relative max-w-4xl w-full rounded-3xl bg-[#FFF9F4] p-4 sm:p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close fullscreen photo"
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#63364B] shadow-md hover:bg-[#FCE8EF] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative overflow-hidden rounded-2xl bg-[#FCE8EF]/30 max-h-[65vh] flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photos[lightboxIdx].url}
                  alt={photos[lightboxIdx].caption || "Full size memory"}
                  className="max-h-[65vh] w-auto object-contain rounded-xl"
                />
              </div>

              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  {photos[lightboxIdx].date && (
                    <p className="text-xs uppercase tracking-[0.16em] text-[#A34F72]">
                      {formatDisplayDate(photos[lightboxIdx].date)}
                    </p>
                  )}
                  <p className="font-handwritten text-3xl text-[#49343E]">
                    {photos[lightboxIdx].caption || `Memory ${lightboxIdx + 1}`}
                  </p>
                  {photos[lightboxIdx].memoryNote && (
                    <p className="mt-1 text-sm text-[#7B616E]">
                      {photos[lightboxIdx].memoryNote}
                    </p>
                  )}
                </div>

                {photos.length > 1 && (
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + photos.length) % photos.length))
                      }
                      aria-label="Previous photo"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EED2DE] bg-white text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <span className="text-xs text-[#7B616E] px-1">
                      {lightboxIdx + 1} / {photos.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % photos.length))
                      }
                      aria-label="Next photo"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#EED2DE] bg-white text-[#63364B] hover:bg-[#FCE8EF] cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
