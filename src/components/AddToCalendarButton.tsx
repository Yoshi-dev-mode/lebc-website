"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import {
  ArrowUpRight,
  CalendarPlus,
  Check,
  ChevronDown,
  Download,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  ReducedMotionConfig,
  scale,
  useMotionTokens,
  useShouldReduceMotion,
} from "@animate-ui/react/utils/motion";
import {
  buildGoogleCalendarUrl,
  downloadIcsFile,
  getNextSundayEvent,
  parseAnnouncementCalendarEvent,
  type AnnouncementCalendarInput,
  type CalendarEventSpec,
} from "@/lib/calendar";

interface AddToCalendarButtonProps {
  mode: "sunday" | "announcement";
  announcement?: AnnouncementCalendarInput;
  label?: string;
  variant?: "solid" | "outline" | "subtle";
  align?: "left" | "right";
  isChristmas?: boolean;
}

export function AddToCalendarButton(props: AddToCalendarButtonProps) {
  return (
    <ReducedMotionConfig>
      <AddToCalendarButtonInner {...props} />
    </ReducedMotionConfig>
  );
}

function AddToCalendarButtonInner({
  mode,
  announcement,
  label,
  variant = "outline",
  align = "left",
  isChristmas = false,
}: AddToCalendarButtonProps) {
  const { transition } = useMotionTokens();
  const reduce = useShouldReduceMotion();
  const baseId = useId();
  const triggerId = `${baseId}-trigger`;
  const menuId = `${baseId}-menu`;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const savedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [open, setOpen] = useState(false);
  const [activeEvent, setActiveEvent] = useState<CalendarEventSpec | null>(null);
  const [savedIcs, setSavedIcs] = useState(false);

  const buttonLabel =
    label ??
    (mode === "sunday" ? "Remind Me This Sunday (9:30 AM)" : "Add to Calendar");

  useEffect(() => {
    return () => {
      if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleGlobalKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleGlobalKeyDown);
    };
  }, [open]);

  function resolveEvent(): CalendarEventSpec | null {
    const now = new Date();
    if (mode === "sunday") {
      return getNextSundayEvent(now);
    }
    if (!announcement) return null;
    return parseAnnouncementCalendarEvent(announcement, now);
  }

  function handleToggle() {
    if (open) {
      setOpen(false);
      return;
    }
    const nextEvent = resolveEvent();
    if (!nextEvent) return;
    setActiveEvent(nextEvent);
    setOpen(true);
  }

  function handleDownloadIcs() {
    const eventSpec = activeEvent ?? resolveEvent();
    if (!eventSpec) return;
    downloadIcsFile(eventSpec);
    setOpen(false);
    setSavedIcs(true);
    if (savedTimerRef.current) clearTimeout(savedTimerRef.current);
    savedTimerRef.current = setTimeout(() => setSavedIcs(false), 2600);
    triggerRef.current?.focus();
  }

  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const items = itemRefs.current.filter((el): el is HTMLElement => Boolean(el));
    if (items.length === 0) return;

    const currentIndex = items.findIndex((el) => el === document.activeElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      const next = currentIndex < 0 ? 0 : (currentIndex + 1) % items.length;
      items[next]?.focus();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      const prev =
        currentIndex <= 0 ? items.length - 1 : (currentIndex - 1) % items.length;
      items[prev]?.focus();
    }
  }

  const triggerClass =
    variant === "solid"
      ? `inline-flex items-center gap-2 rounded-md px-5 py-3 text-[14.5px] font-semibold text-silk transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 ${
          isChristmas
            ? "bg-[#982027] hover:bg-[#7c181e] focus-visible:outline-[#982027]"
            : "bg-emerald-deep hover:bg-emerald-hover focus-visible:outline-emerald-deep"
        }`
      : variant === "outline"
        ? "inline-flex items-center gap-2 rounded-md border border-line bg-silk px-4 py-3 text-[14px] font-medium text-ink transition-colors hover:bg-stone focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep"
        : "inline-flex items-center gap-1.5 rounded-md border border-line bg-stone/70 px-3 py-1.5 text-[13px] font-medium text-ink transition-colors hover:border-[#b7cbbd] hover:bg-sage focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-deep";

  const alignClass =
    align === "right" ? "left-0 sm:left-auto sm:right-0" : "left-0";
  const hiddenState = { opacity: 0, scale: reduce ? 1 : scale.menu };
  const googleUrl = activeEvent ? buildGoogleCalendarUrl(activeEvent) : "";

  return (
    <div
      ref={containerRef}
      className={`relative inline-flex ${open ? "z-30" : ""}`}
    >
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={handleToggle}
        className={triggerClass}
      >
        {savedIcs ? (
          <Check
            className={`h-4 w-4 shrink-0 ${
              variant === "solid" ? "text-silk" : "text-emerald-deep"
            }`}
            aria-hidden="true"
          />
        ) : (
          <CalendarPlus
            className={`h-4 w-4 shrink-0 ${
              variant === "solid" ? "text-silk" : "text-emerald-deep"
            }`}
            aria-hidden="true"
          />
        )}
        <span className="whitespace-nowrap">
          {savedIcs ? "Saved (.ics)" : buttonLabel}
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 shrink-0 opacity-80 transition-transform duration-200 ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      <span className="sr-only" role="status" aria-live="polite">
        {savedIcs ? "Calendar reminder downloaded" : ""}
      </span>

      <AnimatePresence>
        {open && activeEvent && (
          <motion.div
            id={menuId}
            role="menu"
            aria-labelledby={triggerId}
            onKeyDown={handleMenuKeyDown}
            initial={hiddenState}
            animate={{ opacity: 1, scale: 1, transition: transition.menu }}
            exit={{ ...hiddenState, transition: transition.menu }}
            style={{
              transformOrigin: align === "right" ? "top right" : "top left",
            }}
            className={`absolute top-full mt-2 z-30 ${alignClass} w-[min(17.5rem,calc(100vw-2.5rem))] rounded-xl border border-line bg-silk p-1.5 shadow-[0_10px_28px_rgba(11,41,21,0.10)]`}
          >
            <div className="px-3 py-2 border-b border-line mb-1">
              <p className="text-[12.5px] font-semibold text-ink tabular-nums">
                {activeEvent.displayDateLabel}
              </p>
              <p className="text-[12px] text-ink-muted">
                Lemery, Batangas
              </p>
            </div>

            <a
              ref={(el) => {
                itemRefs.current[0] = el;
              }}
              href={googleUrl}
              target="_blank"
              rel="noopener noreferrer"
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-[14px] font-medium text-ink transition-colors hover:bg-sage focus-visible:bg-sage focus-visible:outline-none"
            >
              <span>Google Calendar</span>
              <ArrowUpRight
                className="h-4 w-4 text-emerald-deep shrink-0"
                aria-hidden="true"
              />
            </a>

            <button
              ref={(el) => {
                itemRefs.current[1] = el;
              }}
              type="button"
              role="menuitem"
              onClick={handleDownloadIcs}
              className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-[14px] font-medium text-ink transition-colors hover:bg-sage focus-visible:bg-sage focus-visible:outline-none"
            >
              <span>Apple Calendar / Outlook (.ics)</span>
              <Download
                className="h-4 w-4 text-emerald-deep shrink-0"
                aria-hidden="true"
              />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
