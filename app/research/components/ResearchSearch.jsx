"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

const MAX_RESULTS = 40;

const SUGGESTIONS = [
  "Kaptai",
  "Jhum fallow",
  "Peace Accord",
  "Chakma",
  "Marma",
  "Literacy",
  "Saka Haphong",
];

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
  const re = new RegExp(
    `(${terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "gi"
  );
  return text.split(re).map((part, i) =>
    i % 2 === 1 ? (
      <mark
        key={i}
        className="rounded-xs bg-amber-200/80 px-1 font-medium text-stone-900"
      >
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
    () =>
      normalise(query)
        .split(/\s+/)
        .filter((t) => t.length > 1),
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
        <svg
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-stone-500"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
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
          placeholder="Search 17 chapters: Kaptai, Marma, jhum fallow, Peace Accord, literacy…"
          className="w-full rounded-xl border border-stone-300 bg-stone-50 py-3.5 pl-11 pr-14 text-base text-stone-900 outline-none transition placeholder:text-stone-500 focus:border-emerald-700 focus:bg-white focus:ring-4 focus:ring-emerald-700/10"
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-stone-200 px-2 py-1 font-mono-folio text-xs font-semibold text-stone-700 hover:bg-stone-300 hover:text-stone-900"
          >
            CLEAR
          </button>
        )}
      </div>

      {/* Quick topic chips when query is empty */}
      {!query && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono-folio text-[10px] font-semibold uppercase tracking-wider text-stone-500">
            Try:
          </span>
          {SUGGESTIONS.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => {
                load();
                setQuery(term);
              }}
              className="rounded-lg border border-stone-200 bg-stone-100 px-2.5 py-1 font-mono-folio text-xs text-stone-700 transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-900"
            >
              {term}
            </button>
          ))}
        </div>
      )}

      {error && (
        <p className="mt-3 text-sm font-medium text-rose-700">
          The search index could not be loaded.
        </p>
      )}

      {terms.length > 0 && index && (
        <div className="mt-5">
          <p
            className="font-mono-folio mb-3 text-xs font-semibold uppercase tracking-wider text-stone-600"
            aria-live="polite"
          >
            {results.length === 0
              ? "No matching sections found."
              : `${results.length}${
                  results.length === MAX_RESULTS ? "+" : ""
                } matching section${results.length === 1 ? "" : "s"}`}
          </p>
          <ul className="space-y-2.5">
            {results.map(({ entry }) => (
              <li key={`${entry.slug}#${entry.id}`}>
                <Link
                  href={`/research/${entry.slug}${
                    entry.id ? `#${entry.id}` : ""
                  }`}
                  className="block rounded-xl border border-stone-200 bg-stone-50 p-4 transition hover:border-emerald-600 hover:bg-white hover:shadow-xs"
                >
                  <p className="font-mono-folio text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                    {entry.doc}
                  </p>
                  <p className="font-display mt-1 text-lg font-semibold text-stone-900">
                    <Highlight text={entry.heading} terms={terms} />
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-700">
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
