"use client";

import { useState, FormEvent } from "react";
import {
  Check,
  Copy,
  MessageCircle,
  RotateCcw,
  AlertCircle,
} from "lucide-react";
import { buildMessengerLink, CHURCH } from "@/data/church";
import { AddToCalendarButton } from "@/components/AddToCalendarButton";

function copyTextFallback(text: string): Promise<void> {
  if (navigator.clipboard?.writeText) {
    return navigator.clipboard.writeText(text);
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "absolute";
  textarea.style.left = "-9999px";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
  return Promise.resolve();
}

export function PlanYourVisitForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [party, setParty] = useState("Coming solo");
  const [visitWhen, setVisitWhen] = useState("This coming Sunday (9:30 AM)");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please share your name so our welcome team can greet you.");
      return;
    }
    setError(null);

    const lines = [
      `Hello ${CHURCH.name}! I'd like to plan a visit.`,
      `Name: ${name.trim()}`,
      `When: ${visitWhen}`,
      `Group: ${party}`,
    ];
    if (contact.trim()) lines.push(`Contact: ${contact.trim()}`);
    if (notes.trim()) lines.push(`Notes: ${notes.trim()}`);

    setSubmittedMessage(lines.join("\n"));
  }

  if (submittedMessage) {
    const messengerHref = buildMessengerLink(submittedMessage);
    return (
      <div className="sanctuary-panel-in rounded-xl bg-sage border border-emerald/40 p-7 sm:p-8 space-y-5">
        <div className="space-y-2">
          <h3 className="font-serif text-2xl font-medium text-ink">
            We can’t wait to welcome you, {name.trim()}!
          </h3>
          <p className="text-[15px] leading-relaxed text-ink-muted">
            Because our church communicates directly through Facebook Messenger,
            tap below to send your visit note straight to our welcome team so
            someone can greet you this Sunday at 9:30 AM.
          </p>
        </div>

        <pre className="whitespace-pre-wrap font-sans text-[14px] leading-relaxed bg-silk border border-line rounded-lg p-4 text-ink">
          {submittedMessage}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={messengerHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-emerald-deep px-5 py-3 text-[15px] font-semibold text-silk hover:bg-emerald-hover transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Send on Facebook Messenger
          </a>

          <button
            type="button"
            onClick={async () => {
              await copyTextFallback(submittedMessage);
              setCopied(true);
              setTimeout(() => setCopied(false), 2400);
            }}
            className="inline-flex items-center gap-2 rounded-md border border-line bg-silk px-4 py-3 text-[14px] font-medium text-ink hover:bg-stone transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-deep" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Details
              </>
            )}
          </button>

          <AddToCalendarButton
            mode="sunday"
            label="Add Sunday to Calendar"
            variant="outline"
          />

          <button
            type="button"
            onClick={() => {
              setSubmittedMessage(null);
              setCopied(false);
            }}
            className="inline-flex items-center gap-1.5 px-2 py-2 text-[14px] font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl bg-silk border border-line p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1">
        <h3 className="font-serif text-2xl font-medium text-ink">
          Let Us Know You’re Coming
        </h3>
        <p className="text-[14px] text-ink-muted">
          No obligation and no dress code—just a warm hello waiting at the door.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="sanctuary-panel-in flex items-start gap-2.5 rounded-lg bg-[#fdf3ee] border border-cedar/40 px-4 py-3 text-[14px] text-[#6d3b18]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-cedar" />
          <span>{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="visit-name"
            className="block text-[14px] font-medium text-ink"
          >
            Your name <span className="text-cedar">*</span>
          </label>
          <input
            id="visit-name"
            type="text"
            required
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (error) setError(null);
            }}
            placeholder="e.g., Maria Santos"
            className="w-full rounded-md border border-line bg-silk px-3.5 py-2.5 text-[15px] text-ink placeholder:text-[#6d8074] focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/20"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="visit-contact"
            className="block text-[14px] font-medium text-ink"
          >
            Messenger name or phone{" "}
            <span className="font-normal text-ink-muted">(optional)</span>
          </label>
          <input
            id="visit-contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="So we can reply if needed"
            className="w-full rounded-md border border-line bg-silk px-3.5 py-2.5 text-[15px] text-ink placeholder:text-[#6d8074] focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/20"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="visit-when"
            className="block text-[14px] font-medium text-ink"
          >
            Which Sunday?
          </label>
          <select
            id="visit-when"
            value={visitWhen}
            onChange={(e) => setVisitWhen(e.target.value)}
            className="w-full rounded-md border border-line bg-silk px-3.5 py-2.5 text-[15px] text-ink focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/20"
          >
            <option>This coming Sunday (9:30 AM)</option>
            <option>Next Sunday (9:30 AM)</option>
            <option>Just exploring for now</option>
          </select>
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="visit-party"
            className="block text-[14px] font-medium text-ink"
          >
            Who is joining you?
          </label>
          <select
            id="visit-party"
            value={party}
            onChange={(e) => setParty(e.target.value)}
            className="w-full rounded-md border border-line bg-silk px-3.5 py-2.5 text-[15px] text-ink focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/20"
          >
            <option>Coming solo</option>
            <option>With my family</option>
            <option>With friends</option>
            <option>With children (interested in Sunday School)</option>
          </select>
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="visit-notes"
          className="block text-[14px] font-medium text-ink"
        >
          Questions or kids’ ages{" "}
          <span className="font-normal text-ink-muted">(optional)</span>
        </label>
        <textarea
          id="visit-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us anything that would help make your first Sunday easy."
          className="w-full rounded-md border border-line bg-silk px-3.5 py-2.5 text-[15px] text-ink placeholder:text-[#6d8074] focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/20 resize-y"
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-emerald-deep px-6 py-3 text-[15px] font-semibold text-silk hover:bg-emerald-hover active:scale-[0.985] transition-all duration-150"
      >
        Prepare My Visit Message
      </button>
    </form>
  );
}

