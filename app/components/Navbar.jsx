"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";

const DISTRICTS = [
  {
    href: "/rangamati",
    bn: "রাঙামাটি",
    en: "Rangamati",
    metaBn: "চাকমা সার্কেল · জনসংখ্যা ৬,৪৭,৫৮৬",
    metaEn: "Chakma Circle · Pop. 647,586",
    dot: "bg-emerald-700",
  },
  {
    href: "/bandarban",
    bn: "বান্দরবান",
    en: "Bandarban",
    metaBn: "বোমাং সার্কেল · জনসংখ্যা ৪,৮১,১০৬",
    metaEn: "Bohmong Circle · Pop. 481,106",
    dot: "bg-amber-600",
  },
  {
    href: "/khagrachhari",
    bn: "খাগড়াছড়ি",
    en: "Khagrachhari",
    metaBn: "মং সার্কেল · জনসংখ্যা ৭,১৪,১১৯",
    metaEn: "Mong Circle · Pop. 714,119",
    dot: "bg-teal-600",
  },
];

export default function Navbar({
  activePage = "",
  language: controlledLang,
  onLanguageChange,
}) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [districtsOpen, setDistrictsOpen] = useState(false);
  const [internalLang, setInternalLang] = useState("bn");
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const dropdownRef = useRef(null);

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
      setScrolled(y > 12);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const onOutsideClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDistrictsOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setDistrictsOpen(false);
        setMobileNavOpen(false);
      }
    };
    document.addEventListener("mousedown", onOutsideClick);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onOutsideClick);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const isDistrictActive = DISTRICTS.some((d) => d.href === activePage);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-stone-200/90 bg-white/92 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.08)] backdrop-blur-xl"
          : "border-b border-stone-200/70 bg-white/95 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6 lg:px-8">
        {/* ── Left: Clean Brand Identity ── */}
        <Link
          href="/"
          className="group flex min-w-0 shrink items-center gap-2.5 text-stone-900 sm:shrink-0 sm:gap-3"
          aria-label={isEnglish ? "Jhoom CHT Monograph Home" : "জুম গবেষণা মূল পাতা"}
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-950 font-display text-lg font-bold text-amber-300 shadow-xs transition-transform duration-200 group-hover:scale-105">
            জ
          </span>
          <div className="min-w-0 leading-tight">
            <span className="font-display block truncate text-[15.5px] font-semibold tracking-tight text-stone-900 sm:text-[17px]">
              {isEnglish ? "Jhoom" : "জুম গবেষণা"}
            </span>
            <span className="hidden truncate text-[11px] font-medium text-stone-500 sm:block">
              {isEnglish ? "Chittagong Hill Tracts" : "পার্বত্য চট্টগ্রাম আর্কাইভ"}
            </span>
          </div>
        </Link>

        {/* ── Center: Clean Floating Pill Navigation ── */}
        <nav
          className="hidden items-center lg:flex"
          aria-label={isEnglish ? "Primary navigation" : "প্রধান ন্যাভিগেশন"}
        >
          <div className="flex items-center gap-1 rounded-full border border-stone-200/90 bg-stone-100/80 p-1">
            <Link
              href="/"
              className={`rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-all ${
                activePage === "/"
                  ? "bg-emerald-950 text-white shadow-xs"
                  : "text-stone-700 hover:bg-white hover:text-stone-950"
              }`}
            >
              {isEnglish ? "Home" : "মূল পাতা"}
            </Link>

            <a
              href={activePage === "/" ? "#census-charts" : "/#census-charts"}
              className="rounded-full px-4 py-1.5 text-[13.5px] font-medium text-stone-700 transition-all hover:bg-white hover:text-stone-950"
            >
              {isEnglish ? "Data & Charts" : "পরিসংখ্যান"}
            </a>

            <a
              href={activePage === "/" ? "#personalities" : "/#personalities"}
              className="rounded-full px-4 py-1.5 text-[13.5px] font-medium text-stone-700 transition-all hover:bg-white hover:text-stone-950"
            >
              {isEnglish ? "People" : "ব্যক্তিত্ব"}
            </a>

            {/* Districts Dropdown (Hover + Click) */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDistrictsOpen(true)}
              onMouseLeave={() => setDistrictsOpen(false)}
            >
              <button
                type="button"
                onClick={() => setDistrictsOpen((o) => !o)}
                aria-expanded={districtsOpen}
                className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-all ${
                  isDistrictActive
                    ? "bg-emerald-950 text-white shadow-xs"
                    : "text-stone-700 hover:bg-white hover:text-stone-950"
                }`}
              >
                <span>{isEnglish ? "Districts" : "জেলাসমূহ"}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={`opacity-70 transition-transform duration-200 ${
                    districtsOpen ? "rotate-180" : ""
                  }`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {districtsOpen && (
                <div className="absolute left-1/2 top-full z-50 w-72 -translate-x-1/2 pt-2.5">
                  <div className="rounded-2xl border border-stone-200 bg-white p-2 shadow-xl shadow-stone-900/10">
                    {DISTRICTS.map((d) => {
                      const active = activePage === d.href;
                      return (
                        <Link
                          key={d.href}
                          href={d.href}
                          onClick={() => setDistrictsOpen(false)}
                          className={`flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                            active
                              ? "bg-emerald-50 text-emerald-950"
                              : "text-stone-900 hover:bg-stone-50"
                          }`}
                        >
                          <span
                            className={`h-2.5 w-2.5 shrink-0 rounded-full ${d.dot}`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-semibold">
                              {isEnglish ? d.en : d.bn}
                            </p>
                            <p className="text-[11px] text-stone-500">
                              {isEnglish ? d.metaEn : d.metaBn}
                            </p>
                          </div>
                          <span className="font-mono-folio text-xs text-stone-400">
                            →
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/research"
              className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-all ${
                activePage === "/research"
                  ? "bg-emerald-950 text-white shadow-xs"
                  : "text-stone-700 hover:bg-white hover:text-stone-950"
              }`}
            >
              <span>{isEnglish ? "Archive" : "জ্ঞানভাণ্ডার"}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 font-mono-folio text-[10px] font-semibold leading-none ${
                  activePage === "/research"
                    ? "bg-emerald-800 text-amber-300"
                    : "bg-emerald-100 text-emerald-900"
                }`}
              >
                18
              </span>
            </Link>
          </div>
        </nav>

        {/* ── Right: Minimal Search + Language Toggle ── */}
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/research"
            aria-label={isEnglish ? "Search archive" : "আর্কাইভ খুঁজুন"}
            title={isEnglish ? "Search 17-chapter archive" : "১৭ অধ্যায়ের আর্কাইভ খুঁজুন"}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-stone-50 text-stone-600 transition hover:border-emerald-600 hover:bg-emerald-50 hover:text-emerald-900"
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </Link>

          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex h-9 items-center rounded-full border border-stone-200 bg-stone-100 p-0.5 text-xs font-semibold"
          >
            <button
              type="button"
              onClick={() => toggleLanguage("bn")}
              className={`rounded-full px-3 py-1 transition-all ${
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
              className={`rounded-full px-3 py-1 font-mono-folio text-[11px] transition-all ${
                isEnglish
                  ? "bg-white text-emerald-950 shadow-xs"
                  : "text-stone-600 hover:text-stone-900"
              }`}
            >
              EN
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-800 transition hover:bg-stone-100 lg:hidden"
            onClick={() => setMobileNavOpen((open) => !open)}
            aria-expanded={mobileNavOpen}
            aria-label={isEnglish ? "Toggle menu" : "মেনু খুলুন"}
          >
            <div className="flex w-4 flex-col items-center justify-center gap-1">
              <span
                className={`block h-0.5 w-full rounded-full bg-current transition-all duration-200 ${
                  mobileNavOpen ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`block h-0.5 w-full rounded-full bg-current transition-all duration-200 ${
                  mobileNavOpen ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`block h-0.5 w-full rounded-full bg-current transition-all duration-200 ${
                  mobileNavOpen ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Subtle reading progress bar (visible only while scrolling) */}
      <div className="h-[2px] w-full bg-transparent">
        <div
          className="h-full bg-emerald-700 transition-all duration-150 ease-out"
          style={{ width: `${scrolled ? progress : 0}%` }}
        />
      </div>

      {/* ── Mobile Slide Drawer ── */}
      {mobileNavOpen && (
        <div className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-stone-200 bg-white px-4 py-5 shadow-xl lg:hidden">
          <nav className="mx-auto max-w-7xl space-y-5">
            <div className="grid gap-1">
              {[
                { href: "/", bn: "মূল পাতা", en: "Home" },
                { href: "/#census-charts", bn: "পরিসংখ্যান ও চার্ট", en: "Data & Charts" },
                { href: "/#communities", bn: "১১টি ক্ষুদ্র নৃগোষ্ঠী", en: "11 Communities" },
                { href: "/#tourism-guide", bn: "১৮টি পর্যটন স্থান (বিস্তারিত)", en: "18 Tourist Spots" },
                { href: "/#personalities", bn: "বিশিষ্ট ও জনপ্রিয় ব্যক্তিত্ব", en: "Notable People" },
                { href: "/research", bn: "গবেষণা জ্ঞানভাণ্ডার (১৭ অধ্যায়)", en: "Research Archive (17)" },
              ].map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileNavOpen(false)}
                  className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                    activePage === item.href
                      ? "bg-emerald-950 font-semibold text-white"
                      : "text-stone-800 hover:bg-stone-100"
                  }`}
                >
                  {isEnglish ? item.en : item.bn}
                </Link>
              ))}
            </div>

            <div className="border-t border-stone-200 pt-4">
              <p className="px-2 font-mono-folio text-[10px] font-semibold uppercase tracking-widest text-stone-500">
                {isEnglish ? "Three Hill Districts" : "তিন পার্বত্য জেলা"}
              </p>
              <div className="mt-2 grid gap-2 sm:grid-cols-3">
                {DISTRICTS.map((d) => (
                  <Link
                    key={d.href}
                    href={d.href}
                    onClick={() => setMobileNavOpen(false)}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 ${
                      activePage === d.href
                        ? "border-emerald-700 bg-emerald-50 text-emerald-950"
                        : "border-stone-200 bg-stone-50 text-stone-900"
                    }`}
                  >
                    <span className={`h-2 w-2 rounded-full ${d.dot}`} />
                    <div>
                      <p className="text-sm font-semibold">
                        {isEnglish ? d.en : d.bn}
                      </p>
                      <p className="text-[11px] text-stone-500">
                        {isEnglish ? d.metaEn : d.metaBn}
                      </p>
                    </div>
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
