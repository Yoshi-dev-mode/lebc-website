"use client";

import { useState } from "react";
import { Check, Copy, Share2, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { CopyButton, CopyButtonIcon } from "@animate-ui/react/primitives/buttons/copy";
import { Highlight, HighlightItem } from "@animate-ui/react/primitives/effects/highlight";
import { blur, useMotionTokens } from "@animate-ui/react/utils/motion";
import { CHURCH } from "@/data/church";

interface ShareInviteToolkitProps {
  variant?: "dark" | "light";
}

const INVITE_MESSAGES = {
  en: `Join us this Sunday at 9:30 AM at Lemery Evangelical Bible Church! We meet at Filipinismo St., Corner Mariño, Lemery, Batangas — or watch live with #pamilyanglebc on Facebook: ${CHURCH.facebookUrl}`,
  tl: `Tara na sa darating na Linggo, 9:30 AM, sa Lemery Evangelical Bible Church! Matatagpuan kami sa Filipinismo St., Corner Mariño, Lemery, Batangas — o makisama online sa #pamilyanglebc: ${CHURCH.facebookUrl}`,
} as const;

export function ShareInviteToolkit({
  variant = "dark",
}: ShareInviteToolkitProps) {
  const { spring, transition } = useMotionTokens();
  const [lang, setLang] = useState<"en" | "tl">("en");
  const [copied, setCopied] = useState(false);

  const isDark = variant === "dark";
  const currentMessage = INVITE_MESSAGES[lang];

  async function handleShare() {
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: CHURCH.name,
          text: currentMessage,
          url: CHURCH.facebookUrl,
        });
        return;
      } catch {
        // User cancelled or share unsupported — fall through to Facebook sharer
      }
    }
    const fbShareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
      CHURCH.facebookUrl
    )}&quote=${encodeURIComponent(currentMessage)}`;
    window.open(fbShareUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <div
      className={`rounded-xl p-6 sm:p-8 ${
        isDark
          ? "bg-forest-soft border border-[rgba(203,224,209,0.22)] text-silk"
          : "bg-stone border border-line text-ink"
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
        <div>
          <h3
            className={`font-serif text-xl sm:text-2xl font-medium ${
              isDark ? "text-silk" : "text-ink"
            }`}
          >
            Invite a Friend to Sunday Worship
          </h3>
          <p
            className={`text-[14px] mt-1 ${
              isDark ? "text-[#cbe0d1]" : "text-ink-muted"
            }`}
          >
            Help share <span className="font-medium">{CHURCH.hashtag}</span>{" "}
            with family and neighbors in Batangas.
          </p>
        </div>

        <Highlight
          mode="parent"
          value={lang}
          controlledItems
          transition={spring.selection}
          className={isDark ? "rounded bg-emerald" : "rounded bg-emerald-deep"}
          containerClassName={`inline-flex rounded-md p-1 shrink-0 self-start ${
            isDark
              ? "bg-forest border border-[rgba(203,224,209,0.2)]"
              : "bg-silk border border-line"
          }`}
        >
          <div role="group" aria-label="Invite message language" className="contents">
            <HighlightItem value="en" asChild>
              <button
                type="button"
                aria-pressed={lang === "en"}
                onClick={() => {
                  setLang("en");
                  setCopied(false);
                }}
                className={`relative z-10 px-3 py-1.5 text-[13px] font-medium rounded transition-colors ${
                  lang === "en"
                    ? isDark
                      ? "text-forest font-semibold"
                      : "text-silk font-semibold"
                    : isDark
                      ? "text-[#cbe0d1] hover:text-silk"
                      : "text-ink-muted hover:text-ink"
                }`}
              >
                English
              </button>
            </HighlightItem>
            <HighlightItem value="tl" asChild>
              <button
                type="button"
                aria-pressed={lang === "tl"}
                onClick={() => {
                  setLang("tl");
                  setCopied(false);
                }}
                className={`relative z-10 px-3 py-1.5 text-[13px] font-medium rounded transition-colors ${
                  lang === "tl"
                    ? isDark
                      ? "text-forest font-semibold"
                      : "text-silk font-semibold"
                    : isDark
                      ? "text-[#cbe0d1] hover:text-silk"
                      : "text-ink-muted hover:text-ink"
                }`}
              >
                Tagalog
              </button>
            </HighlightItem>
          </div>
        </Highlight>
      </div>

      <p
        key={lang}
        className={`sanctuary-panel-in rounded-lg px-4 py-3.5 text-[15px] leading-relaxed mb-5 ${
          isDark
            ? "bg-forest/80 text-silk border border-[rgba(203,224,209,0.16)]"
            : "bg-silk text-ink border border-line"
        }`}
      >
        “{currentMessage}”
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <CopyButton
          content={currentMessage}
          delay={2400}
          copied={copied}
          onCopiedChange={(next) => setCopied(next)}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-[14px] font-semibold transition-colors duration-150 ${
            isDark
              ? "bg-emerald text-forest hover:bg-[#3ad155]"
              : "bg-emerald-deep text-silk hover:bg-emerald-hover"
          }`}
        >
          <CopyButtonIcon
            icon={<Copy className="h-4 w-4" aria-hidden="true" />}
            copiedIcon={<Check className="h-4 w-4" aria-hidden="true" />}
            className="inline-flex h-4 w-4 items-center justify-center shrink-0"
          />
          <span className="inline-grid items-center">
            <span className="invisible col-start-1 row-start-1 whitespace-nowrap">
              Message Copied
            </span>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={copied ? "copied" : "copy"}
                initial={{ opacity: 0, filter: blur.icon }}
                animate={{ opacity: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, filter: blur.icon }}
                transition={transition.swap}
                className="col-start-1 row-start-1 whitespace-nowrap"
              >
                {copied ? "Message Copied" : "Copy Invite"}
              </motion.span>
            </AnimatePresence>
          </span>
        </CopyButton>

        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Invite message copied to clipboard" : ""}
        </span>

        <button
          type="button"
          onClick={handleShare}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-[14px] font-medium active:scale-[0.985] transition-colors duration-150 border ${
            isDark
              ? "border-[rgba(203,224,209,0.35)] text-silk hover:bg-forest"
              : "border-line text-ink bg-silk hover:bg-sage"
          }`}
        >
          <Share2 className="h-4 w-4" aria-hidden="true" />
          Share on Facebook
        </button>

        <a
          href={CHURCH.facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`group inline-flex items-center gap-1.5 px-2 py-2 text-[14px] font-medium hover:underline ${
            isDark ? "text-[#9deea9]" : "text-emerald-deep"
          }`}
        >
          Follow {CHURCH.handle}
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </div>
  );
}