export function PrayerRequestForm() {
  const [name, setName] = useState("");
  const [request, setRequest] = useState("");
  const [followUp, setFollowUp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!request.trim()) {
      setError("Please share how we can pray for you before continuing.");
      return;
    }
    setError(null);

    const lines = [
      `Prayer Request for ${CHURCH.name}`,
      `From: ${name.trim() || "Anonymous"}`,
      `Follow-up requested: ${followUp ? "Yes, I would appreciate a message from the pastoral team" : "No, please simply pray"}`,
      "",
      request.trim(),
    ];
    setSubmittedMessage(lines.join("\n"));
  }

  if (submittedMessage) {
    const messengerHref = buildMessengerLink(submittedMessage);
    return (
      <div className="sanctuary-panel-in rounded-xl bg-silk border border-emerald/40 p-7 sm:p-8 space-y-5">
        <div className="space-y-2">
          <h3 className="font-serif text-2xl font-medium text-ink">
            We are honored to pray with you.
          </h3>
          <p className="text-[15px] leading-relaxed text-ink-muted">
            Your message is ready to send directly and privately to{" "}
            <span className="font-medium text-ink">{CHURCH.pastor}</span> and
            our prayer team via Facebook Messenger.
          </p>
        </div>

        <pre className="whitespace-pre-wrap font-sans text-[14px] leading-relaxed bg-stone border border-line rounded-lg p-4 text-ink">
          {submittedMessage}
        </pre>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={messengerHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-emerald-deep px-5 py-3 text-[15px] font-semibold text-silk hover:bg-emerald-hover transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            Send Privately via Messenger
          </a>
          <button
            type="button"
            onClick={async () => {
              await copyTextFallback(submittedMessage);
              setCopied(true);
              setTimeout(() => setCopied(false), 2400);
            }}
            className="inline-flex items-center gap-2 rounded-md border border-line bg-silk px-4 py-3 text-[14px] font-medium text-ink hover:bg-stone transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-emerald-deep" />
                Copied
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy Request
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setSubmittedMessage(null);
              setCopied(false);
            }}
            className="inline-flex items-center gap-1.5 px-2 py-2 text-[14px] font-medium text-ink-muted hover:text-ink transition-colors"
          >
            <RotateCcw className="h-4 w-4" />
            Edit
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl bg-silk border border-line p-6 sm:p-8 space-y-5"
    >
      <div className="space-y-1">
        <h3 className="font-serif text-2xl font-medium text-ink">
          Share a Prayer Request
        </h3>
        <p className="text-[14px] text-ink-muted">
          Whatever you are carrying today, you do not have to walk through it
          alone. You may keep your request anonymous.
        </p>
      </div>

      {error && (
        <div
          role="alert"
          className="sanctuary-panel-in flex items-start gap-2.5 rounded-lg bg-[#fdf3ee] border border-cedar/40 px-4 py-3 text-[14px] text-[#6d3b18]"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-cedar" />
          <span>{error}</span>
        </div>
      )}

      <div className="space-y-1.5">
        <label
          htmlFor="prayer-name"
          className="block text-[14px] font-medium text-ink"
        >
          Your name{" "}
          <span className="font-normal text-ink-muted">
            (optional — leave blank for anonymous)
          </span>
        </label>
        <input
          id="prayer-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name or leave blank"
          className="w-full rounded-md border border-line bg-silk px-3.5 py-2.5 text-[15px] text-ink placeholder:text-[#6d8074] focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/20"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="prayer-request"
          className="block text-[14px] font-medium text-ink"
        >
          How can we pray for you? <span className="text-cedar">*</span>
        </label>
        <textarea
          id="prayer-request"
          rows={4}
          required
          value={request}
          onChange={(e) => {
            setRequest(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Share a praise report, healing need, family concern, or quiet burden."
          className="w-full rounded-md border border-line bg-silk px-3.5 py-2.5 text-[15px] text-ink placeholder:text-[#6d8074] focus:border-emerald-deep focus:outline-none focus:ring-2 focus:ring-emerald-deep/20 resize-y"
        />
      </div>

      <label className="flex items-start gap-2.5 text-[14px] text-ink cursor-pointer select-none">
        <input
          type="checkbox"
          checked={followUp}
          onChange={(e) => setFollowUp(e.target.checked)}
          className="mt-1 h-4 w-4 rounded border-line accent-emerald-deep"
        />
        <span>
          I would appreciate a gentle follow-up from {CHURCH.pastor} and our
          care team.
        </span>
      </label>

      <button
        type="submit"
        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-forest px-6 py-3 text-[15px] font-semibold text-silk hover:bg-forest-soft active:scale-[0.985] transition-all duration-150"
      >
        Prepare Prayer Request
      </button>
    </form>
  );
}
