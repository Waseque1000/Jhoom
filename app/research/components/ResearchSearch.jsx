"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

const MAX_RESULTS = 40;

const SUGGESTIONS = [
  { query: "কাপ্তাই", label: "কাপ্তাই বাঁধ (Kaptai)" },
  { query: "জুম", label: "জুম পতিত চক্র (Jhum fallow)" },
  { query: "শান্তিচুক্তি", label: "শান্তিচুক্তি (Peace Accord)" },
  { query: "চাকমা", label: "চাকমা (Chakma)" },
  { query: "মারমা", label: "মারমা (Marma)" },
  { query: "সাজেক", label: "সাজেক (Sajek)" },
  { query: "সাকা হাফং", label: "সাকা হাফং (Saka Haphong)" },
];

// Maps common Bangla CHT terms to their English equivalents in research/*.md
const BANGLA_ALIASES = {
  "কাপ্তাই": ["kaptai", "hydroelectric"],
  "বাঁধ": ["dam", "kaptai"],
  "জুম": ["jhum", "swidden", "fallow"],
  "পতিত": ["fallow"],
  "শান্তিচুক্তি": ["peace accord", "accord", "pcjss"],
  "শান্তি": ["peace accord", "shanti"],
  "চাকমা": ["chakma"],
  "মারমা": ["marma"],
  "ত্রিপুরা": ["tripura", "kokborok"],
  "ম্রো": ["mro", "mru"],
  "তঞ্চঙ্গ্যা": ["tanchangya"],
  "বম": ["bawm"],
  "পাংখোয়া": ["pangkhua"],
  "খুমি": ["khumi"],
  "খিয়াং": ["khyang"],
  "চাক": ["chak"],
  "লুসাই": ["lushai"],
  "রাঙামাটি": ["rangamati"],
  "রাঙ্গামাটি": ["rangamati"],
  "বান্দরবান": ["bandarban"],
  "খাগড়াছড়ি": ["khagrachhari"],
  "সাজেক": ["sajek"],
  "বগালেক": ["boga lake", "bagakain"],
  "নাফাখুম": ["nafakhum"],
  "আলুটিলা": ["alutila"],
  "স্বর্ণমন্দির": ["golden temple", "buddha dhatu"],
  "সাকা": ["saka haphong"],
  "হাফং": ["saka haphong"],
  "কেওক্রাডং": ["keokradong"],
  "ভূমি": ["land", "commission", "tenure"],
  "সাক্ষরতা": ["literacy"],
  "শিক্ষা": ["education", "literacy"],
  "পর্যটন": ["tourism"],
  "বিবিএস": ["bbs", "census"],
  "জনশুমারি": ["census"],
  "ধর্ম": ["religion", "buddhist", "christian"],
  "বনভান্তে": ["bana bhante", "rajban"],
  "রাজবন": ["rajban"],
  "বোমাং": ["bohmong"],
  "মং": ["mong"],
};

function expandTermGroup(term) {
  const aliases = BANGLA_ALIASES[term] || [];
  return Array.from(new Set([term, ...aliases]));
}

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

  const termGroups = useMemo(() => {
    const rawTerms = normalise(query)
      .split(/\s+/)
      .filter((t) => t.length > 1);
    return rawTerms.map(expandTermGroup);
  }, [query]);

  const flatHighlightTerms = useMemo(
    () => Array.from(new Set(termGroups.flat())),
    [termGroups]
  );

  const results = useMemo(() => {
    if (!index || !termGroups.length) return [];
    const scored = [];
    for (const entry of index) {
      const docTitle = normalise(entry.doc || "");
      const heading = normalise(entry.heading || "");
      const body = normalise(entry.text || "");
      let score = 0;
      let all = true;
      for (const group of termGroups) {
        let groupMatched = false;
        let groupScore = 0;
        for (const variant of group) {
          const inDoc = docTitle.includes(variant);
          const inHeading = heading.includes(variant);
          const hits = body.split(variant).length - 1;
          if (inDoc || inHeading || hits > 0) {
            groupMatched = true;
            groupScore = Math.max(
              groupScore,
              (inDoc ? 6 : 0) + (inHeading ? 10 : 0) + Math.min(hits, 8)
            );
          }
        }
        if (!groupMatched) {
          all = false;
          break;
        }
        score += groupScore;
      }
      if (all) scored.push({ entry, score });
    }
    return scored.sort((a, b) => b.score - a.score).slice(0, MAX_RESULTS);
  }, [index, termGroups]);

  return (
    <div>
      <label htmlFor="kb-search" className="sr-only">
        গবেষণা জ্ঞানভাণ্ডার অনুসন্ধান করুন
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
          placeholder="বাংলা বা ইংরেজিতে খুঁজুন: কাপ্তাই, চাকমা, জুম, শান্তিচুক্তি, Sajek, Marma…"
          className="w-full rounded-xl border border-stone-300 bg-stone-50 py-3.5 pl-11 pr-16 text-base text-stone-900 outline-none transition placeholder:text-stone-500 focus:border-emerald-700 focus:bg-white focus:ring-4 focus:ring-emerald-700/10"
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="অনুসন্ধান মুছুন"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md bg-stone-200 px-2.5 py-1 text-xs font-semibold text-stone-700 hover:bg-stone-300 hover:text-stone-900"
          >
            মুছুন
          </button>
        )}
      </div>

      {/* Quick topic chips when query is empty */}
      {!query && (
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold text-stone-500">
            জনপ্রিয় বিষয়:
          </span>
          {SUGGESTIONS.map((item) => (
            <button
              key={item.query}
              type="button"
              onClick={() => {
                load();
                setQuery(item.query);
              }}
              className="rounded-lg border border-stone-200 bg-stone-100 px-2.5 py-1 text-xs font-medium text-stone-700 transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-900"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {error && (
        <p className="mt-3 text-sm font-medium text-rose-700">
          অনুসন্ধান সূচক লোড করা যায়নি।
        </p>
      )}

      {termGroups.length > 0 && index && (
        <div className="mt-5">
          <p
            className="mb-3 text-xs font-semibold text-stone-600"
            aria-live="polite"
          >
            {results.length === 0
              ? "কোনো প্রাসঙ্গিক অনুচ্ছেদ পাওয়া যায়নি।"
              : `${results.length}${
                  results.length === MAX_RESULTS ? "+" : ""
                }টি প্রাসঙ্গিক অনুচ্ছেদ পাওয়া গেছে`}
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
                  <p className="text-xs font-semibold text-emerald-800">
                    {entry.doc}
                  </p>
                  <p className="font-display mt-1 text-lg font-semibold text-stone-900">
                    <Highlight text={entry.heading} terms={flatHighlightTerms} />
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-stone-700">
                    <Highlight text={snippet(entry.text, flatHighlightTerms)} terms={flatHighlightTerms} />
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
