"use client";

import { useState } from "react";
import { Check, Copy, Share2, ArrowUpRight } from "lucide-react";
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
  const [lang, setLang] = useState<"en" | "tl">("en");
  const [copied, setCopied] = useState(false);

  const isDark = variant === "dark";
  const currentMessage = INVITE_MESSAGES[lang];

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(currentMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = currentMessage;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2600);
    }
  }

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

        <div
          role="group"
          aria-label="Invite message language"
          className={`inline-flex rounded-md p-1 shrink-0 self-start ${
            isDark
              ? "bg-forest border border-[rgba(203,224,209,0.2)]"
              : "bg-silk border border-line"
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setLang("en");
              setCopied(false);
            }}
            className={`px-3 py-1.5 text-[13px] font-medium rounded transition-colors ${
              lang === "en"
                ? isDark
                  ? "bg-emerald text-forest"
                  : "bg-emerald-deep text-silk"
                : isDark
                  ? "text-[#cbe0d1] hover:text-silk"
                  : "text-ink-muted hover:text-ink"
            }`}
          >
            English
          </button>
          <button
            type="button"
            onClick={() => {
              setLang("tl");
              setCopied(false);
            }}
            className={`px-3 py-1.5 text-[13px] font-medium rounded transition-colors ${
              lang === "tl"
                ? isDark
                  ? "bg-emerald text-forest"
                  : "bg-emerald-deep text-silk"
                : isDark
                  ? "text-[#cbe0d1] hover:text-silk"
                  : "text-ink-muted hover:text-ink"
            }`}
          >
            Tagalog
          </button>
        </div>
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
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-[14px] font-semibold active:scale-[0.985] transition-all duration-150 ${
            isDark
              ? "bg-emerald text-forest hover:bg-[#3ad155]"
              : "bg-emerald-deep text-silk hover:bg-emerald-hover"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              Message Copied
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              Copy Invite
            </>
          )}
        </button>

        <button
          type="button"
          onClick={handleShare}
          className={`inline-flex items-center gap-2 rounded-md px-4 py-2.5 text-[14px] font-medium active:scale-[0.985] transition-all duration-150 border ${
            isDark
              ? "border-[rgba(203,224,209,0.35)] text-silk hover:bg-forest"
              : "border-line text-ink bg-silk hover:bg-sage"
          }`}
        >
          <Share2 className="h-4 w-4" />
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
          <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}
