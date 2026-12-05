"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

const MAX_RESULTS = 40;

function normalise(s) {
  return s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "");
}

function snippet(text, terms) {
  const lower = normalise(text);
  let pos = -1;
  for (const t of terms) {
    pos = lower.indexOf(t);
    if (pos !== -1) break;
  }
  const start = Math.max(0, pos - 90);
  const out = text.slice(start, start + 260);
  return (start > 0 ? "…" : "") + out + (start + 260 < text.length ? "…" : "");
}

function Highlight({ text, terms }) {
  if (!terms.length) return text;
  const re = new RegExp(`(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text.split(re).map((part, i) =>
    i % 2 === 1 ? (
      <mark key={i} className="rounded bg-amber-200/70 px-0.5 text-slate-900">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function ResearchSearch() {
  const [index, setIndex] = useState(null);
  const [error, setError] = useState(false);
  const [query, setQuery] = useState("");
  const loading = useRef(false);

  const load = () => {
    if (index || loading.current) return;
    loading.current = true;
    fetch("/research/search-index.json")
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then(setIndex)
      .catch(() => setError(true));
  };

  // Support deep links such as /research?q=kaptai
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) {
      setQuery(q);
      load();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const terms = useMemo(
    () => normalise(query).split(/\s+/).filter((t) => t.length > 1),
    [query]
  );

  const results = useMemo(() => {
    if (!index || !terms.length) return [];
    const scored = [];
    for (const entry of index) {
      const heading = normalise(entry.heading);
      const body = normalise(entry.text);
      let score = 0;
      let all = true;
      for (const t of terms) {
        const inHeading = heading.includes(t);
        const hits = body.split(t).length - 1;
        if (!inHeading && !hits) {
          all = false;
          break;
        }
        score += (inHeading ? 10 : 0) + Math.min(hits, 8);
      }
      if (all) scored.push({ entry, score });
    }
    return scored.sort((a, b) => b.score - a.score).slice(0, MAX_RESULTS);
  }, [index, terms]);

  return (
    <div>
      <label htmlFor="kb-search" className="sr-only">
        Search the knowledge base
      </label>
      <div className="relative">
        <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="11" cy="11" r="8" />
          <path d="m21 21-4.3-4.3" />
        </svg>
        <input
          id="kb-search"
          type="search"
          value={query}
          onFocus={load}
          onChange={(e) => {
            load();
            setQuery(e.target.value);
          }}
          placeholder="Search: Kaptai, Marma, jhum fallow, Peace Accord, literacy…"
          className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-base text-slate-900 shadow-sm outline-none transition focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100"
          autoComplete="off"
        />
      </div>

      {error && <p className="mt-3 text-sm text-rose-700">The search index could not be loaded.</p>}

      {terms.length > 0 && index && (
        <div className="mt-4">
          <p className="mb-3 text-sm text-slate-500" aria-live="polite">
            {results.length === 0
              ? "No matching sections."
              : `${results.length}${results.length === MAX_RESULTS ? "+" : ""} matching section${results.length === 1 ? "" : "s"}`}
          </p>
          <ul className="space-y-3">
            {results.map(({ entry }) => (
              <li key={`${entry.slug}#${entry.id}`}>
                <Link
                  href={`/research/${entry.slug}${entry.id ? `#${entry.id}` : ""}`}
                  className="block rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-emerald-300 hover:shadow-md"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">{entry.doc}</p>
                  <p className="mt-1 font-semibold text-slate-900">
                    <Highlight text={entry.heading} terms={terms} />
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">
                    <Highlight text={snippet(entry.text, terms)} terms={terms} />
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
