"use client";

import { useEffect, useRef, useState } from "react";

interface RevealFrameProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Progressive-enhancement editorial curtain reveal for focal imagery.
 * Content stays visible in SSR and if JavaScript or IntersectionObserver is unavailable.
 */
export function RevealFrame({ children, className = "" }: RevealFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = el.getBoundingClientRect();
    // Already visible in initial viewport — avoid hiding above-the-fold media
    if (rect.top < window.innerHeight * 0.92 && rect.bottom > 0) {
      return;
    }

    setReady(true);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setRevealed(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      data-ready={ready ? "true" : "false"}
      data-revealed={revealed ? "true" : "false"}
      className={`photo-curtain ${className}`}
    >
      {children}
    </div>
  );
}
