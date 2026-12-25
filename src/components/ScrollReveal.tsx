"use client";

import type { ReactNode } from "react";
import { Effect } from "@animate-ui/react/primitives/effects/effect";

interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
}: ScrollRevealProps) {
  return (
    <Effect
      inView
      inViewOnce
      delay={delay}
      fade={{ initialOpacity: 0.01, opacity: 1 }}
      slide={{ direction: "up", offset: 14 }}
      className={className}
    >
      {children}
    </Effect>
  );
}
