"use client";

import { useState } from "react";
import { AlertCircle, Mail } from "lucide-react";
import HumanCheck, { emptyHumanCheck } from "@/components/forms/HumanCheck";

type Props = {
  source: string;
  heading?: string;
  description?: string;
};

export default function LeadDownloadForm({
  source,
  heading = "Email me the infographic",
  description = "Enter your name, organisation, and email — we will send the PDF to you.",
}: Props) {
  const [form, setForm] = useState({ name: "", company: "", email: "" });
  const [consent, setConsent] = useState(false);
  const [human, setHuman] = useState(emptyHumanCheck);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          consent,
          source,
          message: `${source} infographic download`,
          website: human.website,
          challengeToken: human.token,
          challengeAnswer: human.answer,
          turnstileToken: human.turnstile,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(
          typeof data.error === "string"
            ? data.error
            : "Something went wrong. Please try again.",
        );
        return;
      }
      setDone(true);
    } catch {
      setError("Could not send the infographic. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="space-card p-6 section-stack-sm">
        <p className="font-display font-semibold text-body-md text-white">
          The infographic is on its way.
        </p>
        <p className="text-body-sm">
          We have emailed the PDF to <span className="text-white">{form.email}</span>.
          Please check your inbox — and spam, if you do not see it within a few minutes.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-card p-6 section-stack-sm">
      <div>
        <p className="font-display font-semibold text-body-md text-white">{heading}</p>
        <p className="text-body-sm mt-1">{description}</p>
      </div>
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-body-sm text-red-200">
          <AlertCircle size={18} className="shrink-0 mt-0.5" aria-hidden />
          <p>{error}</p>
        </div>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lead-name" className="label-field">
            Name
          </label>
          <input
            id="lead-name"
            name="name"
            value={form.name}
            onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
            className="input-field"
            required
            disabled={submitting}
          />
        </div>
        <div>
          <label htmlFor="lead-org" className="label-field">
            Organisation
          </label>
          <input
            id="lead-org"
            name="company"
            value={form.company}
            onChange={(e) => setForm((p) => ({ ...p, company: e.target.value }))}
            className="input-field"
            required
            disabled={submitting}
          />
        </div>
      </div>
      <div>
        <label htmlFor="lead-email" className="label-field">
          Email
        </label>
        <input
          id="lead-email"
          name="email"
          type="email"
          value={form.email}
          onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
          className="input-field"
          required
          disabled={submitting}
        />
      </div>
      <HumanCheck value={human} onChange={setHuman} disabled={submitting} />
      <label className="flex items-start gap-3 text-body-sm text-slate-300 cursor-pointer">
        <input
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 rounded border-white/20 bg-white/5"
          required
          disabled={submitting}
        />
        <span>
          I agree that Elastic Tree may email me the infographic, as described in the{" "}
          <a href="/privacy" className="text-[var(--amber)] hover:underline">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      <button
        type="submit"
        className="btn-primary text-sm w-fit"
        disabled={
          submitting ||
          !consent ||
          !human.token ||
          (human.mode === "math" && !human.answer.trim()) ||
          (human.mode === "turnstile" && !human.turnstile)
        }
      >
        <Mail size={14} /> {submitting ? "Sending…" : "Email me the infographic"}
      </button>
    </form>
  );
}
