"use client";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import {
  blur,
  ReducedMotionConfig,
  useMotionTokens,
  useShouldReduceMotion,
} from "@animate-ui/react/utils/motion";
import type { VisitorFaqItem } from "@/data/church";

interface VisitorFaqAccordionProps {
  items: readonly VisitorFaqItem[];
  defaultOpenId?: string | null;
}

const CONTENT_VAR = "--faq-panel-content";
const EDGE_MASK = `linear-gradient(to bottom, black max(100% - 16px, 200% - var(${CONTENT_VAR}, 100%)), transparent)`;

const collapsed = {
  height: 0,
  opacity: 0,
  filter: blur.disclosure,
};

const expanded = {
  height: "auto",
  opacity: 1,
  filter: "blur(0px)",
  transitionEnd: { filter: "none" },
};

const INSTANT = { duration: 0 } as const;

export function VisitorFaqAccordion({
  items,
  defaultOpenId,
}: VisitorFaqAccordionProps) {
  return (
    <ReducedMotionConfig>
      <VisitorFaqAccordionInner items={items} defaultOpenId={defaultOpenId} />
    </ReducedMotionConfig>
  );
}

function VisitorFaqAccordionInner({
  items,
  defaultOpenId,
}: VisitorFaqAccordionProps) {
  const { transition } = useMotionTokens();
  const reduce = useShouldReduceMotion();
  const baseId = useId();
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const panelRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const initialId =
    defaultOpenId === undefined ? (items[0]?.id ?? null) : defaultOpenId;
  const [openId, setOpenId] = useState<string | null>(initialId);

  const panelTransition = reduce
    ? { ...transition.disclosure, height: INSTANT }
    : transition.disclosure;
  const chevronTransition = reduce ? INSTANT : transition.disclosure;

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = items.length;
    if (count === 0) return;

    let nextIndex: number | null = null;
    if (event.key === "ArrowDown") {
      nextIndex = (index + 1) % count;
    } else if (event.key === "ArrowUp") {
      nextIndex = (index - 1 + count) % count;
    } else if (event.key === "Home") {
      nextIndex = 0;
    } else if (event.key === "End") {
      nextIndex = count - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      triggerRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <div className="divide-y divide-line border-t border-b border-line">
      {items.map((item, index) => {
        const isOpen = openId === item.id;
        const triggerId = `${baseId}-trigger-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;

        return (
          <div key={item.id}>
            <h3>
              <button
                ref={(el) => {
                  triggerRefs.current[index] = el;
                }}
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className="group flex w-full items-center justify-between gap-6 py-5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-deep rounded-sm"
              >
                <span className="font-serif text-lg sm:text-[1.22rem] leading-[1.35] font-medium text-ink transition-colors group-hover:text-emerald-deep">
                  {item.question}
                </span>
                <motion.span
                  animate={{ rotate: isOpen ? 180 : 0 }}
                  transition={chevronTransition}
                  className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    isOpen
                      ? "border-emerald-deep/30 bg-sage text-emerald-deep"
                      : "border-line text-ink-muted group-hover:border-emerald-deep/40 group-hover:text-emerald-deep"
                  }`}
                >
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                </motion.span>
              </button>
            </h3>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  ref={(el) => {
                    panelRefs.current[item.id] = el;
                  }}
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  inert={!isOpen}
                  initial={collapsed}
                  animate={{ ...expanded, transition: panelTransition }}
                  exit={{ ...collapsed, transition: panelTransition }}
                  onAnimationStart={() => {
                    const el = panelRefs.current[item.id];
                    el?.style.setProperty(CONTENT_VAR, `${el.scrollHeight}px`);
                  }}
                  onAnimationComplete={() => {
                    if (openId === item.id) {
                      panelRefs.current[item.id]?.style.removeProperty(
                        CONTENT_VAR
                      );
                    }
                  }}
                  style={{
                    overflow: "hidden",
                    maskImage: EDGE_MASK,
                    WebkitMaskImage: EDGE_MASK,
                  }}
                >
                  <p className="pb-6 pr-8 text-[15px] leading-[1.68] text-ink-muted max-w-[60ch] tabular-nums">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
