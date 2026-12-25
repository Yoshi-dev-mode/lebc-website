"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, ChevronDown, ChevronUp, Search, X } from "lucide-react";
import { Highlight, HighlightItem } from "@animate-ui/react/primitives/effects/highlight";
import { useMotionTokens } from "@animate-ui/react/utils/motion";
import {
  ARCHIVE_YEARS,
  FACEBOOK_ALBUM_ARCHIVE,
  type ArchiveAlbum,
} from "@/data/albums";

type YearFilter = "all" | ArchiveAlbum["year"];

const INITIAL_VISIBLE = 8;
const STEP_SIZE = 10;

export function FacebookAlbumArchive() {
  const { spring } = useMotionTokens();
  const [selectedYear, setSelectedYear] = useState<YearFilter>("all");
  const [query, setQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);

  const handleSelectYear = (year: YearFilter) => {
    setSelectedYear(year);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const handleQueryChange = (next: string) => {
    setQuery(next);
    setVisibleCount(INITIAL_VISIBLE);
  };

  const handleReset = () => {
    setSelectedYear("all");
    setQuery("");
    setVisibleCount(INITIAL_VISIBLE);
  };

  const yearCounts = useMemo(() => {
    const counts = new Map<ArchiveAlbum["year"], number>();
    for (const year of ARCHIVE_YEARS) {
      counts.set(year, 0);
    }
    for (const album of FACEBOOK_ALBUM_ARCHIVE) {
      counts.set(album.year, (counts.get(album.year) ?? 0) + 1);
    }
    return counts;
  }, []);

  const filteredAlbums = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return FACEBOOK_ALBUM_ARCHIVE.filter((album) => {
      if (selectedYear !== "all" && album.year !== selectedYear) {
        return false;
      }
      if (!normalized) return true;
      return (
        album.title.toLowerCase().includes(normalized) ||
        album.description.toLowerCase().includes(normalized) ||
        album.date.toLowerCase().includes(normalized) ||
        String(album.year).includes(normalized)
      );
    });
  }, [selectedYear, query]);

  const hasActiveFilter = selectedYear !== "all" || query.trim().length > 0;
  const visibleAlbums = filteredAlbums.slice(0, visibleCount);
  const hasMore = visibleAlbums.length < filteredAlbums.length;
  const canShowLess = visibleCount > INITIAL_VISIBLE;

  return (
    <div className="space-y-8">
      {/* Year filter tabs + search control */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-line pb-4">
        <Highlight
          mode="parent"
          value={String(selectedYear)}
          controlledItems
          className="rounded-md bg-silk border border-emerald/25"
          transition={spring.selection}
          containerClassName="flex flex-wrap items-center gap-x-2 gap-y-2"
        >
          <div
            role="tablist"
            aria-label="Filter Facebook albums by year"
            className="contents"
          >
            <HighlightItem value="all" asChild>
              <button
                type="button"
                role="tab"
                aria-selected={selectedYear === "all"}
                onClick={() => handleSelectYear("all")}
                className={`relative z-10 px-3 py-1.5 rounded-md text-[14px] transition-colors whitespace-nowrap tabular-nums ${
                  selectedYear === "all"
                    ? "text-emerald-deep font-semibold"
                    : "text-ink-muted font-medium hover:text-ink"
                }`}
              >
                All ({FACEBOOK_ALBUM_ARCHIVE.length})
              </button>
            </HighlightItem>

            {ARCHIVE_YEARS.map((year) => {
              const active = selectedYear === year;
              return (
                <HighlightItem key={year} value={String(year)} asChild>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectYear(year)}
                    className={`relative z-10 px-3 py-1.5 rounded-md text-[14px] transition-colors whitespace-nowrap tabular-nums ${
                      active
                        ? "text-emerald-deep font-semibold"
                        : "text-ink-muted font-medium hover:text-ink"
                    }`}
                  >
                    {year} ({yearCounts.get(year) ?? 0})
                  </button>
                </HighlightItem>
              );
            })}
          </div>
        </Highlight>

        {/* Compact search input */}
        <div className="relative w-full lg:w-80 shrink-0">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-ink-muted"
            aria-hidden="true"
          />
          <input
            type="text"
            inputMode="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => handleQueryChange(e.target.value)}
            placeholder="Search albums, e.g. Baptism, Youth..."
            aria-label="Search Facebook album archive"
            className="w-full rounded-md border border-line bg-silk pl-10 pr-9 py-2 text-[14px] text-ink placeholder:text-ink-muted/75 focus:border-emerald-deep focus:outline-none focus-visible:outline-none focus:ring-2 focus:ring-emerald-deep/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => handleQueryChange("")}
              aria-label="Clear album search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-ink-muted hover:text-ink"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results count summary when filtered */}
      {hasActiveFilter && (
        <div className="flex flex-wrap items-center justify-between gap-3 text-[13.5px] text-ink-muted">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-ink">{filteredAlbums.length}</span>{" "}
            {filteredAlbums.length === 1 ? "album" : "albums"}
            {selectedYear !== "all" ? ` from ${selectedYear}` : ""}
            {query.trim() ? ` matching “${query.trim()}”` : ""}.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="font-semibold text-emerald-deep hover:underline"
          >
            Reset filter
          </button>
        </div>
      )}

      {/* Archive list */}
      {visibleAlbums.length > 0 ? (
        <div className="space-y-6">
          <div className="divide-y divide-line border-t border-b border-line">
            {visibleAlbums.map((album) => (
              <a
                key={album.id}
                href={album.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-5 grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-6 items-baseline"
              >
                <div className="md:col-span-4 space-y-0.5">
                  <h3 className="font-serif text-xl font-medium text-ink group-hover:text-emerald-deep transition-colors">
                    {album.title}
                  </h3>
                  <p className="text-[13px] font-medium text-emerald-deep tabular-nums">
                    {album.date} &middot; {album.photoCount} photos
                  </p>
                </div>

                <p className="md:col-span-6 text-[15px] leading-relaxed text-ink-muted">
                  {album.description}
                </p>

                <div className="md:col-span-2 md:text-right">
                  <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-emerald-deep group-hover:underline whitespace-nowrap">
                    Open album
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </a>
            ))}
          </div>

          {filteredAlbums.length > INITIAL_VISIBLE && (
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-[13.5px] text-ink-muted tabular-nums">
                Showing {visibleAlbums.length} of {filteredAlbums.length} albums
              </p>

              <div className="flex flex-wrap items-center gap-3">
                {hasMore && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setVisibleCount((prev) =>
                          Math.min(prev + STEP_SIZE, filteredAlbums.length)
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-deep/30 bg-silk px-5 py-2 text-[14px] font-semibold text-emerald-deep hover:border-emerald-deep hover:bg-sage transition-colors"
                    >
                      See more
                      <ChevronDown className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setVisibleCount(filteredAlbums.length)}
                      className="text-[13.5px] font-medium text-ink-muted hover:text-emerald-deep hover:underline px-2 py-1 transition-colors"
                    >
                      Show all
                    </button>
                  </>
                )}

                {canShowLess && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(INITIAL_VISIBLE)}
                    className="inline-flex items-center gap-1 text-[13.5px] font-medium text-ink-muted hover:text-emerald-deep hover:underline px-2 py-1 transition-colors"
                  >
                    Show less
                    <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      ) : (
        <div className="rounded-xl border border-line bg-silk px-6 py-12 text-center space-y-3">
          <p className="font-serif text-xl font-medium text-ink">
            No matching albums found
          </p>
          <p className="text-[14.5px] text-ink-muted">
            Try another keyword or clear your filter to browse all{" "}
            {FACEBOOK_ALBUM_ARCHIVE.length} church albums.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-2 inline-flex items-center justify-center rounded-md bg-emerald-deep px-5 py-2.5 text-[14px] font-semibold text-silk hover:bg-emerald-hover transition-colors"
          >
            Reset filter
          </button>
        </div>
      )}
    </div>
  );
}
