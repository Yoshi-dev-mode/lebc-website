"use client";

import { CountingNumber } from "@animate-ui/react/primitives/texts/counting-number";

interface FollowerCounterProps {
  count: number;
  className?: string;
}

export function FollowerCounter({ count, className = "" }: FollowerCounterProps) {
  return (
    <CountingNumber
      number={count}
      fromNumber={Math.max(0, count - 35)}
      thousandSeparator=","
      inView
      inViewOnce
      initiallyStable
      className={`tabular-nums ${className}`}
    />
  );
}
