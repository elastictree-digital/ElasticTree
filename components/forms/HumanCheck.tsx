"use client";

import { useEffect, useRef, useState } from "react";

export type HumanCheckValue = {
  token: string;
  answer: string;
  website: string;
  turnstile: string;
  mode: "turnstile" | "math" | "";
};

export const emptyHumanCheck: HumanCheckValue = {
  token: "",
  answer: "",
  website: "",
  turnstile: "",
  mode: "",
};

type Props = {
  value: HumanCheckValue;
  onChange: (value: HumanCheckValue) => void;
  disabled?: boolean;
};

declare global {
  interface Window {
    turnstile?: {
      render: (
        el: HTMLElement,
        opts: {
          sitekey: string;
          theme?: string;
          callback?: (token: string) => void;
          "expired-callback"?: () => void;
        },
      ) => string;
      remove: (id: string) => void;
    };
  }
}

export default function HumanCheck({ value, onChange, disabled }: Props) {
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";
  const [prompt, setPrompt] = useState("");
  const [error, setError] = useState<string | null>(null);
  const widgetHostRef = useRef<HTMLDivElement>(null);
  const onChangeRef = useRef(onChange);
  const valueRef = useRef(value);
  onChangeRef.current = onChange;
  valueRef.current = value;

  useEffect(() => {
    let cancelled = false;
    fetch("/api/contact/challenge")
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data: { token?: string; mode?: string; prompt?: string }) => {
        if (cancelled) return;
        onChangeRef.current({
          token: data.token ?? "",
          answer: "",
          website: "",
          turnstile: "",
          mode: data.mode === "turnstile" ? "turnstile" : "math",
        });
        setPrompt(data.prompt ?? "");
        setError(null);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load the human check. Refresh the page.");
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (value.mode !== "turnstile" || !siteKey) return;
    const host = widgetHostRef.current;
    if (!host) return;

    let widgetId: string | null = null;
    const render = () => {
      if (!window.turnstile || widgetId) return;
      widgetId = window.turnstile.render(host, {
        sitekey: siteKey,
        theme: "dark",
        callback: (token) =>
          onChangeRef.current({ ...valueRef.current, turnstile: token }),
        "expired-callback": () =>
          onChangeRef.current({ ...valueRef.current, turnstile: "" }),
      });
    };

    if (window.turnstile) {
      render();
    } else {
      const existing = document.querySelector<HTMLScriptElement>('script[data-et-turnstile="1"]');
      const script =
        existing ??
        Object.assign(document.createElement("script"), {
          src: "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit",
          async: true,
        });
      script.dataset.etTurnstile = "1";
      script.addEventListener("load", render);
      if (!existing) document.body.appendChild(script);
    }

    return () => {
      if (widgetId && window.turnstile) window.turnstile.remove(widgetId);
    };
  }, [siteKey, value.mode]);

  return (
    <div className="relative section-stack-sm">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-0 w-0 overflow-hidden opacity-0"
        style={{ left: "-10000px" }}
      >
        <input
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={value.website}
          onChange={(e) => onChange({ ...value, website: e.target.value })}
          disabled={disabled}
        />
      </div>
      {error && <p className="text-body-sm text-red-200">{error}</p>}
      {value.mode === "math" && (
        <div>
          <label htmlFor="human-check" className="label-field">
            Human check
          </label>
          <p className="text-body-sm mb-2">{prompt || "Solve the short sum below."}</p>
          <input
            id="human-check"
            name="challengeAnswer"
            inputMode="numeric"
            autoComplete="off"
            value={value.answer}
            onChange={(e) => onChange({ ...value, answer: e.target.value })}
            className="input-field max-w-[8rem]"
            required
            disabled={disabled}
          />
        </div>
      )}
      {value.mode === "turnstile" && <div ref={widgetHostRef} />}
    </div>
  );
}
