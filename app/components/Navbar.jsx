"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const DISTRICTS = [
  {
    href: "/rangamati",
    bn: "রাঙ্গামাটি",
    en: "Rangamati",
    metaBn: "চাকমা সার্কেল · ৬,১১৬ কিমি²",
    metaEn: "Chakma Circle · 6,116 km²",
  },
  {
    href: "/khagrachhari",
    bn: "খাগড়াছড়ি",
    en: "Khagrachhari",
    metaBn: "মং সার্কেল · ২,৭৪৯ কিমি²",
    metaEn: "Mong Circle · 2,749 km²",
  },
  {
    href: "/bandarban",
    bn: "বান্দরবান",
    en: "Bandarban",
    metaBn: "বোমাং সার্কেল · ৪,৪৭৯ কিমি²",
    metaEn: "Bohmong Circle · 4,479 km²",
  },
];

export default function Navbar({
  activePage = "",
  language: controlledLang,
  onLanguageChange,
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [internalLang, setInternalLang] = useState("bn");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  const language = controlledLang ?? internalLang;
  const isEnglish = language === "en";

  useEffect(() => {
    if (controlledLang !== undefined) return;
    try {
      const saved = window.localStorage.getItem("jhoom-lang");
      if (saved === "en" || saved === "bn") setInternalLang(saved);
    } catch {}
  }, [controlledLang]);

  const toggleLanguage = (nextLang) => {
    try {
      window.localStorage.setItem("jhoom-lang", nextLang);
    } catch {}
    if (onLanguageChange) {
      onLanguageChange(nextLang);
    } else {
      setInternalLang(nextLang);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isDistrictActive = DISTRICTS.some((d) => d.href === activePage);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? "border-stone-200 bg-white/95 shadow-sm backdrop-blur-xl"
          : "border-stone-200/80 bg-white/90 backdrop-blur-md"
      }`}
    >
      {/* Clean top botanical accent bar */}
      <div className="h-1 w-full bg-gradient-to-r from-emerald-800 via-emerald-600 to-teal-600" />

      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        {/* ── Masthead Brand ── */}
        <Link
          href="/"
          className="group flex items-center gap-3.5 text-stone-900"
          aria-label={isEnglish ? "Go to Monograph Home" : "মূল মনোগ্রাফে যান"}
        >
          <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-900 text-white shadow-sm transition-transform duration-200 group-hover:scale-105">
            <span className="font-display text-lg font-bold leading-none">
              জ
            </span>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display text-base font-semibold tracking-tight text-stone-900 sm:text-lg">
                {isEnglish ? "Jhoom · CHT Atlas" : "জুম ও পার্বত্য চট্টগ্রাম"}
              </span>
              <span className="hidden rounded border border-emerald-200 bg-emerald-50 px-1.5 py-0.5 font-mono-folio text-[10px] font-semibold uppercase tracking-wider text-emerald-800 xl:inline-block">
                2024 Monograph
              </span>
            </div>
            <p className="hidden text-xs text-stone-600 sm:block">
              {isEnglish
                ? "Sociology & Political Ecology · Dhaka College"
                : "সমাজবিজ্ঞান ও রাজনৈতিক বাস্তুবিদ্যা · ঢাকা কলেজ"}
            </p>
          </div>
        </Link>

        {/* ── Desktop Primary Navigation ── */}
        <nav
          className="hidden items-center gap-1 lg:flex"
          aria-label={isEnglish ? "Primary navigation" : "প্রধান ন্যাভিগেশন"}
        >
          <Link
            href="/"
            className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              activePage === "/"
                ? "bg-emerald-900 text-white"
                : "text-stone-700 hover:bg-stone-100 hover:text-stone-900"
            }`}
          >
            {isEnglish ? "Thesis Monograph" : "মূল থিসিস"}
          </Link>

          {activePage === "/" && (
            <>
              <a
                href="#census-charts"
                className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-900"
              >
                {isEnglish ? "Charts & Data" : "চার্ট ও পরিসংখ্যান"}
              </a>
              <a
                href="#communities"
                className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-100 hover:text-stone-900"
              >
                {isEnglish ? "11 Communities" : "১১ সম্প্রদায়"}
              </a>
            </>
          )}

          {/* Districts Dropdown */}
          <div className="group relative">
            <button
              type="button"
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                isDistrictActive
                  ? "bg-emerald-900 text-white"
                  : "text-stone-700 hover:bg-stone-100 hover:text-stone-900"
              }`}
            >
              <span>{isEnglish ? "Hill Districts" : "তিন পার্বত্য জেলা"}</span>
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="opacity-75 transition-transform duration-200 group-hover:rotate-180"
              >
                <polyline points="6 9 12 15 18 9" />
              </svg>
            </button>

            <div className="invisible absolute left-0 top-full z-50 w-72 pt-2 opacity-0 transition-all duration-200 group-hover:visible group-hover:opacity-100">
              <div className="rounded-2xl border border-stone-200 bg-white p-2 shadow-xl">
                <p className="px-3 py-1.5 font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                  {isEnglish ? "District Gazetteers" : "জেলা প্রোফাইল ও পরিসংখ্যান"}
                </p>
                {DISTRICTS.map((d) => {
                  const active = activePage === d.href;
                  return (
                    <Link
                      key={d.href}
                      href={d.href}
                      className={`flex items-center justify-between rounded-xl px-3 py-2.5 transition-colors ${
                        active
                          ? "bg-emerald-50 text-emerald-950"
                          : "text-stone-900 hover:bg-stone-50"
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold">
                          {isEnglish ? d.en : d.bn}
                        </p>
                        <p className="text-xs text-stone-600">
                          {isEnglish ? d.metaEn : d.metaBn}
                        </p>
                      </div>
                      <span className="font-mono-folio text-xs font-bold text-emerald-700">
                        →
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          <Link
            href="/research"
            className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
              activePage === "/research"
                ? "bg-emerald-900 text-white"
                : "text-stone-700 hover:bg-stone-100 hover:text-stone-900"
            }`}
          >
            <span>{isEnglish ? "Knowledge Base" : "গবেষণা জ্ঞানভাণ্ডার"}</span>
            <span
              className={`rounded px-1.5 py-0.5 font-mono-folio text-[10px] font-semibold ${
                activePage === "/research"
                  ? "bg-emerald-700 text-white"
                  : "bg-emerald-100 text-emerald-900"
              }`}
            >
              17
            </span>
          </Link>
        </nav>

        {/* ── Right Controls ── */}
        <div className="flex items-center gap-2.5">
          {/* Segmented Language Switch */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-100 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => toggleLanguage("bn")}
              className={`rounded-md px-2.5 py-1 transition-all ${
                !isEnglish
                  ? "bg-white text-emerald-950 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              বাং
            </button>
            <button
              type="button"
              onClick={() => toggleLanguage("en")}
              className={`rounded-md px-2.5 py-1 font-mono-folio text-[11px] transition-all ${
                isEnglish
                  ? "bg-white text-emerald-950 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              EN
            </button>
          </div>

          {activePage === "/research" ? (
            <Link
              href="/"
              className="hidden items-center gap-1.5 rounded-lg bg-emerald-800 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700 md:inline-flex"
            >
              <span>{isEnglish ? "Read Thesis" : "মূল থিসিস পড়ুন"}</span>
              <span aria-hidden="true">↗</span>
            </Link>
          ) : (
            <Link
              href="/research"
              className="hidden items-center gap-1.5 rounded-lg bg-emerald-900 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-800 md:inline-flex"
            >
              <span>{isEnglish ? "Explore Archive" : "আর্কাইভ অনুসন্ধান"}</span>
              <span aria-hidden="true">→</span>
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-800 transition hover:bg-stone-100 lg:hidden"
            onClick={() => setMobileNavOpen((open) => !open)}
            aria-expanded={mobileNavOpen}
            aria-label={isEnglish ? "Toggle menu" : "মেনু টগল করুন"}
          >
            <div className="flex w-4 flex-col items-center justify-center gap-1">
              <span
                className={`block h-0.5 w-full bg-current transition-all duration-200 ${
                  mobileNavOpen ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-current transition-all duration-200 ${
                  mobileNavOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-0.5 w-full bg-current transition-all duration-200 ${
                  mobileNavOpen ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Reading progress hairline */}
      <div className="h-0.5 w-full bg-transparent">
        <div
          className="h-full bg-emerald-600 transition-all duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* ── Mobile Navigation Drawer ── */}
      {mobileNavOpen && (
        <div className="border-t border-stone-200 bg-white px-4 py-5 shadow-xl lg:hidden">
          <nav className="mx-auto max-w-7xl space-y-5">
            <div>
              <p className="px-2 font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                {isEnglish ? "Monograph & Archive" : "থিসিস ও আর্কাইভ"}
              </p>
              <div className="mt-2 grid gap-1">
                <Link
                  href="/"
                  onClick={() => setMobileNavOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    activePage === "/"
                      ? "bg-emerald-900 text-white"
                      : "text-stone-900 hover:bg-stone-100"
                  }`}
                >
                  <span>{isEnglish ? "Main Thesis Monograph" : "মূল গবেষণা থিসিস"}</span>
                  <span className="font-mono-folio text-xs opacity-75">CH 1–5</span>
                </Link>
                <Link
                  href="/research"
                  onClick={() => setMobileNavOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold ${
                    activePage === "/research"
                      ? "bg-emerald-900 text-white"
                      : "text-stone-900 hover:bg-stone-100"
                  }`}
                >
                  <span>
                    {isEnglish
                      ? "CHT Research Knowledge Base"
                      : "পার্বত্য চট্টগ্রাম জ্ঞানভাণ্ডার"}
                  </span>
                  <span
                    className={`rounded px-2 py-0.5 font-mono-folio text-[10px] ${
                      activePage === "/research"
                        ? "bg-emerald-700 text-white"
                        : "bg-emerald-100 text-emerald-900"
                    }`}
                  >
                    17 Chapters
                  </span>
                </Link>
              </div>
            </div>

            <div>
              <p className="px-2 font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                {isEnglish ? "Hill District Profiles" : "তিন পার্বত্য জেলা"}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {DISTRICTS.map((d) => (
                  <Link
                    key={d.href}
                    href={d.href}
                    onClick={() => setMobileNavOpen(false)}
                    className={`rounded-xl border px-3 py-2.5 ${
                      activePage === d.href
                        ? "border-emerald-700 bg-emerald-50 text-emerald-950"
                        : "border-stone-200 bg-stone-50 text-stone-900"
                    }`}
                  >
                    <p className="text-sm font-semibold">
                      {isEnglish ? d.en : d.bn}
                    </p>
                    <p className="mt-0.5 text-xs text-stone-600">
                      {isEnglish ? d.metaEn : d.metaBn}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
