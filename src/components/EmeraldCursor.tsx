"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(onChange: () => void) {
  const mql = window.matchMedia(FINE_POINTER_QUERY);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getServerFinePointerSnapshot() {
  return false;
}

interface ClickBurst {
  id: number;
  x: number;
  y: number;
}

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], summary, label[for], select, input[type="checkbox"], input[type="radio"], input[type="submit"], [data-cursor="interactive"]';

const NATIVE_HIDE_SELECTOR =
  'input:not([type="button"]):not([type="submit"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]), textarea, [contenteditable="true"], iframe';

const BURST_ANGLES = [-20, -65, -110, -155, 160, 115];
const MAX_BURSTS = 6;
const BURST_DURATION_MS = 480;

export function EmeraldCursor() {
  const pointerRef = useRef<HTMLDivElement | null>(null);
  const nextIdRef = useRef(1);
  const timersRef = useRef<number[]>([]);
  const enabled = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getServerFinePointerSnapshot
  );
  const [bursts, setBursts] = useState<ClickBurst[]>([]);

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const root = document.documentElement;
    root.classList.add("lebc-custom-cursor");

    const setAttr = (name: string, value: string) => {
      const el = pointerRef.current;
      if (el && el.getAttribute(name) !== value) {
        el.setAttribute(name, value);
      }
    };

    const updateTargetState = (target: EventTarget | null) => {
      const element = target instanceof Element ? target : null;
      if (!element) {
        setAttr("data-hidden", "false");
        setAttr("data-hover", "false");
        return;
      }

      if (element.closest(NATIVE_HIDE_SELECTOR)) {
        setAttr("data-hidden", "true");
        setAttr("data-hover", "false");
        return;
      }

      setAttr("data-hidden", "false");
      setAttr("data-hover", element.closest(INTERACTIVE_SELECTOR) ? "true" : "false");
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      const el = pointerRef.current;
      if (el) {
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setAttr("data-visible", "true");
      updateTargetState(e.target);
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" && e.pointerType !== "pen") {
        return;
      }
      if (e.button !== 0) {
        return;
      }
      const el = pointerRef.current;
      if (el) {
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setAttr("data-visible", "true");
      setAttr("data-pressed", "true");
      updateTargetState(e.target);

      const element = e.target instanceof Element ? e.target : null;
      if (reducedMotionQuery.matches || element?.closest(NATIVE_HIDE_SELECTOR)) {
        return;
      }

      const id = nextIdRef.current++;
      setBursts((prev) => [...prev.slice(-(MAX_BURSTS - 1)), { id, x: e.clientX, y: e.clientY }]);

      const timer = window.setTimeout(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
        timersRef.current = timersRef.current.filter((t) => t !== timer);
      }, BURST_DURATION_MS + 40);
      timersRef.current.push(timer);
    };

    const handlePointerUp = () => {
      setAttr("data-pressed", "false");
    };

    const handlePointerLeave = () => {
      setAttr("data-visible", "false");
      setAttr("data-pressed", "false");
    };

    const handleWindowBlur = () => {
      setAttr("data-visible", "false");
      setAttr("data-pressed", "false");
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handlePointerLeave);
    window.addEventListener("blur", handleWindowBlur);

    return () => {
      root.classList.remove("lebc-custom-cursor");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      document.documentElement.removeEventListener("mouseleave", handlePointerLeave);
      window.removeEventListener("blur", handleWindowBlur);
      timersRef.current.forEach((t) => window.clearTimeout(t));
      timersRef.current = [];
    };
  }, [enabled]);

  if (!enabled) {
    return null;
  }

  return (
    <div
      className="lebc-cursor-root pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      aria-hidden="true"
    >
      {/* Click bursts: concentric emerald ripple rings + radial burst rays */}
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="lebc-cursor-click-burst"
          style={{
            transform: `translate3d(${burst.x}px, ${burst.y}px, 0)`,
          }}
        >
          <svg
            width="56"
            height="56"
            viewBox="-28 -28 56 56"
            className="lebc-cursor-ripple-svg"
            fill="none"
          >
            <circle className="lebc-cursor-ring lebc-cursor-ring-1" cx="0" cy="0" r="6" />
            <circle className="lebc-cursor-ring lebc-cursor-ring-2" cx="0" cy="0" r="10" />
            <circle className="lebc-cursor-ring lebc-cursor-ring-3" cx="0" cy="0" r="14" />
          </svg>

          <svg
            width="48"
            height="48"
            viewBox="-24 -24 48 48"
            className="lebc-cursor-rays-svg"
            fill="none"
          >
            {BURST_ANGLES.map((angle) => (
              <line
                key={angle}
                className="lebc-cursor-ray"
                x1="8.5"
                y1="0"
                x2="13.5"
                y2="0"
                transform={`rotate(${angle})`}
              />
            ))}
          </svg>
        </div>
      ))}

      {/* Active pointer anchored at exact tip (0, 0) */}
      <div
        ref={pointerRef}
        className="lebc-cursor-pointer"
        data-visible="false"
        data-hover="false"
        data-pressed="false"
        data-hidden="false"
      >
        {/* Hover ring: rotating emerald dashed circle + subtle concentric halo */}
        <div className="lebc-cursor-hover-ring">
          <svg width="30" height="30" viewBox="-15 -15 30 30" fill="none">
            <circle
              className="lebc-cursor-hover-halo"
              cx="0"
              cy="0"
              r="7.5"
              stroke="rgba(28, 181, 55, 0.38)"
              strokeWidth="1.25"
            />
            <circle
              className="lebc-cursor-hover-dashed"
              cx="0"
              cy="0"
              r="11.5"
              stroke="#1cb537"
              strokeWidth="1.8"
              strokeDasharray="3 3"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Rounded outline arrow — white fill, deep LEBC emerald stroke */}
        <svg
          className="lebc-cursor-arrow"
          width="28"
          height="28"
          viewBox="0 0 28 28"
          fill="none"
        >
          <path
            d="M 4.9 3.2 L 21.8 10.6 C 23.4 11.3 23.2 13.5 21.5 14.0 L 14.7 16.0 L 12.6 22.7 C 12.0 24.4 9.8 24.5 9.1 22.9 L 3.1 4.9 C 2.6 3.5 3.5 2.6 4.9 3.2 Z"
            fill="#fdfdfd"
            stroke="#137a26"
            strokeWidth="2.1"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </svg>
      </div>
    </div>
  );
}
