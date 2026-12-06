"use client";

import { useState } from "react";
import { AlertCircle, Download } from "lucide-react";

type Props = {
  downloadHref: string;
  source: string;
  heading?: string;
  description?: string;
};

export default function LeadDownloadForm({
  downloadHref,
  source,
  heading = "Download the infographic",
  description = "Enter your name, organisation, and email — the file downloads straight away.",
}: Props) {
  const [form, setForm] = useState({ name: "", company: "", email: "" });
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);

  function triggerDownload() {
    const a = document.createElement("a");
    a.href = downloadHref;
    a.download = downloadHref.split("/").pop() ?? "download";
    a.rel = "noreferrer";
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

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
          consent: true,
          source,
          message: `${source} infographic download`,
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
      triggerDownload();
    } catch {
      setError("Could not send your details. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="space-card p-6 section-stack-sm">
        <p className="font-display font-semibold text-body-md text-white">Your download should start now.</p>
        <p className="text-body-sm">If it did not, use the button below.</p>
        <button type="button" onClick={triggerDownload} className="btn-primary text-sm w-fit">
          <Download size={14} /> Download infographic
        </button>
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
          I agree that Elastic Tree may use these details to send the download, as described in the{" "}
          <a href="/privacy" className="text-[var(--amber)] hover:underline">
            Privacy Policy
          </a>
          .
        </span>
      </label>
      <button
        type="submit"
        className="btn-primary text-sm w-fit"
        disabled={submitting || !consent}
      >
        <Download size={14} /> {submitting ? "Preparing…" : "Download infographic"}
      </button>
    </form>
  );
}
