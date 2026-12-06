"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { searchSite, type SearchHit } from "@/lib/search-index";

export default function SiteSearch({ compact = false }: { compact?: boolean }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => searchSite(query), [query]);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setActive(0);
  }, []);

  const go = useCallback(
    (hit: SearchHit) => {
      close();
      router.push(hit.href);
    },
    [close, router],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const meta = e.metaKey || e.ctrlKey;
      if (meta && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen(true);
      }
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  useEffect(() => {
    if (open) {
      setActive(0);
      requestAnimationFrame(() => inputRef.current?.focus());
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Search the site"
        className={
          compact
            ? "flex w-full items-center gap-2 rounded-lg border border-white/[0.08] px-3 py-2.5 text-body-sm text-slate-400 hover:text-white hover:border-white/20"
            : "flex items-center gap-2 rounded-lg border border-white/[0.08] px-2.5 py-2 text-slate-400 hover:text-[var(--amber)] hover:border-[var(--amber)]/30 transition-colors"
        }
      >
        <Search size={16} aria-hidden />
        {compact ? (
          <span>Search</span>
        ) : (
          <kbd className="hidden xl:inline font-mono text-[10px] tracking-wide text-slate-500">
            ⌘K
          </kbd>
        )}
      </button>

      {open && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]">
          <button
            type="button"
            className="absolute inset-0 bg-[#0a1f4a]/80 backdrop-blur-sm"
            aria-label="Close search"
            onClick={close}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#0c2d5c] shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4">
              <Search size={18} className="text-slate-400 shrink-0" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActive(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setActive((i) => Math.min(i + 1, Math.max(results.length - 1, 0)));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setActive((i) => Math.max(i - 1, 0));
                  } else if (e.key === "Enter" && results[active]) {
                    e.preventDefault();
                    go(results[active]);
                  }
                }}
                placeholder="Search pages, capabilities, case studies, team…"
                className="flex-1 bg-transparent py-4 text-body-md text-white outline-none placeholder:text-slate-500"
              />
              <button
                type="button"
                onClick={close}
                className="p-1 text-slate-400 hover:text-white"
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>
            <ul className="max-h-[50vh] overflow-y-auto py-2">
              {results.length === 0 ? (
                <li className="px-4 py-8 text-center text-body-sm text-slate-400">
                  No matches for “{query}”.
                </li>
              ) : (
                results.map((hit, i) => (
                  <li key={`${hit.group}-${hit.href}-${hit.title}`}>
                    <button
                      type="button"
                      onMouseEnter={() => setActive(i)}
                      onClick={() => go(hit)}
                      className={`flex w-full flex-col gap-0.5 px-4 py-3 text-left ${
                        i === active ? "bg-white/[0.06]" : ""
                      }`}
                    >
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500">
                        {hit.group}
                      </span>
                      <span className="text-body-sm font-medium text-white">{hit.title}</span>
                      <span className="line-clamp-1 text-body-sm text-slate-400">{hit.subtitle}</span>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      )}
    </>
  );
}
