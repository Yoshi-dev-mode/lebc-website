"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { Highlight, HighlightItem } from "@animate-ui/react/primitives/effects/highlight";
import { useMotionTokens } from "@animate-ui/react/utils/motion";
import {
  EVENT_PHOTOS,
  RECENT_EVENTS,
  type EventAlbum,
  type EventPhoto,
} from "@/data/church";

export function EventPhotoGallery() {
  const { spring } = useMotionTokens();
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const albumMap = useMemo(() => {
    const map = new Map<string, EventAlbum>();
    for (const album of RECENT_EVENTS) map.set(album.id, album);
    return map;
  }, []);

  const filteredPhotos: EventPhoto[] = useMemo(() => {
    if (selectedAlbumId === "all") return EVENT_PHOTOS;
    return EVENT_PHOTOS.filter((photo) => photo.albumId === selectedAlbumId);
  }, [selectedAlbumId]);

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] ?? null : null;
  const activeAlbum = activePhoto ? albumMap.get(activePhoto.albumId) : null;

  useEffect(() => {
    if (lightboxIndex === null) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredPhotos.length
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
        );
      }
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, filteredPhotos.length]);

  return (
    <div className="space-y-10">
      {/* Editorial hairline album filter bar */}
      <Highlight
        mode="parent"
        value={selectedAlbumId}
        controlledItems
        className="rounded-md bg-sage border border-emerald/25"
        transition={spring.selection}
        containerClassName="flex flex-wrap items-center gap-x-2 gap-y-2 border-b border-line pb-4"
      >
        <div
          role="tablist"
          aria-label="Filter photos by church event album"
          className="contents"
        >
          <HighlightItem value="all" asChild>
            <button
              type="button"
              role="tab"
              aria-selected={selectedAlbumId === "all"}
              onClick={() => {
                setSelectedAlbumId("all");
                setLightboxIndex(null);
              }}
              className={`relative z-10 px-3 py-1.5 rounded-md text-[14px] font-medium transition-colors whitespace-nowrap ${
                selectedAlbumId === "all"
                  ? "text-emerald-deep font-semibold"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              All Events ({EVENT_PHOTOS.length})
            </button>
          </HighlightItem>

          {RECENT_EVENTS.map((album) => {
            const active = selectedAlbumId === album.id;
            return (
              <HighlightItem key={album.id} value={album.id} asChild>
                <button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedAlbumId(album.id);
                    setLightboxIndex(null);
                  }}
                  className={`relative z-10 px-3 py-1.5 rounded-md text-[14px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "text-emerald-deep font-semibold"
                      : "text-ink-muted hover:text-ink"
                  }`}
                >
                  {album.shortLabel}
                </button>
              </HighlightItem>
            );
          })}
        </div>
      </Highlight>

      {/* Responsive Editorial Photo Grid */}
      <div
        key={selectedAlbumId}
        className="sanctuary-panel-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10"
      >
        {filteredPhotos.map((photo, index) => {
          const album = albumMap.get(photo.albumId);
          return (
            <figure key={photo.id} className="group flex flex-col gap-3">
              <button
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View larger photo: ${photo.caption}`}
                className="relative aspect-[3/2] w-full overflow-hidden rounded-xl bg-stone text-left cursor-zoom-in focus-visible:outline-emerald-deep"
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 47vw, 100vw"
                  className={`object-cover transition-transform duration-500 group-hover:scale-[1.025] ${
                    photo.imagePosition ?? "object-center"
                  }`}
                />
              </button>

              <figcaption className="space-y-1">
                <div className="flex items-baseline justify-between gap-2 text-[13px]">
                  <span className="font-semibold text-emerald-deep">
                    {album?.shortLabel}
                  </span>
                  <span className="text-ink-muted tabular-nums">
                    {album?.date}
                  </span>
                </div>
                <p className="text-[14px] leading-relaxed text-ink-muted">
                  {photo.caption}
                </p>
              </figcaption>
            </figure>
          );
        })}
      </div>

      {/* Accessible Lightbox Dialog — portaled to body so transforms never trap fixed positioning */}
      {activePhoto &&
        lightboxIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeAlbum?.title ?? "Event photo"}
            className="dark-surface sanctuary-lightbox-backdrop fixed inset-0 z-[100] bg-[#071c0e]/95 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={() => setLightboxIndex(null)}
          >
            <div
              className="sanctuary-lightbox-frame relative w-full max-w-5xl max-h-full flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 text-silk shrink-0">
                <p className="text-[14px] text-[#cbe0d1] tabular-nums">
                  {lightboxIndex + 1} / {filteredPhotos.length}
                  {activeAlbum ? ` · ${activeAlbum.title}` : ""}
                </p>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(null)}
                  aria-label="Close photo viewer"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[rgba(203,224,209,0.3)] text-silk hover:bg-forest-soft active:scale-95 transition-all duration-150"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="relative w-full h-[65vh] sm:h-[72vh] max-h-[680px] overflow-hidden rounded-xl bg-forest">
                <div
                  key={activePhoto.id}
                  className="sanctuary-photo-swap absolute inset-0"
                >
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    sizes="(min-width: 1024px) 1024px, 95vw"
                    className="object-contain bg-[#06150b]"
                    priority
                  />
                </div>

                {filteredPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex - 1 + filteredPhotos.length) %
                            filteredPhotos.length
                        )
                      }
                      aria-label="Previous photo"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#071c0e]/80 border border-[rgba(203,224,209,0.35)] text-silk hover:bg-forest-soft active:scale-95 transition-all duration-150"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxIndex(
                          (lightboxIndex + 1) % filteredPhotos.length
                        )
                      }
                      aria-label="Next photo"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#071c0e]/80 border border-[rgba(203,224,209,0.35)] text-silk hover:bg-forest-soft active:scale-95 transition-all duration-150"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1 shrink-0">
                <p className="text-[15px] text-silk leading-relaxed max-w-2xl">
                  {activePhoto.caption}
                </p>
                {activeAlbum && (
                  <a
                    href={activeAlbum.albumUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#9deea9] hover:underline shrink-0"
                  >
                    Open full album on Facebook
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
